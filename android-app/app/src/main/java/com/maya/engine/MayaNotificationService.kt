package com.maya.engine

import android.app.Notification
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import com.maya.brain.MayaAction
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/**
 * মায়ার কান — নোটিফিকেশন শোনা (A10)।
 * সেটিংস → Notification Access থেকে অনুমতি দিতে হয় (PermissionHelper.openNotificationListenerSettings)।
 * সাম্প্রতিক নোটিফিকেশনগুলো memory-তে রাখে; HybridBrain/ChatScreen পরে এগুলো পড়ে উত্তর দিতে পারবে।
 * Phase 5-এ এখান থেকে auto-reply / summary যোগ হবে।
 */
class MayaNotificationService : NotificationListenerService() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)

    companion object {
        @Volatile
        var instance: MayaNotificationService? = null
            private set

        val isRunning: Boolean get() = instance != null

        private const val MAX_RECENT = 50

        @Volatile
        private var recentList: List<String> = emptyList()

        /** সর্বশেষ নোটিফিকেশনগুলোর সংক্ষিপ্ত তালিকা (সাম্প্রতিক আগে) */
        fun recent(): List<String> = recentList
    }

    override fun onListenerConnected() {
        super.onListenerConnected()
        instance = this
    }

    override fun onListenerDisconnected() {
        if (instance === this) instance = null
        super.onListenerDisconnected()
    }

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        val n = sbn?.notification ?: return
        val extras = n.extras
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
        val text = extras.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString()
            ?: extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
        if (title.isBlank() && text.isBlank()) return
        val line = "${sbn.packageName}: $title — $text".trim()
        synchronized(this) {
            recentList = (listOf(line) + recentList).take(MAX_RECENT)
        }
        maybeAutoReply(sbn.packageName, title)
    }

    /**
     * Phase 5 — Auto-reply: শুধু যখন user নিজে "অটো রিপ্লাই চালু করো" বলেছে (default OFF)।
     * WhatsApp notification এলে ঐ contact-কে ভদ্র auto-reply পাঠায়।
     * (Accessibility service চালু থাকলে তবেই কাজ করবে।)
     */
    private fun maybeAutoReply(pkg: String, contact: String) {
        if (pkg != "com.whatsapp" || contact.isBlank()) return
        val enabled = getSharedPreferences("maya_settings", MODE_PRIVATE)
            .getBoolean("auto_reply", false)
        if (!enabled) return
        scope.launch {
            delay(1500)
            runCatching {
                ActionExecutor(applicationContext).execute(
                    MayaAction.TypeAndSend(
                        "আসসালামু আলাইকুম! আমি এখন ব্যস্ত আছি, একটু পরে কথা হবে।",
                        contact
                    )
                )
            }
        }
    }

    override fun onDestroy() {
        scope.cancel()
        super.onDestroy()
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification?) {
        // সারাংশ তৈরির জন্য recent তালিকাই যথেষ্ট; removed-এ কিছু করতে হয় না
    }
}
