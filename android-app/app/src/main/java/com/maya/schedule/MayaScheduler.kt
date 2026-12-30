package com.maya.schedule

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import com.maya.brain.BrainResult
import com.maya.brain.HybridBrain
import com.maya.data.MayaMemory
import java.util.concurrent.TimeUnit

/**
 * Phase 5 — Schedule: নির্দিষ্ট সময় পরে command চালানো (WorkManager)।
 * Sensitive কাজ background-এ হলে সরাসরি হয় না (false) — permission ছাড়া নয়।
 */
object MayaScheduler {

    fun schedule(context: Context, command: String, delayMinutes: Long): Boolean {
        return try {
            val request = OneTimeWorkRequestBuilder<MayaTaskWorker>()
                .setInitialDelay(delayMinutes.coerceAtLeast(1), TimeUnit.MINUTES)
                .setInputData(workDataOf("cmd" to command))
                .build()
            WorkManager.getInstance(context).enqueue(request)
            true
        } catch (_: Exception) {
            false
        }
    }
}

class MayaTaskWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {

    override suspend fun doWork(): Result {
        val cmd = inputData.getString("cmd") ?: return Result.failure()
        val brain = HybridBrain(applicationContext)
        val memory = MayaMemory(applicationContext)
        return when (val result = brain.think(cmd, memory.level())) {
            is BrainResult.Ready -> {
                if (result.needsPermission) {
                    Result.failure() // background-এ অনুমতি নেওয়া যায় না
                } else if (brain.execute(result)) {
                    memory.reward(result)
                    Result.success()
                } else {
                    Result.retry()
                }
            }
            else -> Result.failure()
        }
    }
}
