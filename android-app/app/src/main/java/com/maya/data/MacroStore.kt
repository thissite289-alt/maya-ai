package com.maya.data

import android.content.Context

/**
 * Phase 5 — Macro store: বহু ধাপের command এক নামে save করে আবার চালানো।
 * Format: ম্যাক্রো সেভ করো সকাল: WhatsApp খোলো; Wi-Fi চালু করো
 */
object MacroStore {

    private fun prefs(context: Context) =
        context.getSharedPreferences("maya_macros", Context.MODE_PRIVATE)

    fun save(context: Context, name: String, commands: List<String>) {
        val clean = commands.map { it.trim() }.filter { it.isNotBlank() }
        if (clean.isEmpty() || name.isBlank()) return
        prefs(context).edit().putString(name.trim(), clean.joinToString("||")).apply()
    }

    fun get(context: Context, name: String): List<String> {
        val raw = prefs(context).getString(name.trim(), null) ?: return emptyList()
        return raw.split("||").map { it.trim() }.filter { it.isNotBlank() }
    }

    fun names(context: Context): Set<String> =
        prefs(context).all.keys

    fun delete(context: Context, name: String) {
        prefs(context).edit().remove(name.trim()).apply()
    }
}
