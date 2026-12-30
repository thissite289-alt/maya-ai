package com.maya.brain

import android.content.Context
import android.content.SharedPreferences
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject

/**
 * Groq ফ্রি API ক্লায়েন্ট — Gemini না পেলে এটা সবচেয়ে সহজ বিকল্প।
 * key নেওয়া: groq.com → GitHub দিয়ে সাইন আপ → API Keys → Create (২ মিনিট, ফ্রি)।
 *
 * A9 fix: key এখন EncryptedSharedPreferences-এ save হয় (আগে plain prefs demo ছিল)।
 * কোনো কারণে encrypted store না খুললে plain prefs-এ fallback করে, যাতে app ভাঙে না।
 * Settings UI: MainActivity → ChatScreen-এর "Groq API Key" field থেকে save করা যায়।
 */
class GroqClient(context: Context) {

    private val appContext = context.applicationContext
    private val prefs: SharedPreferences = createPrefs(appContext)
    private val client = OkHttpClient()

    private fun createPrefs(ctx: Context): SharedPreferences {
        return try {
            val masterKey = androidx.security.crypto.MasterKey.Builder(ctx)
                .setKeyScheme(androidx.security.crypto.MasterKey.KeyScheme.AES256_GCM)
                .build()
            androidx.security.crypto.EncryptedSharedPreferences.create(
                ctx,
                "maya_keys_enc",
                masterKey,
                androidx.security.crypto.EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
                androidx.security.crypto.EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
            )
        } catch (_: Exception) {
            ctx.getSharedPreferences("maya_keys", Context.MODE_PRIVATE)
        }
    }

    // Phase 6: শেষ কয়েকটা কথোপকথন মনে রাখা (Groq-কে context দেওয়ার জন্য)
    private val conversationHistory = mutableListOf<Pair<String, String>>()

    fun saveKey(key: String) {
        val clean = key.trim()
        if (clean.isBlank()) prefs.edit().remove("groq_key").apply()
        else prefs.edit().putString("groq_key", clean).apply()
    }

    fun hasKey(): Boolean = !prefs.getString("groq_key", null).isNullOrBlank()

    private val systemPrompt = """
        তুমি "মায়া" — Android ফোনের এজেন্ট। ইউজারের বাংলা/ইংরেজি নির্দেশকে
        শুধু একটি JSON অ্যাকশনে বদলে দাও। ফরম্যাট:
        {"type":"LAUNCH_APP","pkg":"com.whatsapp"} অথবা
        {"type":"WIFI","on":true} অথবা {"type":"SCREENSHOT"} অথবা
        {"type":"UNKNOWN"} — বুঝতে না পারলে UNKNOWN।
        শুধু JSON দাও, আর কিছু না।
    """.trimIndent()

    suspend fun plan(userCommand: String): MayaAction? = withContext(Dispatchers.IO) {
        val key = prefs.getString("groq_key", null) ?: return@withContext null
        val body = JSONObject().apply {
            put("model", "llama-3.3-70b-versatile") // Groq ফ্রি টিয়ারের বড় মডেল
            put("messages", JSONArray().apply {
                put(JSONObject().put("role", "system").put("content", systemPrompt))
                synchronized(conversationHistory) {
                    conversationHistory.takeLast(6).forEach { (u, a) ->
                        put(JSONObject().put("role", "user").put("content", u))
                        put(JSONObject().put("role", "assistant").put("content", a))
                    }
                }
                put(JSONObject().put("role", "user").put("content", userCommand))
            })
            put("temperature", 0.1)
        }
        val request = Request.Builder()
            .url("https://api.groq.com/openai/v1/chat/completions")
            .addHeader("Authorization", "Bearer $key")
            .post(body.toString().toRequestBody("application/json".toMediaType()))
            .build()
        runCatching {
            client.newCall(request).execute().use { res ->
                val json = JSONObject(res.body?.string() ?: return@runCatching null)
                val content = json.getJSONArray("choices")
                    .getJSONObject(0).getJSONObject("message").getString("content")
                synchronized(conversationHistory) {
                    conversationHistory.add(userCommand to content)
                    while (conversationHistory.size > 6) conversationHistory.removeAt(0)
                }
                parseAction(JSONObject(content))
            }
        }.getOrNull()
    }

    private fun parseAction(j: JSONObject): MayaAction? = when (j.optString("type")) {
        "LAUNCH_APP" -> MayaAction.LaunchApp(j.optString("pkg"), j.optString("pkg"))
        "WIFI" -> MayaAction.ToggleWifi(j.optBoolean("on", true))
        "BLUETOOTH" -> MayaAction.ToggleBluetooth(j.optBoolean("on", true))
        "SCREENSHOT" -> MayaAction.Screenshot
        "HOME" -> MayaAction.GoHome
        "BACK" -> MayaAction.GoBack
        else -> null
    }
}
