package com.maya.data.db

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase

/**
 * Phase 6 — Room DB memory।
 * প্রতিটা সফল কমান্ড এখানে log হয় (কখন, কোন skill, কত XP)।
 * SharedPreferences-এর MayaMemory (XP/level) এর পাশাপাশি বড় ইতিহাস রাখে।
 */
@Entity(tableName = "history")
data class HistoryEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val timestamp: Long = System.currentTimeMillis(),
    val userText: String,
    val skill: String,
    val xpGain: Int
)

@Dao
interface HistoryDao {
    @Insert
    suspend fun insert(entry: HistoryEntity)

    @Query("SELECT * FROM history ORDER BY timestamp DESC LIMIT 50")
    suspend fun recent(): List<HistoryEntity>

    @Query("SELECT COUNT(*) FROM history")
    suspend fun count(): Int
}

@Database(entities = [HistoryEntity::class], version = 1, exportSchema = false)
abstract class MayaDatabase : RoomDatabase() {
    abstract fun historyDao(): HistoryDao

    companion object {
        @Volatile
        private var INSTANCE: MayaDatabase? = null

        fun get(context: Context): MayaDatabase =
            INSTANCE ?: synchronized(this) {
                Room.databaseBuilder(
                    context.applicationContext,
                    MayaDatabase::class.java,
                    "maya.db"
                ).build().also { INSTANCE = it }
            }
    }
}
