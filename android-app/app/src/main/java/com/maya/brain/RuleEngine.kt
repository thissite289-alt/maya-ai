package com.maya.brain

/** কাজের সংবেদনশীলতা — ওয়েবসাইটের পারমিশন মডেলের হুবহু প্রতিফলন */
enum class Sensitivity { SAFE, SENSITIVE, HIGH, BLOCKED }

sealed class MayaAction {
    abstract val sensitivity: Sensitivity
    abstract val minLevel: Int
    abstract val skill: String

    data class LaunchApp(val pkg: String, val label: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "অ্যাপ খোলা"
    }
    data class OpenWhatsappChat(val contact: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "চ্যাট খোলা"
    }
    // A8 fix: আগে contact detect করে discard করা হতো — এখন contact-সহ পাঠানো হয়
    data class TypeAndSend(val text: String, val contact: String = "রাহাত") : MayaAction() {
        override val sensitivity = Sensitivity.SENSITIVE // ← অনুমতি লাগবে
        override val minLevel = 3
        override val skill = "মেসেজ পাঠানো"
    }
    data class TapText(val text: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "ট্যাপ করা"
    }
    data class ToggleWifi(val on: Boolean) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "Wi-Fi কন্ট্রোল"
    }
    data class ToggleBluetooth(val on: Boolean) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "ব্লুটুথ কন্ট্রোল"
    }
    /** নাম্বার ডায়াল (সরাসরি কল নয় — ডায়ালার খোলে, শেষ ধাপ তুমি নিজে) */
    data class Dial(val target: String) : MayaAction() {
        override val sensitivity = Sensitivity.SENSITIVE
        override val minLevel = 3
        override val skill = "কল ডায়াল"
    }
    /** Phase 3: স্ক্রিনের লেখা পড়া (UI tree + প্রয়োজনে OCR) */
    object ReadScreen : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 2
        override val skill = "স্ক্রিন পড়া"
    }
    /** Phase 5: নির্দিষ্ট মিনিট পরে command চালানো */
    data class ScheduleTask(val command: String, val delayMinutes: Long) : MayaAction() {
        override val sensitivity = Sensitivity.SENSITIVE
        override val minLevel = 4
        override val skill = "শিডিউল টাস্ক"
    }
    /** Phase 5: macro চালানো */
    data class RunMacro(val name: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 2
        override val skill = "ম্যাক্রো"
    }
    /** Phase 5: macro save করা */
    data class SaveMacro(val name: String, val commands: List<String>) : MayaAction() {
        override val sensitivity = Sensitivity.SENSITIVE
        override val minLevel = 3
        override val skill = "ম্যাক্রো সেভ"
    }
    /** Phase 5: notification auto-reply on/off */
    data class ToggleAutoReply(val on: Boolean) : MayaAction() {
        override val sensitivity = Sensitivity.SENSITIVE
        override val minLevel = 2
        override val skill = "অটো রিপ্লাই"
    }
    object Screenshot : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 2
        override val skill = "স্ক্রিনশট"
    }
    data class SetAlarm(val hour: Int, val label: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 2
        override val skill = "অ্যালার্ম"
    }
    object GoHome : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "হোম"
    }
    object GoBack : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "ব্যাক"
    }
    data class Unknown(val raw: String) : MayaAction() {
        override val sensitivity = Sensitivity.SAFE
        override val minLevel = 1
        override val skill = "—"
    }
    object Blocked : MayaAction() {
        override val sensitivity = Sensitivity.BLOCKED
        override val minLevel = 1
        override val skill = "—"
    }
}

/**
 * রুল ইঞ্জিন — একদম AI ছাড়া, পিওর Kotlin।
 * ওয়েবসাইটের কমান্ড সেন্টারের সিমুলেটরের হুবহু একই নিয়ম।
 * বাংলা সংখ্যা (০-৯) ও বাংলা/ইংরেজি/Banglish কিওয়ার্ড — সব সামলায়।
 */
class RuleEngine {

    private val bnDigits = "০১২৩৪৫৬৭৮৯"
    private fun String.en(): String =
        this.map { c -> if (c in bnDigits) '0' + bnDigits.indexOf(c) else c }.joinToString("")
    private fun numberIn(s: String): Int? =
        Regex("""\d+""").find(s.en())?.value?.toIntOrNull()

    private val contacts = listOf("রাহাত", "মা", "বাবা", "সাকিব", "জিয়া")

    // A8: app alias বাড়ানো হলো (কিছু package OEM ভেদে বদলায় — সেটিংস/ঘড়ির মতো)
    private val apps = mapOf(
        "whatsapp" to ("com.whatsapp" to "WhatsApp"), "হোয়াটসঅ্যাপ" to ("com.whatsapp" to "WhatsApp"),
        "youtube" to ("com.google.android.youtube" to "YouTube"), "ইউটিউব" to ("com.google.android.youtube" to "YouTube"),
        "facebook" to ("com.facebook.katana" to "Facebook"), "ফেসবুক" to ("com.facebook.katana" to "Facebook"),
        "messenger" to ("com.facebook.orca" to "Messenger"), "মেসেঞ্জার" to ("com.facebook.orca" to "Messenger"),
        "telegram" to ("org.telegram.messenger" to "Telegram"), "টেলিগ্রাম" to ("org.telegram.messenger" to "Telegram"),
        "chrome" to ("com.android.chrome" to "Chrome"), "ব্রাউজার" to ("com.android.chrome" to "Chrome"),
        "ক্যামেরা" to ("com.android.camera" to "Camera"), "camera" to ("com.android.camera" to "Camera"),
        "সেটিং" to ("com.android.settings" to "Settings"), "settings" to ("com.android.settings" to "Settings"),
        "গ্যালারি" to ("com.google.android.apps.photos" to "Gallery"), "gallery" to ("com.google.android.apps.photos" to "Gallery"),
        "ছবি" to ("com.google.android.apps.photos" to "Gallery"), "photos" to ("com.google.android.apps.photos" to "Gallery"),
        "ফাইল" to ("com.google.android.documentsui" to "Files"), "files" to ("com.google.android.documentsui" to "Files"),
        "ম্যাপ" to ("com.google.android.apps.maps" to "Maps"), "maps" to ("com.google.android.apps.maps" to "Maps"),
        "ঘড়ি" to ("com.google.android.deskclock" to "Clock"), "clock" to ("com.google.android.deskclock" to "Clock"),
        "মিউজিক" to ("com.google.android.apps.youtube.music" to "Music"), "music" to ("com.google.android.apps.youtube.music" to "Music"),
    )

    fun match(rawInput: String): MayaAction? {
        val t = rawInput.lowercase().trim()
        fun has(vararg ws: String) = ws.any { t.contains(it) }
        fun quoted(): String? = Regex("""['"](.+?)['"]""").find(rawInput)?.groupValues?.get(1)

        // 🔴 নিষিদ্ধ — নিরাপত্তা নীতি (A8: password/otp যেকোনো উল্লেখেই block)
        if (has("পাসওয়ার্ড", "password", "ওটিপি", "otp", "হ্যাক", "hack", "পিন ভাঙ", "পিন বের"))
            return MayaAction.Blocked

        // ⏰ Schedule (Phase 5) — "10 মিনিট পর WhatsApp খোলো"
        if (has("মিনিট পর", "মিনিট পরে", "minutes later")) {
            val mins = numberIn(t)
            if (mins != null) {
                val inner = rawInput.en()
                    .replace(Regex("""\d+\s*(মিনিট|minute|minutes)\s*(পর|পরে|later)?[, ]*"""), "")
                    .trim().trim('-', ':', ' ')
                if (inner.isNotBlank()) return MayaAction.ScheduleTask(inner, mins.toLong())
            }
        }

        // 💬 মেসেজ (সেনসিটিভ) — "মেসেজ দাও রাহাতকে '...'"
        if (has("মেসেজ", "message")) {
            val contact = contacts.firstOrNull { t.contains(it) } ?: "রাহাত"
            val text = quoted() ?: "আসসালামু আলাইকুম! কেমন আছো?"
            return MayaAction.TypeAndSend(text, contact) // A8 fix: contact আর discard হয় না
        }

        // 💬 শুধু চ্যাট খোলা (SAFE) — "রাহাতের চ্যাট খোলো" (A8: আগে dead code ছিল)
        if (has("চ্যাট খোল", "চ্যাট ওপেন", "chat খোল", "chat open")) {
            val contact = contacts.firstOrNull { t.contains(it) } ?: "রাহাত"
            return MayaAction.OpenWhatsappChat(contact)
        }

        // 📞 কল ডায়াল (সেনসিটিভ) — নাম্বার থাকলেই; নাম দিয়ে পরে Contact Book থেকে আসবে
        if (has("কল দাও", "কল কর", "call কর", "ডায়াল কর", "dial কর")) {
            val num = Regex("""\+?\d[\d\s\-]{5,}\d""").find(rawInput.en())
                ?.value?.replace(Regex("[^0-9+]"), "")
            if (!num.isNullOrBlank()) return MayaAction.Dial(num)
            // নাম্বার না থাকলে নাম ধরে (ContactBook পরে আসল নাম্বার খুঁজবে)
            val contact = contacts.firstOrNull { t.contains(it) }
            return if (contact != null) MayaAction.Dial(contact) else null
        }

        // 📶 Wi-Fi / ব্লুটুথ
        if (has("wi-fi", "wifi", "ওয়াইফাই")) {
            val off = has("বন্ধ", "off", "বন্দ")
            return MayaAction.ToggleWifi(on = !off)
        }
        if (has("bluetooth", "ব্লুটুথ")) {
            val off = has("বন্ধ", "off", "বন্দ")
            return MayaAction.ToggleBluetooth(on = !off)
        }

        // 📸 স্ক্রিনশট
        if (has("স্ক্রিনশট", "screenshot")) return MayaAction.Screenshot

        // ⏰ অ্যালার্ম
        if (has("অ্যালার্ম", "alarm")) {
            return MayaAction.SetAlarm(numberIn(t) ?: 7, "মায়ার অ্যালার্ম")
        }

        // 👁️ স্ক্রিন পড়া (Phase 3)
        if (has("স্ক্রিন পড়", "পড়ে শোনাও", "screen read", "read screen")) return MayaAction.ReadScreen

        // 🤖 Auto-reply toggle (Phase 5)
        if (has("অটো রিপ্লাই", "auto reply", "auto-reply")) {
            val off = has("বন্ধ", "off", "বন্দ")
            return MayaAction.ToggleAutoReply(on = !off)
        }

        // 🎬 Macro save/run (Phase 5) — "ম্যাক্রো সেভ করো সকাল: WhatsApp খোলো; Wi-Fi চালু করো"
        if (has("ম্যাক্রো সেভ", "ম্যাক্রো বানাও", "macro save")) {
            val mm = Regex("""ম্যাক্রো (?:সেভ|বানাও) করো\s+(\S+)\s*[:\-]\s*(.+)""").find(rawInput)
            if (mm != null)
                return MayaAction.SaveMacro(
                    mm.groupValues[1],
                    mm.groupValues[2].split(";").map { it.trim() }.filter { it.isNotBlank() }
                )
        }
        if (has("ম্যাক্রো চালাও", "ম্যাক্রো চালু কর", "macro চালাও")) {
            val name = rawInput.trim().split(Regex("""\s+""")).lastOrNull()?.trim() ?: "macro"
            return MayaAction.RunMacro(name)
        }

        // 👆 ট্যাপ (SAFE) — "Send-এ ট্যাপ করো" / "ট্যাপ করো 'Send'" (A8: আগে return হতো না)
        if (has("ট্যাপ কর", "tap কর", "tap on", "ক্লিক কর", "click কর")) {
            val target = quoted()
                ?: t.replace(Regex("ট্যাপ করো|tap on|tap করো|ক্লিক করো|click করো|ট্যাপ|tap|ক্লিক|click", RegexOption.IGNORE_CASE), "")
                    .trim().trim('-', ':', ' ')
            if (target.isNotBlank()) return MayaAction.TapText(target)
        }

        // 📱 অ্যাপ খোলা
        if (has("খোল", "খুল", "open", "চালু কর")) {
            for ((key, pkgLabel) in apps) if (t.contains(key))
                return MayaAction.LaunchApp(pkgLabel.first, pkgLabel.second)
        }

        // 🏠 নেভিগেশন
        if (has("হোম", "home")) return MayaAction.GoHome
        if (has("ব্যাক", "back", "ফিরে")) return MayaAction.GoBack

        return null // কোনো রুলে ম্যাচ হয়নি → হাইব্রিড ব্রেইন পরের ধাপে যাবে
    }
}
