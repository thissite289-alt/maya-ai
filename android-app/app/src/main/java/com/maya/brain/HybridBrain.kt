package com.maya.brain

import android.content.Context
import com.maya.engine.ActionExecutor

sealed class BrainResult {
    data class Ready(val action: MayaAction, val needsPermission: Boolean) : BrainResult()
    object Blocked : BrainResult()
    data class NotLearned(val requiredLevel: Int) : BrainResult()
    object Unknown : BrainResult()
}

/**
 * হাইব্রিড ব্রেইন — ৩ ধাপের ফলব্যাক (ওয়েবসাইটের পথ ০৪):
 *   ১) রুল ইঞ্জিন — ফ্রি ও তাৎক্ষণিক
 *   ২) অফলাইন AI (MediaPipe/Gemma) — key লাগে না
 *   ৩) Groq ফ্রি API — শুধু খুব জটিল হলে (ঐচ্ছিক)
 * সাথে পারমিশন মডেল: SAFE → সরাসরি, SENSITIVE/HIGH → আগে অনুমতি,
 * BLOCKED → প্রত্যাখ্যান। লেভেল না মিললে শেখার অপেক্ষা।
 */
class HybridBrain(context: Context) {

    private val appContext = context.applicationContext

    private val rules = RuleEngine()
    private val onDevice = OnDeviceLlm(context)
    private val groq = GroqClient(context)
    private val executor = ActionExecutor(context)

    suspend fun think(raw: String, level: Int): BrainResult {
        // ধাপ ১: রুল ইঞ্জিন
        val action = rules.match(raw)
            // ধাপ ২ ও ৩: রুল ফেল করলে AI
            ?: onDevice.plan(raw)
            ?: if (groq.hasKey()) groq.plan(raw) else null
            // Phase 6: কোনো rule/AI মিল না হলে ইনস্টল করা app খুঁজে খোলা
            ?: resolveInstalledApp(raw)
            ?: return BrainResult.Unknown

        if (action.sensitivity == Sensitivity.BLOCKED) return BrainResult.Blocked
        if (level < action.minLevel) return BrainResult.NotLearned(action.minLevel)

        val needsPermission = action.sensitivity == Sensitivity.SENSITIVE ||
            action.sensitivity == Sensitivity.HIGH
        return BrainResult.Ready(action, needsPermission)
    }

    /** অনুমোদনের পর (বা SAFE হলে সরাসরি) এক্সিকিউট করে */
    suspend fun execute(result: BrainResult.Ready): Boolean = executor.execute(result.action)

    /** Phase 6: "X-app খোলো" বললে ফোনে ইনস্টল থাকা app label মিলিয়ে খোঁজে */
    private fun resolveInstalledApp(raw: String): MayaAction? {
        val low = raw.lowercase()
        val hasOpen = listOf("খোল", "খুল", "open", "চালু").any { low.contains(it) }
        if (!hasOpen) return null
        val q = low.replace(Regex("(খোলো|খুলো|খলো|খোল|খুল|open|চালু করো|app|অ্যাপ)"), "")
            .trim().trim('-', ':', ' ')
        if (q.length < 2) return null
        return try {
            val pm = appContext.packageManager
            val match = pm.getInstalledApplications(0).firstOrNull { info ->
                pm.getApplicationLabel(info).toString().lowercase().contains(q)
            } ?: return null
            MayaAction.LaunchApp(match.packageName, pm.getApplicationLabel(match).toString())
        } catch (_: Exception) {
            null
        }
    }

    /** Phase 6: multi-step — "X করো তারপর Y করো" ভাগ করা */
    fun splitSequence(raw: String): List<String> =
        raw.split("তারপর", "then", ";").map { it.trim() }.filter { it.isNotBlank() }
            .ifEmpty { listOf(raw) }

    // A9: Settings UI থেকে Groq key save/check করার জন্য
    fun saveGroqKey(key: String) = groq.saveKey(key)
    fun hasGroqKey(): Boolean = groq.hasKey()
}
