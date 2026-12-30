package com.maya.voice

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import java.util.Locale

/**
 * মায়ার কান ও মুখ — বাংলা/ইংরেজি ভয়েস ইনপুট ও উত্তর।
 * ফেজ ৪ এর কাজ। ওয়েক ওয়ার্ড "মায়া" শুনলে শোনা শুরু করবে।
 */
class VoiceIO(context: Context) {

    private var tts: TextToSpeech? = null
    private val recognizer: SpeechRecognizer? =
        if (SpeechRecognizer.isRecognitionAvailable(context)) SpeechRecognizer.createSpeechRecognizer(context) else null

    init {
        tts = TextToSpeech(context) { status ->
            if (status == TextToSpeech.SUCCESS) {
                // বাংলা থাকলে বাংলা, না হলে ইংরেজি
                val bn = Locale("bn", "BD")
                if (tts?.setLanguage(bn) == TextToSpeech.LANG_MISSING_DATA) {
                    tts?.language = Locale.US
                }
            }
        }
    }

    fun speak(text: String) {
        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "maya_utterance")
    }

    /** একবার শোনে — ফল আসে onResult এ। ভাষা: বাংলা (bn-BD) */
    fun listenOnce(onResult: (String) -> Unit, onError: (String) -> Unit) {
        val sr = recognizer ?: return onError("এই ফোনে ভয়েস রিকগনিশন নেই")
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, "bn-BD")
            putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false)
        }
        sr.setRecognitionListener(object : RecognitionListener {
            override fun onResults(results: Bundle?) {
                val text = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull()
                if (text != null) onResult(text) else onError("কিছু শুনতে পাইনি")
            }
            override fun onError(error: Int) = onError("ভয়েস এরর: $error")
            override fun onReadyForSpeech(p: Bundle?) {}
            override fun onBeginningOfSpeech() {}
            override fun onRmsChanged(v: Float) {}
            override fun onBufferReceived(b: ByteArray?) {}
            override fun onEndOfSpeech() {}
            override fun onPartialResults(p: Bundle?) {}
            override fun onEvent(t: Int, p: Bundle?) {}
        })
        sr.startListening(intent)
    }

    /** ফোনের মাইক্রোফোন আপাতত বন্ধ (wake loop থামাতে) */
    fun stopListening() {
        recognizer?.cancel()
    }

    /**
     * A11 (Wake word): "মায়া" বলে ডাকলেই onWake আসে — তারপর isActive() true থাকলে
     * আবার শুনতে থাকে। অন্য কথা শুনলে (ডাক না হলে) চুপচাপ পরের session-এ যায়, user-কে disturb করে না।
     *
     * সীমাবদ্ধতা (সত্যি কথা): এটা SpeechRecognizer loop — app screen খোলা থাকলেই কাজ করে।
     * Screen বন্ধ রেখে 24/7 শোনার জন্য Phase 4-এ Foreground Service + Porcupine/openWakeWord
     * model লাগবে (REMAINING-WORK.md দেখো)।
     */
    fun startWakeWordLoop(onWake: (String) -> Unit, isActive: () -> Boolean) {
        fun session() {
            if (!isActive()) return
            listenOnce(
                onResult = { text ->
                    val low = text.lowercase()
                    val heard = low.contains("মায়া") || low.contains("maya")
                    if (heard) onWake(text)
                    else if (isActive()) session() // ডাক নয় — আবার শুনি
                },
                onError = {
                    // SpeechRecognizer timeout/error খুব স্বাভাবিক — একটু wait করে আবার শুনি
                    if (isActive()) {
                        android.os.Handler(android.os.Looper.getMainLooper())
                            .postDelayed({ session() }, 800)
                    }
                }
            )
        }
        session()
    }

    fun release() {
        tts?.shutdown()
        recognizer?.destroy()
    }
}
