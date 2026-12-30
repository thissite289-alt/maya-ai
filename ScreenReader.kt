package com.maya.engine

import android.graphics.Bitmap
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

/**
 * মায়ার চোখ (Phase 3) — স্ক্রিন পড়া।
 * ১) প্রথমে Accessibility UI tree থেকে visible text/contentDescription নেয় (দ্রুত, offline)
 * ২) Tree-তে কিছু না থাকলে screenshot নিয়ে ML Kit OCR দিয়ে লেখা পড়ে
 */
object ScreenReader {

    @Volatile
    var lastText: String = ""
        private set

    private val ocr by lazy { TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS) }

    suspend fun readCurrentScreen(service: MayaAccessibilityService): Boolean {
        val treeTexts = service.getScreenTexts()
        if (treeTexts.isNotEmpty()) {
            lastText = treeTexts.joinToString("\n").take(3000)
            return true
        }
        // UI tree ফাঁকা হলে OCR fallback (screenshot → ছবির লেখা পড়া)
        val bmp = captureBitmap(service) ?: return false
        val text = runOcr(bmp)
        bmp.recycle()
        lastText = text.take(3000)
        return text.isNotBlank()
    }

    private suspend fun captureBitmap(service: MayaAccessibilityService): Bitmap? =
        suspendCancellableCoroutine { cont ->
            service.captureScreenshotBitmap { bmp ->
                if (cont.isActive) cont.resume(bmp)
            }
        }

    private suspend fun runOcr(bmp: Bitmap): String =
        suspendCancellableCoroutine { cont ->
            try {
                val image = InputImage.fromBitmap(bmp, 0)
                ocr.process(image)
                    .addOnSuccessListener { result ->
                        if (cont.isActive) cont.resume(result.text)
                    }
                    .addOnFailureListener {
                        if (cont.isActive) cont.resume("")
                    }
            } catch (_: Exception) {
                if (cont.isActive) cont.resume("")
            }
        }
}
