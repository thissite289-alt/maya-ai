package com.maya.engine

import android.content.Context
import android.content.Intent
import android.net.Uri
import com.maya.brain.MayaAction
import com.maya.brain.RuleEngine
import com.maya.data.ContactBook
import com.maya.data.MacroStore
import com.maya.schedule.MayaScheduler
import kotlinx.coroutines.delay
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

/**
 * মায়ার অ্যাকশন এক্সিকিউটর — ব্রেইনের প্ল্যান বাস্তবে চালায়।
 * প্রতিটা ধাপের পর স্ক্রিন যাচাই করে (findByText), ব্যর্থ হলে আবার চেষ্টা করে।
 */
class ActionExecutor(private val context: Context) {

    private val service get() = MayaAccessibilityService.instance

    /**
     * Phase 6 — Verify + self-correction: প্রথম চেষ্টা fail হলে একটু wait করে
     * আরেকবার চেষ্টা করে (screen বদলাতে সময় লাগে অনেক app-এ)।
     */
    suspend fun execute(action: MayaAction): Boolean {
        var ok = executeOnce(action)
        if (!ok) {
            delay(700)
            ok = executeOnce(action)
        }
        return ok
    }

    private suspend fun executeOnce(action: MayaAction): Boolean = when (action) {
        is MayaAction.LaunchApp -> launchApp(action.pkg)
        is MayaAction.OpenWhatsappChat -> openChat(action.contact)
        is MayaAction.TypeAndSend -> typeAndSend(action.text, action.contact)
        is MayaAction.TapText -> service?.clickText(action.text) ?: false
        is MayaAction.ToggleWifi -> toggleTile(on = action.on, tileNames = listOf("Wi-Fi", "ওয়াইফাই", "WiFi"))
        is MayaAction.ToggleBluetooth -> toggleTile(on = action.on, tileNames = listOf("Bluetooth", "ব্লুটুথ"))
        is MayaAction.Dial -> dial(action.target)
        MayaAction.Screenshot -> screenshot()
        MayaAction.ReadScreen -> readScreen() // Phase 3
        is MayaAction.ScheduleTask -> MayaScheduler.schedule(context, action.command, action.delayMinutes) // Phase 5
        is MayaAction.RunMacro -> runMacro(action.name) // Phase 5
        is MayaAction.SaveMacro -> { MacroStore.save(context, action.name, action.commands); true }
        is MayaAction.ToggleAutoReply -> toggleAutoReply(action.on) // Phase 5
        MayaAction.GoHome -> service?.home() ?: false
        MayaAction.GoBack -> service?.back() ?: false
        is MayaAction.SetAlarm -> setAlarm(action.hour, action.label)
        is MayaAction.Unknown -> false // ব্রেইন সামলাবে
        MayaAction.Blocked -> false    // কখনো চলবে না
    }

    private suspend fun readScreen(): Boolean {
        val s = service ?: return false
        return ScreenReader.readCurrentScreen(s)
    }

    private suspend fun runMacro(name: String): Boolean {
        val commands = MacroStore.get(context, name)
        if (commands.isEmpty()) return false
        val rules = RuleEngine()
        for (cmd in commands) {
            val sub = rules.match(cmd) ?: continue
            if (sub.sensitivity == com.maya.brain.Sensitivity.BLOCKED) return false
            if (!executeOnce(sub)) return false
        }
        return true
    }

    private fun toggleAutoReply(on: Boolean): Boolean {
        context.getSharedPreferences("maya_settings", Context.MODE_PRIVATE)
            .edit().putBoolean("auto_reply", on).apply()
        return true
    }

    fun launchApp(pkg: String): Boolean {
        val intent = context.packageManager.getLaunchIntentForPackage(pkg)
            ?: return false
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
        return true
    }

    private suspend fun openChat(contact: String): Boolean {
        if (!launchApp("com.whatsapp")) return false
        delay(1200)
        return service?.clickText(contact) ?: false
    }

    /**
     * A8 fix: আগে contact discard হতো, শুধু type করত — এখন আগে ঐ contact-এর
     * চ্যাট খোলে, তারপর টাইপ + Send। (Permission dialog MainActivity থেকে আসে।)
     */
    private suspend fun typeAndSend(text: String, contact: String): Boolean {
        val s = service ?: return false
        // WhatsApp চ্যাটে না থাকলে আগে খোলার চেষ্টা (fail হলেও type চেষ্টা চলবে)
        openChat(contact)
        delay(500)
        if (!s.typeText(text)) return false
        delay(400)
        // "Send" বাটন — WhatsApp এ কনটেন্ট ডেসক্রিপশন "Send"/"পাঠান"
        return s.clickText("Send") || s.clickText("পাঠান") || s.clickText("পাঠাও")
    }

    /**
     * A7 fix: আগে শুধু tap করত — on/off যাই বলো একই কাজ হতো।
     * এখন tile-এর বর্তমান state পড়ে, ইতিমধ্যে ঠিক অবস্থায় থাকলে কিছু করে না।
     * Android 10+ এ সরাসরি Wi-Fi টগল বন্ধ — কুইক সেটিংস প্যানেল দিয়ে করে।
     */
    private suspend fun toggleTile(on: Boolean, tileNames: List<String>): Boolean {
        val s = service ?: return false
        s.quickSettings()
        delay(800)
        val tile = tileNames.firstOrNull { s.findByText(it) != null } ?: run {
            s.back(); return false
        }
        val current = s.isCheckedText(tile)
        if (current != null && current == on) {
            s.back()
            return true // ইতিমধ্যে desired অবস্থায় আছে — tap করার দরকার নেই
        }
        val ok = s.clickText(tile)
        delay(300)
        s.back()
        return ok
    }

    /** A6 fix: আসল স্ক্রিনশট (AccessibilityService.takeScreenshot → Gallery) */
    private suspend fun screenshot(): Boolean {
        val s = service ?: return false
        return suspendCancellableCoroutine { cont ->
            s.takeScreenshotToGallery { ok ->
                if (cont.isActive) cont.resume(ok)
            }
        }
    }

    /** ডায়ালার খোলে (সরাসরি কল করে না — শেষ ধাপটা তুমি নিজে চাপবে)। নাম দেওয়া থাকলে ContactBook থেকে নাম্বার */
    private fun dial(target: String): Boolean {
        val number = ContactBook.resolveNumber(context, target)
        val intent = Intent(Intent.ACTION_DIAL, Uri.parse("tel:$number")).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        return runCatching { context.startActivity(intent); true }.getOrDefault(false)
    }

    private fun setAlarm(hour: Int, label: String): Boolean {
        val intent = Intent("android.intent.action.SET_ALARM").apply {
            putExtra("android.intent.extra.alarm.HOUR", hour)
            putExtra("android.intent.extra.alarm.MESSAGE", label)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        return runCatching { context.startActivity(intent); true }.getOrDefault(false)
    }
}
