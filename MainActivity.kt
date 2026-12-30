package com.maya

import android.Manifest
import android.content.pm.PackageManager
import android.content.Intent
import android.os.Bundle
import android.provider.Settings
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import com.maya.brain.BrainResult
import com.maya.brain.MayaAction
import com.maya.brain.Sensitivity
import com.maya.brain.HybridBrain
import com.maya.data.MayaMemory
import com.maya.data.db.HistoryEntity
import com.maya.data.db.MayaDatabase
import com.maya.engine.FloatBubbleService
import com.maya.engine.ScreenReader
import com.maya.engine.WakeWordService
import com.maya.security.PermissionHelper
import com.maya.voice.VoiceIO
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * মায়ার প্রবেশদ্বার — চ্যাট UI।
 * ফ্লো: কমান্ড → HybridBrain.think() → সেনসিটিভ হলে অনুমতি ডায়ালগ (A4) →
 * অনুমোদনে ActionExecutor চালায় → উত্তর বলে (TTS, A5) / দেখায়।
 *
 * A4/A5/A9 fix: আগের version-এ pendingAction store হলেও dialog ছিল না,
 * speak() ছিল খালি TODO, আর Groq key বসানোর কোনো UI ছিল না — তিনটাই এবার connect করা হলো।
 */
class MainActivity : ComponentActivity() {

    private lateinit var brain: HybridBrain
    private lateinit var memory: MayaMemory
    private lateinit var voice: VoiceIO

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        brain = HybridBrain(this)
        memory = MayaMemory(this)
        voice = VoiceIO(this)

        setContent {
            MaterialTheme {
                ChatScreen(
                    brain = brain,
                    memory = memory,
                    voice = voice,
                    onOpenPermissions = { PermissionHelper.openAllSettings(this) }
                )
            }
        }
    }

    override fun onDestroy() {
        if (::voice.isInitialized) voice.release()
        super.onDestroy()
    }
}

@Composable
fun ChatScreen(
    brain: HybridBrain,
    memory: MayaMemory,
    voice: VoiceIO,
    onOpenPermissions: () -> Unit
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var input by remember { mutableStateOf("") }
    val messages = remember { mutableStateListOf("আসসালামু আলাইকুম! আমি মায়া। বলো, কী করতে হবে?") }
    var pending by remember { mutableStateOf<BrainResult.Ready?>(null) }
    var pendingQueue by remember { mutableStateOf<List<BrainResult.Ready>>(emptyList()) } // Phase 6 multi-step
    var wakeActive by remember { mutableStateOf(false) } // A11: "মায়া" ডাক শোনা চালু আছে?
    var groqKeyInput by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var refreshKey by remember { mutableIntStateOf(0) }
    val refreshTick = refreshKey // XP/level header-কে reward-এর পর নতুন করে আঁকতে trigger

    fun mayaSay(text: String) {
        messages.add("মায়া: $text")
        voice.speak(text) // A5: এবার আসলেই বলে
    }

    fun xpGainFor(result: BrainResult.Ready): Int {
        val base = when (result.action.sensitivity) {
            Sensitivity.SAFE -> 10
            Sensitivity.SENSITIVE -> 15
            Sensitivity.HIGH -> 20
            Sensitivity.BLOCKED -> 0
        }
        return base + if (memory.learnedSkills().contains(result.action.skill)) 0 else 10
    }

    fun logHistory(userText: String, skill: String, xpGain: Int) {
        scope.launch {
            runCatching {
                withContext(Dispatchers.IO) {
                    MayaDatabase.get(context).historyDao().insert(
                        HistoryEntity(userText = userText, skill = skill, xpGain = xpGain)
                    )
                }
            }
        }
    }

    fun runCommand(raw: String) {
        if (busy || raw.isBlank()) return
        messages.add("তুমি: $raw")
        memory.recordCommand(raw) // Phase 6: ব্যবহার থেকে শেখা
        busy = true
        scope.launch {
            try {
                val parts = brain.splitSequence(raw) // Phase 6 multi-step
                val results = parts.map { brain.think(it, memory.level()) }
                if (results.any { it is BrainResult.Blocked }) {
                    memory.recordRefused()
                    mayaSay("দুঃখিত, এই কাজটা নিরাপত্তার কারণে করতে পারবো না।")
                    return@launch
                }
                val toApprove = mutableListOf<BrainResult.Ready>()
                for ((index, result) in results.withIndex()) {
                    when (result) {
                        is BrainResult.Ready -> {
                            if (result.needsPermission) {
                                toApprove.add(result)
                            } else {
                                val gain = xpGainFor(result)
                                val ok = brain.execute(result)
                                if (ok) {
                                    memory.reward(result)
                                    refreshKey++
                                    logHistory(raw, result.action.skill, gain)
                                    mayaSay(
                                        if (parts.size > 1) "ধাপ ${index + 1}: হয়ে গেছে — ${result.action.skill}"
                                        else "হয়ে গেছে! ${result.action.skill} সম্পূর্ণ।"
                                    )
                                    if (result.action is MayaAction.ReadScreen && ScreenReader.lastText.isNotBlank())
                                        messages.add("স্ক্রিনে যা আছে:\n" + ScreenReader.lastText.take(500))
                                } else {
                                    mayaSay("চেষ্টা করলাম, কিন্তু হলো না — Accessibility চালু আছে কিনা দেখো।")
                                }
                            }
                        }
                        is BrainResult.NotLearned ->
                            mayaSay("এই কাজটা এখনো শিখিনি — লেভেল ${result.requiredLevel} লাগবে। সহজ কমান্ড দিয়ে XP জমাও।")
                        BrainResult.Unknown ->
                            mayaSay("দুঃখিত, এটা এখনো বুঝতে পারিনি। অন্যভাবে বলে দেখো — যেমন: WhatsApp খোলো, Wi-Fi বন্ধ করো, স্ক্রিনশট নাও")
                        is BrainResult.Blocked -> Unit // উপরে আগেই সামলানো হয়েছে
                    }
                }
                if (toApprove.isNotEmpty()) {
                    pending = toApprove.first()
                    pendingQueue = toApprove.drop(1)
                    memory.recordAsked()
                    mayaSay(
                        "এই কাজটা করার আগে তোমার অনুমোদন লাগবে: ${toApprove.first().action.skill}" +
                            if (toApprove.size > 1) " (আরো ${toApprove.size - 1}টা ধাপের অনুমতি লাগবে)" else ""
                    )
                }
            } catch (e: Exception) {
                mayaSay("একটা সমস্যা হলো: ${e.message}")
            } finally {
                busy = false
            }
        }
    }

    // A5: মাইক্রোফোন অনুমতি → পেলে শোনা শুরু
    val micLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (!granted) mayaSay("ভয়েসের জন্য মাইক্রোফোনের অনুমতি লাগবে। পপআপে Allow চাপো।")
    }

    fun startListening() {
        val granted = ContextCompat.checkSelfPermission(
            context, Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
        if (!granted) {
            micLauncher.launch(Manifest.permission.RECORD_AUDIO)
            return
        }
        voice.listenOnce(
            onResult = { text -> input = text; runCommand(text) },
            onError = { err -> mayaSay(err) }
        )
    }

    // A11: "মায়া" শুনলে — "মায়া, WhatsApp খোলো" হলে বাকিটা command, খালি "মায়া" হলে শুনি
    fun handleHeardWake(text: String) {
        val cleaned = text.replace(
            Regex("^(হে|ওহে|hey|he)?\\s*(মায়া|maya)[,!\\s]*", RegexOption.IGNORE_CASE), ""
        ).trim()
        if (cleaned.isBlank()) {
            mayaSay("শুনলাম! বলো, কী করতে হবে?")
            startListening()
        } else {
            messages.add("তুমি (ডাক): $text")
            runCommand(cleaned)
        }
    }

    fun startWakeLoop() {
        voice.startWakeWordLoop(
            onWake = { heard -> handleHeardWake(heard) },
            isActive = { wakeActive }
        )
    }


    Column(Modifier.fillMaxSize().padding(16.dp)) {
        // হেডার: লেভেল ও XP (refreshTick পড়লে reward-এর পর update হয়)
        Card(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(12.dp)) {
                Text("মায়া — লেভেল ${memory.level()} (${memory.levelName()})", style = MaterialTheme.typography.titleMedium)
                Text("XP: ${memory.xp()} · শেখা স্কিল: ${memory.learnedSkills().size}টি · করা কাজ: ${memory.stats()["done"]}")
                Spacer(Modifier.height(8.dp))
                Button(onClick = onOpenPermissions) { Text("পারমিশন সেটআপ") }
            }
        }
        Spacer(Modifier.height(12.dp))

        // A9: Groq key settings (ঐচ্ছিক) — encrypted store-এ save হয়
        Card(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(12.dp)) {
                Text("Groq API Key (ঐচ্ছিক — জটিল কমান্ডের জন্য)", style = MaterialTheme.typography.titleSmall)
                Text(if (brain.hasGroqKey()) "✅ Key save করা আছে" else "Key নেই — Rule Engine দিয়েই চলবে")
                OutlinedTextField(
                    value = groqKeyInput,
                    onValueChange = { groqKeyInput = it },
                    modifier = Modifier.fillMaxWidth(),
                    placeholder = { Text("gsk_... (খালি রাখলে key মুছে যাবে)") },
                    visualTransformation = PasswordVisualTransformation(),
                    singleLine = true
                )
                Spacer(Modifier.height(6.dp))
                Button(onClick = {
                    brain.saveGroqKey(groqKeyInput)
                    groqKeyInput = ""
                    refreshKey++
                    messages.add(if (brain.hasGroqKey()) "মায়া: Groq key সেভ হয়েছে ✅" else "মায়া: Groq key মুছে দেওয়া হয়েছে")
                }) { Text("Key সেভ করো") }
            }
        }
        Spacer(Modifier.height(12.dp))

        LazyColumn(Modifier.weight(1f)) {
            items(messages) { msg ->
                Card(Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
                    Text(msg, Modifier.padding(10.dp))
                }
            }
        }

        // দ্রুত কমান্ড chip
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(onClick = { runCommand("WhatsApp খোলো") }, enabled = !busy) { Text("WhatsApp খোলো") }
            OutlinedButton(onClick = { runCommand("Wi-Fi বন্ধ করো") }, enabled = !busy) { Text("Wi-Fi বন্ধ করো") }
            OutlinedButton(onClick = { runCommand("স্ক্রিনশট নাও") }, enabled = !busy) { Text("স্ক্রিনশট নাও") }
        }
        Spacer(Modifier.height(8.dp))

        // A11: Wake word toggle — "মায়া" বলে ডাকলেই Maya বুঝবে
        OutlinedButton(
            onClick = {
                wakeActive = !wakeActive
                if (wakeActive) {
                    val granted = ContextCompat.checkSelfPermission(
                        context, Manifest.permission.RECORD_AUDIO
                    ) == PackageManager.PERMISSION_GRANTED
                    if (!granted) {
                        wakeActive = false
                        micLauncher.launch(Manifest.permission.RECORD_AUDIO)
                        messages.add("মায়া: আগে মাইক্রোফোনের অনুমতি দাও, তারপর আবার 'মায়া' ডাক চালু করো।")
                    } else {
                        WakeWordService.start(context) // Phase 4: app বন্ধ থাকলেও শুনবে
                        messages.add("মায়া: ঠিক আছে, আমি শুনছি — 'মায়া' বলে ডাকো। (app বন্ধ থাকলেও শুনব)")
                        voice.speak("ঠিক আছে, আমি শুনছি। মায়া বলে ডাকো।")
                    }
                } else {
                    WakeWordService.stop(context)
                    voice.stopListening()
                    messages.add("মায়া: ডাক শোনা বন্ধ করলাম।")
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) { Text(if (wakeActive) "🛑 ডাক বন্ধ করো" else "👂 'মায়া' ডাক শোনা চালু করো") }
        Spacer(Modifier.height(8.dp))
        OutlinedButton(
            onClick = {
                if (Settings.canDrawOverlays(context)) {
                    context.startService(Intent(context, FloatBubbleService::class.java))
                    messages.add("মায়া: ভাসমান bubble চালু করলাম — drag করে সরাও, tap করলে app খুলবে।")
                } else {
                    PermissionHelper.openOverlaySettings(context)
                    messages.add("মায়া: আগে Overlay অনুমতি দাও (সেটিংস খুলছে)।")
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) { Text("💬 ভাসমান Bubble চালু করো") }
        Spacer(Modifier.height(8.dp))

        Row(Modifier.fillMaxWidth()) {
            OutlinedTextField(
                value = input, onValueChange = { input = it },
                modifier = Modifier.weight(1f), placeholder = { Text("মায়াকে বলো…") }
            )
            Spacer(Modifier.width(8.dp))
            Button(onClick = { startListening() }, enabled = !busy) { Text("🎙️ বলো") }
            Spacer(Modifier.width(8.dp))
            Button(
                onClick = { runCommand(input); input = "" },
                enabled = !busy
            ) { Text(if (busy) "…" else "পাঠাও") }
        }
    }

    // A4: সেনসিটিভ action-এর অনুমতি dialog
    pending?.let { ready ->
        AlertDialog(
            onDismissRequest = {
                pending = null
                pendingQueue = emptyList()
                memory.recordRejected()
                messages.add("মায়া: ঠিক আছে, বাতিল করলাম — কিছু করিনি।")
            },
            title = { Text("অনুমতি দরকার") },
            text = { Text("মায়া করতে চায়: ${ready.action.skill}\n\nএটা সেনসিটিভ কাজ, তাই তোমার অনুমোদন লাগবে। তুমি ছাড়া মায়া এটা করবে না।") },
            confirmButton = {
                TextButton(onClick = {
                    pending = null
                    scope.launch {
                        val gain = xpGainFor(ready)
                        val ok = brain.execute(ready)
                        if (ok) {
                            memory.reward(ready)
                            refreshKey++
                            logHistory(ready.action.skill, ready.action.skill, gain)
                            mayaSay("অনুমোদন পেয়ে করলাম: ${ready.action.skill}")
                        } else {
                            mayaSay("অনুমোদন পেয়েছি, কিন্তু কাজটা হলো না।")
                        }
                        // Phase 6 multi-step: পরের ধাপ থাকলে তার অনুমতি চায়
                        val next = pendingQueue.firstOrNull()
                        pendingQueue = pendingQueue.drop(1)
                        pending = next
                        if (next != null) mayaSay("পরের ধাপের অনুমোদন লাগবে: ${next.action.skill}")
                    }
                }) { Text("অনুমতি দাও") }
            },
            dismissButton = {
                TextButton(onClick = {
                    pending = null
                    pendingQueue = emptyList()
                    memory.recordRejected()
                    messages.add("মায়া: ঠিক আছে, বাতিল করলাম — কিছু করিনি।")
                }) { Text("বাতিল") }
            }
        )
    }
}
