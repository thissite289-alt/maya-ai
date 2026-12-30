package com.maya.security

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.text.TextUtils
import com.maya.engine.MayaAccessibilityService

/**
 * পারমিশন সহায়ক — মায়ার "৬টি চাবি" একবার সেটআপ করতে সাহায্য করে।
 * (তালিকা: 02-full-plan.md → সেকশন ৭)
 */
object PermissionHelper {

    /** Accessibility চালু আছে কিনা */
    fun isAccessibilityOn(context: Context): Boolean {
        if (MayaAccessibilityService.isRunning) return true
        val expected = ComponentName(context, MayaAccessibilityService::class.java).flattenToString()
        val enabled = Settings.Secure.getString(
            context.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
        ) ?: return false
        val splitter = TextUtils.SimpleStringSplitter(':').apply { setString(enabled) }
        return splitter.any { it.equals(expected, ignoreCase = true) }
    }

    /** Overlay (অন্য অ্যাপের ওপর ভাসা) অনুমতি */
    fun canOverlay(context: Context): Boolean = Settings.canDrawOverlays(context)

    fun openAccessibilitySettings(context: Context) =
        context.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))

    fun openOverlaySettings(context: Context) =
        context.startActivity(
            Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:${context.packageName}"))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        )

    fun openNotificationListenerSettings(context: Context) =
        context.startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))

    /** সেটআপ উইজার্ড: যেটা বাকি সেটা একে একে খোলে */
    fun openAllSettings(context: Context) {
        when {
            !isAccessibilityOn(context) -> openAccessibilitySettings(context)
            !canOverlay(context) -> openOverlaySettings(context)
            else -> openNotificationListenerSettings(context)
        }
    }
}
