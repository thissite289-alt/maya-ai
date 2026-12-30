package com.maya.engine

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import com.maya.brain.BrainResult
import com.maya.brain.HybridBrain
import com.maya.data.MayaMemory
import com.maya.voice.VoiceIO
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

/**
 * Phase 4 — Wake word Foreground Service।
 * App screen বন্ধ থাকলেও "মায়া" ডাক শুনতে থাকে (Microphone FGS)।
 * ডাক শুনলে: খালি "মায়া" → "বলো" বলে শোনে; "মায়া, WhatsApp খোলো" → command চালায়।
 * Sensitive কাজ হলে মুখে বলে app খুলে অনুমতি দিতে (background-এ dialog হয় না, নিরাপদ)।
 *
 * দরকার: RECORD_AUDIO permission + Android 14-এ microphone FGS type (Manifest-এ দেওয়া আছে)।
 * OEM battery optimization (Samsung/Xiaomi) মাঝে মাঝে service মেরে দেয় — device test-এ দেখতে হবে।
 */
class WakeWordService : Service() {

    private var voice: VoiceIO? = null
    private lateinit var brain: HybridBrain
    private lateinit var memory: MayaMemory
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)

    @Volatile
    private var running = false

    companion object {
        private const val CHANNEL_ID = "maya_wake"
        private const val NOTIF_ID = 1001

        @Volatile
        var instance: WakeWordService? = null
            private set

        fun start(context: Context) {
            ContextCompat.startForegroundService(
                context,
                Intent(context, WakeWordService::class.java)
            )
        }

        fun stop(context: Context) {
            context.stopService(Intent(context, WakeWordService::class.java))
        }
    }

    override fun onCreate() {
        super.onCreate()
        instance = this
        brain = HybridBrain(this)
        memory = MayaMemory(this)
        voice = VoiceIO(this)
        startAsForeground()
        running = true
        voice?.startWakeWordLoop(
            onWake = { heard -> onHeard(heard) },
            isActive = { running }
        )
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int = START_STICKY

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onDestroy() {
        running = false
        voice?.stopListening()
        voice?.release()
        scope.cancel()
        if (instance === this) instance = null
        super.onDestroy()
    }

    private fun onHeard(heard: String) {
        val cleaned = heard.replace(
            Regex("^(হে|ওহে|hey|he)?\\s*(মায়া|maya)[,!\\s]*", RegexOption.IGNORE_CASE), ""
        ).trim()
        scope.launch {
            try {
                if (cleaned.isBlank()) {
                    voice?.speak("বলো, আমি শুনছি।")
                    // পরের কথাটাই command হিসেবে শুনি
                    voice?.listenOnce(
                        onResult = { text -> scope.launch { runCommand(text) } },
                        onError = { voice?.speak("কিছু শুনতে পাইনি।") }
                    )
                } else {
                    runCommand(cleaned)
                }
            } catch (_: Exception) {
                voice?.speak("একটা সমস্যা হলো।")
            }
        }
    }

    private suspend fun runCommand(raw: String) {
        memory.recordCommand(raw)
        when (val result = brain.think(raw, memory.level())) {
            is BrainResult.Ready -> {
                if (result.needsPermission) {
                    memory.recordAsked()
                    voice?.speak("এই কাজটার অনুমতি লাগবে। মায়া app খুলে অনুমতি দাও।")
                } else {
                    val ok = brain.execute(result)
                    if (ok) {
                        memory.reward(result)
                        voice?.speak("হয়ে গেছে। ${result.action.skill} সম্পূর্ণ।")
                    } else {
                        voice?.speak("চেষ্টা করলাম, কিন্তু হলো না।")
                    }
                }
            }
            is BrainResult.Blocked -> voice?.speak("দুঃখিত, এই কাজটা নিরাপত্তার কারণে করতে পারবো না।")
            is BrainResult.NotLearned -> voice?.speak("এই কাজটা এখনো শিখিনি — লেভেল ${result.requiredLevel} লাগবে।")
            BrainResult.Unknown -> voice?.speak("দুঃখিত, এটা বুঝতে পারিনি।")
        }
    }

    private fun startAsForeground() {
        val nm = getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(
            NotificationChannel(CHANNEL_ID, "মায়া শুনছে", NotificationManager.IMPORTANCE_LOW)
        )
        val notif: Notification = NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("মায়া শুনছে")
            .setContentText("“মায়া” বলে ডাকো")
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE)
        } else {
            startForeground(NOTIF_ID, notif)
        }
    }
}
