package com.maya.data

import android.content.Context

/**
 * মায়ার মেমরি ও লেভেল সিস্টেম — ওয়েবসাইটের সিমুলেটরের হুবহু নিয়ম।
 * XP জমিয়ে লেভেল আপ, স্কিল আনলক। (ফেজ ৬ এ Room DB দিয়ে বড় করা হবে।)
 */
class MayaMemory(context: Context) {

    private val prefs = context.getSharedPreferences("maya_memory", Context.MODE_PRIVATE)

    companion object {
        // লেভেল → দরকারি XP (02-full-plan.md সেকশন ৫)
        val LEVEL_XP = listOf(0, 30, 70, 130, 200)
        val LEVEL_NAMES = listOf("শিক্ষানবিশ", "সহকারী", "দক্ষ এজেন্ট", "বিশেষজ্ঞ", "মাস্টার এজেন্ট")
    }

    fun xp(): Int = prefs.getInt("xp", 0)

    fun level(): Int {
        val x = xp()
        var lvl = 1
        LEVEL_XP.forEachIndexed { i, need -> if (x >= need) lvl = i + 1 }
        return lvl
    }

    fun levelName(): String = LEVEL_NAMES[level() - 1]

    fun learnedSkills(): Set<String> =
        prefs.getStringSet("skills", emptySet()) ?: emptySet()

    fun stats(): Map<String, Int> = mapOf(
        "done" to prefs.getInt("done", 0),
        "asked" to prefs.getInt("asked", 0),
        "rejected" to prefs.getInt("rejected", 0),
        "refused" to prefs.getInt("refused", 0),
    )

    /** সফল কাজের পুরস্কার: সেফ +১০, সেনসিটিভ +১৫, হাই +২০, নতুন স্কিলে বোনাস +১০ */
    fun reward(result: com.maya.brain.BrainResult.Ready) {
        val base = when (result.action.sensitivity) {
            com.maya.brain.Sensitivity.SAFE -> 10
            com.maya.brain.Sensitivity.SENSITIVE -> 15
            com.maya.brain.Sensitivity.HIGH -> 20
            com.maya.brain.Sensitivity.BLOCKED -> 0
        }
        val skills = learnedSkills().toMutableSet()
        val isNew = skills.add(result.action.skill)
        val gain = base + if (isNew) 10 else 0
        prefs.edit()
            .putInt("xp", xp() + gain)
            .putStringSet("skills", skills)
            .putInt("done", prefs.getInt("done", 0) + 1)
            .apply()
    }

    /** Phase 6: ব্যবহার থেকে শেখা — কোন command বেশি বলা হয় তার হিসাব */
    fun recordCommand(raw: String) {
        val key = raw.lowercase().trim().take(40)
            .replace(Regex("[^a-z0-9_\u0980-\u09FE ]"), "")
            .trim()
        if (key.length < 2) return
        val k = "freq_$key"
        prefs.edit().putInt(k, prefs.getInt(k, 0) + 1).apply()
    }

    /** সবচেয়ে বেশি বলা command (null = এখনো নেই) */
    fun mostFrequentCommand(): String? {
        var best: String? = null
        var bestCount = 0
        for ((k, v) in prefs.all) {
            if (k.startsWith("freq_") && v is Int && v > bestCount) {
                bestCount = v
                best = k.removePrefix("freq_")
            }
        }
        return best
    }

    fun recordAsked() = prefs.edit().putInt("asked", prefs.getInt("asked", 0) + 1).apply()
    fun recordRejected() = prefs.edit().putInt("rejected", prefs.getInt("rejected", 0) + 1).apply()
    fun recordRefused() = prefs.edit().putInt("refused", prefs.getInt("refused", 0) + 1).apply()
}
