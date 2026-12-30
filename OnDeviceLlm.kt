package com.maya.brain

import android.content.Context
import com.google.mediapipe.tasks.genai.llminference.LlmInference
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File

/**
 * Phase 3 — অফলাইন AI ব্রেইন (MediaPipe LLM + Gemma)।
 * ফোনের ভেতরেই চলে: API key লাগে না, ইন্টারনেট লাগে না, ১০০% প্রাইভেট।
 *
 * সেটআপ:
 *  ১) Gemma 2B/4B model ফাইল (gemma-2b-it-cpu-int4.task বা অনুরূপ) ফোনে রাখো:
 *     /sdcard/Android/data/com.maya/files/gemma.task
 *     (model file APK-র সাথে যায় না — 1–3 GB, GitHub-এও তোলা যাবে না)
 *  ২) ফাইল থাকলেই isReady() true হবে, HybridBrain অটোমেটিক ব্যবহার করবে।
 *  ৩) ফাইল না থাকলে plan() null দেয় — RuleEngine/Groq fallback চলতে থাকবে, কোনো সমস্যা নেই।
 *
 * শর্ত: ৬GB+ RAM হলে ভালো চলে।
 */
class OnDeviceLlm(private val context: Context) {

    private val modelFile: File
        get() = File(context.getExternalFilesDir(null), "gemma.task")

    /** মডেল ফাইল ফোনে থাকলেই প্রস্তুত */
    fun isReady(): Boolean = modelFile.exists() && modelFile.length() > 100_000_000

    private val systemPrompt = """
        তুমি "মায়া" — Android ফোনের এজেন্ট। ইউজারের বাংলা/ইংরেজি নির্দেশকে
        শুধু একটি JSON অ্যাকশনে বদলে দাও। ফরম্যাট:
        {"type":"LAUNCH_APP","pkg":"com.whatsapp"} অথবা
        {"type":"WIFI","on":true} অথবা {"type":"SCREENSHOT"} অথবা
        {"type":"UNKNOWN"} — বুঝতে না পারলে UNKNOWN।
        শুধু JSON দাও, আর কিছু না।
    """.trimIndent()

    suspend fun plan(userCommand: String): MayaAction? {
        if (!isReady()) return null
        return withContext(Dispatchers.Default) {
            runCatching {
                val options = LlmInference.LlmInferenceOptions.builder()
                    .setModelPath(modelFile.absolutePath)
                    .setMaxTokens(512)
                    .setTemperature(0.3f)
                    .build()
                val llm = LlmInference.createFromOptions(context, options)
                try {
                    val out = llm.generateResponse(systemPrompt + "\n\nনির্দেশ: " + userCommand)
                    parseActionJson(out)
                } finally {
                    llm.close()
                }
            }.getOrNull()
        }
    }

    private fun parseActionJson(raw: String): MayaAction? {
        // Model কখনো JSON-এর বাইরে বাড়তি লেখা দিলে প্রথম { থেকে শেষ } পর্যন্ত নিই
        val start = raw.indexOf('{')
        val end = raw.lastIndexOf('}')
        if (start < 0 || end <= start) return null
        val j = runCatching { JSONObject(raw.substring(start, end + 1)) }.getOrNull() ?: return null
        return when (j.optString("type")) {
            "LAUNCH_APP" -> MayaAction.LaunchApp(j.optString("pkg"), j.optString("pkg"))
            "WIFI" -> MayaAction.ToggleWifi(j.optBoolean("on", true))
            "BLUETOOTH" -> MayaAction.ToggleBluetooth(j.optBoolean("on", true))
            "SCREENSHOT" -> MayaAction.Screenshot
            "HOME" -> MayaAction.GoHome
            "BACK" -> MayaAction.GoBack
            else -> null
        }
    }
}
