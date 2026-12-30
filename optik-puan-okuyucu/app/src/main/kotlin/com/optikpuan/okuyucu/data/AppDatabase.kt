package com.optikpuan.okuyucu.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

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
    version = 2,
    exportSchema = true,
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun schoolDao(): SchoolDao
    abstract fun examDao(): ExamDao

    companion object {
        const val NAME = "optik.db"

        /** 2. aşama: sınavlara form anahtarı. */
        val MIGRATION_1_2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("ALTER TABLE exams ADD COLUMN formKey INTEGER NOT NULL DEFAULT 0")
                db.execSQL("UPDATE exams SET formKey = random() & 9223372036854775807")
                db.execSQL("CREATE UNIQUE INDEX IF NOT EXISTS index_exams_formKey ON exams (formKey)")
            }
        }

        fun create(context: Context): AppDatabase =
            Room.databaseBuilder(context, AppDatabase::class.java, NAME)
                .addMigrations(MIGRATION_1_2)
                .build()
    }
}
