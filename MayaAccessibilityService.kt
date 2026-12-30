package com.maya.engine

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.GestureDescription
import android.content.ContentValues
import android.graphics.Bitmap
import android.graphics.Path
import android.os.Build
import android.os.Bundle
import android.provider.MediaStore
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import java.io.OutputStream

/**
 * মায়ার হাত — AccessibilityService।
 * এটা দিয়েই ট্যাপ, স্ক্রল, টাইপ, অ্যাপ নেভিগেশন হয়।
 * সেটিংস → Accessibility → মায়া AI চালু করতে হবে (PermissionHelper সাহায্য করে)।
 */
class MayaAccessibilityService : AccessibilityService() {

    companion object {
        var instance: MayaAccessibilityService? = null
            private set
        val isRunning get() = instance != null
    }

    override fun onServiceConnected() {
        super.onServiceConnected()
        instance = this
    }

    override fun onDestroy() {
        instance = null
        super.onDestroy()
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {}
    override fun onInterrupt() {}

    // ---------- স্ক্রিন পড়া ----------

    fun root(): AccessibilityNodeInfo? = rootInActiveWindow

    /** স্ক্রিনে লেখা খুঁজে নোড বের করে (বাংলা/ইংরেজি দুটোই) */
    fun findByText(text: String): AccessibilityNodeInfo? {
        val r = root() ?: return null
        val nodes = r.findAccessibilityNodeInfosByText(text)
        return nodes.firstOrNull { it.isVisibleToUser }
    }

    /** সব এডিটেবল ফিল্ডে টেক্সট বসায় (মেসেজ টাইপ করার জন্য) */
    fun typeText(text: String): Boolean {
        val r = root() ?: return false
        val target = findEditable(r) ?: return false
        val args = Bundle().apply {
            putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, text)
        }
        return target.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args)
    }

    private fun findEditable(node: AccessibilityNodeInfo): AccessibilityNodeInfo? {
        if (node.isEditable && node.isVisibleToUser) return node
        for (i in 0 until node.childCount) {
            node.getChild(i)?.let { findEditable(it)?.let { f -> return f } }
        }
        return null
    }

    /**
     * A7 helper: লেখা অনুযায়ী টগলের বর্তমান অবস্থা (null = জানা যায়নি)।
     * Quick Settings tile-এর node-এ isChecked / stateDescription থাকে।
     */
    fun isCheckedText(text: String): Boolean? {
        var n: AccessibilityNodeInfo? = findByText(text) ?: return null
        var hops = 0
        while (n != null && hops < 6) {
            if (n.isChecked) return true
            // অনেক OEM tile-এ checked flag না রেখে stateDescription-এ on/off লেখে
            val sd = n.stateDescription?.toString()?.lowercase()
            if (sd != null) {
                if (sd.contains("on") || sd.contains("চালু") || sd.contains("সক্রিয়")) return true
                if (sd.contains("off") || sd.contains("বন্ধ") || sd.contains("নিষ্ক্রিয়")) return false
            }
            val cd = n.contentDescription?.toString()?.lowercase()
            if (cd != null && cd.contains(text.lowercase())) {
                if (cd.contains("on") || cd.contains("চালু")) return true
                if (cd.contains("off") || cd.contains("বন্ধ")) return false
            }
            n = n.parent
            hops++
        }
        return null
    }

    /**
     * A6: আসল স্ক্রিনশট — Android 11+ AccessibilityService.takeScreenshot API দিয়ে
     * Gallery (Pictures/Maya)-তে PNG save করে। আগের stub শুধু true/false ফেরাত।
     * Android 8–10-এ এই API নেই, তাই false যাবে (MediaProjection Phase 3+ এর কাজ)।
     */
    fun takeScreenshotToGallery(onDone: (Boolean) -> Unit) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) { // R = Android 11
            onDone(false)
            return
        }
        try {
            takeScreenshot(0, mainExecutor, object : AccessibilityService.TakeScreenshotCallback() {
                override fun onSuccess(screenshotResult: AccessibilityService.ScreenshotResult) {
                    var ok = false
                    try {
                        val hb = screenshotResult.hardwareBuffer
                        val bmp = Bitmap.wrapHardwareBuffer(hb, null)
                            ?.copy(Bitmap.Config.ARGB_8888, false)
                        hb.close()
                        if (bmp != null) {
                            ok = saveBitmapToGallery(bmp)
                            bmp.recycle()
                        }
                    } catch (_: Exception) {
                        ok = false
                    }
                    onDone(ok)
                }

                override fun onFailure(errorCode: Int) {
                    onDone(false)
                }
            })
        } catch (_: Exception) {
            onDone(false)
        }
    }

    private fun saveBitmapToGallery(bmp: Bitmap): Boolean {
        val name = "maya_${System.currentTimeMillis()}.png"
        val values = ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, name)
            put(MediaStore.Images.Media.MIME_TYPE, "image/png")
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Maya")
            }
        }
        var stream: OutputStream? = null
        return try {
            val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                ?: return false
            stream = contentResolver.openOutputStream(uri) ?: return false
            bmp.compress(Bitmap.CompressFormat.PNG, 100, stream)
        } catch (_: Exception) {
            false
        } finally {
            stream?.close()
        }
    }

    /** Phase 3: স্ক্রিনের সব visible লেখা (UI tree থেকে) — ScreenReader ব্যবহার করে */
    fun getScreenTexts(): List<String> {
        val r = root() ?: return emptyList()
        val out = LinkedHashSet<String>()
        fun walk(node: AccessibilityNodeInfo) {
            if (node.isVisibleToUser) {
                val txt = node.text?.toString()?.trim().orEmpty()
                if (txt.isNotBlank()) out.add(txt)
                val cd = node.contentDescription?.toString()?.trim().orEmpty()
                if (cd.isNotBlank()) out.add(cd)
            }
            for (i in 0 until node.childCount) {
                node.getChild(i)?.let { walk(it) }
            }
        }
        walk(r)
        return out.take(120)
    }

    /** Phase 3: OCR-এর জন্য screenshot Bitmap (Android 11+), না হলে null */
    fun captureScreenshotBitmap(onDone: (Bitmap?) -> Unit) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            onDone(null); return
        }
        try {
            takeScreenshot(0, mainExecutor, object : AccessibilityService.TakeScreenshotCallback() {
                override fun onSuccess(screenshotResult: AccessibilityService.ScreenshotResult) {
                    var bmp: Bitmap? = null
                    try {
                        val hb = screenshotResult.hardwareBuffer
                        bmp = Bitmap.wrapHardwareBuffer(hb, null)
                            ?.copy(Bitmap.Config.ARGB_8888, false)
                        hb.close()
                    } catch (_: Exception) {
                        bmp = null
                    }
                    onDone(bmp)
                }

                override fun onFailure(errorCode: Int) {
                    onDone(null)
                }
            })
        } catch (_: Exception) {
            onDone(null)
        }
    }

    // ---------- হাতের কাজ ----------

    fun clickText(text: String): Boolean {
        val node = findByText(text) ?: return false
        var n: AccessibilityNodeInfo? = node
        while (n != null) {
            if (n.isClickable) return n.performAction(AccessibilityNodeInfo.ACTION_CLICK)
            n = n.parent
        }
        // ক্লিকেবল প্যারেন্ট না পেলে কোঅর্ডিনেটে ট্যাপ
        val rect = android.graphics.Rect()
        node.getBoundsInScreen(rect)
        tap(rect.centerX().toFloat(), rect.centerY().toFloat())
        return true
    }

    fun tap(x: Float, y: Float) {
        val path = Path().apply { moveTo(x, y) }
        val gesture = GestureDescription.Builder()
            .addStroke(GestureDescription.StrokeDescription(path, 0, 80))
            .build()
        dispatchGesture(gesture, null, null)
    }

    fun swipeUp() {
        val w = resources.displayMetrics.widthPixels
        val h = resources.displayMetrics.heightPixels
        val path = Path().apply {
            moveTo(w / 2f, h * 0.75f)
            lineTo(w / 2f, h * 0.30f)
        }
        val gesture = GestureDescription.Builder()
            .addStroke(GestureDescription.StrokeDescription(path, 0, 350))
            .build()
        dispatchGesture(gesture, null, null)
    }

    fun back() = performGlobalAction(GLOBAL_ACTION_BACK)
    fun home() = performGlobalAction(GLOBAL_ACTION_HOME)
    fun notifications() = performGlobalAction(GLOBAL_ACTION_NOTIFICATIONS)
    fun quickSettings() = performGlobalAction(GLOBAL_ACTION_QUICK_SETTINGS)
}
