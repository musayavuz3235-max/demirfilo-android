package com.optikpuan.okuyucu

import android.content.Context
import android.database.sqlite.SQLiteConstraintException
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import com.optikpuan.okuyucu.core.importer.ParsedStudent
import com.optikpuan.okuyucu.data.AppDatabase
import com.optikpuan.okuyucu.data.SaveResult
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.data.Student
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class DatabaseTest {
    private val db = Room.inMemoryDatabaseBuilder(
        ApplicationProvider.getApplicationContext<Context>(),
        AppDatabase::class.java,
    ).build()
    private val repository = SchoolRepository(db)

    @After
    fun close() = db.close()

    private fun count(table: String): Int =
        db.openHelper.readableDatabase.query("SELECT COUNT(*) FROM $table").use {
            it.moveToFirst()
            it.getInt(0)
        }

    private fun sql(statement: String) = db.openHelper.writableDatabase.execSQL(statement)

    @Test
    fun aktarmaEklerGuncellerAmaSilmez() = runBlocking {
        repository.saveClass(0, "9-B")
        val classId = repository.observeClasses().first().single().id
        repository.saveStudent(Student(classId = classId, number = 1, fullName = "Eski Ad"))
        repository.saveStudent(Student(classId = classId, number = 2, fullName = "Dosyada Yok"))

        val incoming = listOf(ParsedStudent(1, 1, "Yeni Ad"), ParsedStudent(2, 3, "Üçüncü"))
        repository.import(classId, incoming)

        val students = repository.observeStudents(classId).first()
        assertEquals(
            listOf(1 to "Yeni Ad", 2 to "Dosyada Yok", 3 to "Üçüncü"),
            students.map { it.number to it.fullName },
        )
        // İkinci aktarma hiçbir şeyi değiştirmez.
        val again = repository.import(classId, incoming)
        assertEquals(0 to 2, again.added.size to again.unchanged)
    }

    @Test
    fun turkceHarflerleAyniSinifAdiYakalanir() = runBlocking {
        assertEquals(SaveResult.Saved, repository.saveClass(0, "11 İNGİLİZCE"))
        assertEquals(
            SaveResult.Duplicate("11 İNGİLİZCE"),
            repository.saveClass(0, "  11  ingilizce "),
        )
    }

    /** Henüz arayüzü olmayan tabloların ilişkileri de doğru kurulmuş olmalı. */
    @Test
    fun sinifSilininceSinavVeNotlarDaSilinir() = runBlocking {
        repository.saveClass(0, "10-C")
        val classId = repository.observeClasses().first().single().id
        sql("INSERT INTO students(id, classId, number, fullName) VALUES (1, $classId, 5, 'A')")
        sql("INSERT INTO exams(id, classId, name, dateEpochDay) VALUES (1, $classId, 'Yazılı', 0)")
        sql("INSERT INTO questions(id, examId, position, maxHalfPoints) VALUES (1, 1, 1, 20)")
        sql("INSERT INTO outcomes(id, code, description) VALUES (1, 'M.10.1', 'Kazanım')")
        sql("INSERT INTO question_outcomes(questionId, outcomeId) VALUES (1, 1)")
        sql("INSERT INTO papers(id, examId, studentId, status, readAtMillis) VALUES (1, 1, 1, 'COMPLETE', 0)")
        sql("INSERT INTO scores(paperId, questionId, halfPoints, source) VALUES (1, 1, 15, 'SCAN')")

        assertThrows(SQLiteConstraintException::class.java) {
            sql("INSERT INTO papers(examId, studentId, status, readAtMillis) VALUES (1, 1, 'COMPLETE', 0)")
        }

        repository.deleteClass(classId)

        listOf("students", "exams", "questions", "question_outcomes", "papers", "scores")
            .forEach { assertEquals(it, 0, count(it)) }
        assertEquals(1, count("outcomes")) // kazanımlar sınıfa bağlı değildir
    }
}
