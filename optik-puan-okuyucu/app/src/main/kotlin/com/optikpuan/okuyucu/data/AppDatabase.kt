package com.optikpuan.okuyucu.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

/*
 * Şema değişirse version artırılıp Migration eklenmeli; veriyi silen
 * fallbackToDestructiveMigration bilerek kullanılmıyor.
 */
@Database(
    entities = [
        SchoolClass::class,
        Student::class,
        Exam::class,
        Question::class,
        Outcome::class,
        QuestionOutcome::class,
        Paper::class,
        Score::class,
    ],
    version = 1,
    exportSchema = true,
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun schoolDao(): SchoolDao

    companion object {
        fun create(context: Context): AppDatabase =
            Room.databaseBuilder(context, AppDatabase::class.java, "optik.db").build()
    }
}
