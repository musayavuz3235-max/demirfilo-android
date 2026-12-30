package com.optikpuan.okuyucu

import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.net.Uri
import android.os.Looper
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.scan.AskReason
import com.optikpuan.okuyucu.core.scan.NumberReading
import com.optikpuan.okuyucu.core.scan.QuestionReading
import com.optikpuan.okuyucu.data.AppDatabase
import com.optikpuan.okuyucu.data.ExamDraft
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.ExamSaveResult
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.data.Student
import com.optikpuan.okuyucu.scan.PhotoRead
import com.optikpuan.okuyucu.scan.PhotoReader
import com.optikpuan.okuyucu.ui.scan.TryReadViewModel
import com.optikpuan.okuyucu.ui.scan.TryState
import java.io.File
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.json.JSONObject
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Shadows.shadowOf
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExamTest {
    private val context = ApplicationProvider.getApplicationContext<Context>()
    private var db = Room.inMemoryDatabaseBuilder(context, AppDatabase::class.java).build()

    @After
    fun close() = db.close()

    private fun saved(result: ExamSaveResult) = (result as ExamSaveResult.Saved).id

    @Test
    fun duzenlemeSoruKimliklerini_ve_formAnahtariniKorur() = runBlocking {
        val school = SchoolRepository(db)
        val exams = ExamRepository(db)
        school.saveClass(0, "10-A")
        val classId = school.observeClasses().first().single().id

        val draft = ExamDraft(0, classId, "  1.  Yazılı ", 20000, listOf(10, 15, 20))
        val id = saved(exams.save(draft))
        val exam = exams.exam(id)!!
        val before = exams.questions(id)
        assertEquals("1. Yazılı", exam.name)
        assertEquals(listOf(1 to 10, 2 to 15, 3 to 20), before.map { it.position to it.maxHalfPoints })
        val summary = exams.observeExams().first().single()
        assertEquals(Triple("10-A", 3, 45), Triple(summary.className, summary.questionCount, summary.totalHalfPoints))

        exams.save(draft.copy(id = id, maxHalfPoints = listOf(12, 15)))
        val shorter = exams.questions(id)
        assertEquals(before.take(2).map { it.id }, shorter.map { it.id })
        assertEquals(listOf(12, 15), shorter.map { it.maxHalfPoints })

        exams.save(draft.copy(id = id, maxHalfPoints = listOf(12, 15, 4, 4)))
        assertEquals(listOf(12, 15, 4, 4), exams.questions(id).map { it.maxHalfPoints })
        assertEquals(exam.formKey, exams.exam(id)!!.formKey)

        val second = saved(exams.save(draft))
        assertNotEquals(exam.formKey, exams.exam(second)!!.formKey)

        // Okutulmuş kâğıt varken sınıf değiştirilemez.
        school.saveClass(0, "10-B")
        val other = school.observeClasses().first().first { it.name == "10-B" }.id
        school.saveStudent(Student(classId = classId, number = 1, fullName = "A"))
        val studentId = school.observeStudents(classId).first().single().id
        db.openHelper.writableDatabase.execSQL(
            "INSERT INTO papers(examId, studentId, status, readAtMillis) VALUES ($id, $studentId, 'COMPLETE', 0)",
        )
        assertEquals(ExamSaveResult.ClassLocked, exams.save(draft.copy(id = id, classId = other)))
        assertEquals(classId, exams.exam(id)!!.classId)
    }

    @Test
    fun denemeOkumasi_ogrenciyiEslestirir_veBelirsizkenToplamVermez() = runBlocking {
        val school = SchoolRepository(db)
        val exams = ExamRepository(db)
        school.saveClass(0, "10-A")
        val classId = school.observeClasses().first().single().id
        school.saveStudent(Student(classId = classId, number = 214, fullName = "Ayşe"))
        val studentId = school.observeStudents(classId).first().single().id
        val examId = saved(exams.save(ExamDraft(0, classId, "Yazılı", 20000, listOf(20, 20))))
        val key = exams.exam(examId)!!.formKey

        fun outcome(code: FormCode, vararg readings: QuestionReading, number: NumberReading? = null): TryState {
            val read = PhotoRead.Read(code, readings.map { PhotoRead.Row(it, null) }, number, null)
            val reader = PhotoReader { _, examKey, max ->
                assertEquals(key to listOf(20, 20), examKey to max)
                read
            }
            val viewModel = TryReadViewModel(exams, school, examId, reader)
            viewModel.read(Uri.EMPTY)
            val deadline = System.currentTimeMillis() + 5_000
            while (viewModel.state == TryState.Working && System.currentTimeMillis() < deadline) {
                shadowOf(Looper.getMainLooper()).idle()
                Thread.sleep(5)
            }
            return viewModel.state
        }

        val named = FormCode.Named(key, 1, studentId, 214)
        val whole = outcome(named, QuestionReading.Value(15), QuestionReading.Value(20)) as TryState.Done
        assertEquals(Triple("Ayşe", 35, 0), Triple(whole.student?.fullName, whole.total, whole.asked))

        val partial = outcome(named, QuestionReading.Value(15), QuestionReading.Ask(AskReason.DOUBLE))
            as TryState.Done
        assertEquals(null to 1, partial.total to partial.asked)

        // Numara artık uyuşmuyorsa form kimseye yazılmaz.
        val stale = FormCode.Named(key, 1, studentId, 999)
        assertEquals(null, (outcome(stale, QuestionReading.Value(1)) as TryState.Done).student)

        val blank = FormCode.Blank(key, 1, 4)
        val found = outcome(blank, QuestionReading.Value(1), number = NumberReading.Value(214)) as TryState.Done
        assertEquals("Ayşe", found.student?.fullName)
        val unread = outcome(blank, QuestionReading.Value(1), number = NumberReading.Ask(AskReason.DOUBLE))
        assertEquals(null, (unread as TryState.Done).student)
    }

    /** 1. aşamayı kurmuş telefondaki veritabanı, veri kaybetmeden yükselmeli. */
    @Test
    fun birinciSurumdenYukseltmeVeriyiKorur() = runBlocking {
        val name = "yukseltme.db"
        val file = context.getDatabasePath(name).apply { parentFile!!.mkdirs() }
        val schema = JSONObject(
            File("schemas/com.optikpuan.okuyucu.data.AppDatabase/1.json").readText(),
        ).getJSONObject("database")

        SQLiteDatabase.openOrCreateDatabase(file, null).use { old ->
            val entities = schema.getJSONArray("entities")
            for (i in 0 until entities.length()) {
                val entity = entities.getJSONObject(i)
                val table = entity.getString("tableName")
                fun run(sql: String) = old.execSQL(sql.replace("\${TABLE_NAME}", table))
                run(entity.getString("createSql"))
                val indices = entity.optJSONArray("indices") ?: continue
                for (j in 0 until indices.length()) run(indices.getJSONObject(j).getString("createSql"))
            }
            val setup = schema.getJSONArray("setupQueries")
            for (i in 0 until setup.length()) old.execSQL(setup.getString(i))
            old.execSQL("INSERT INTO classes(id, name) VALUES (1, '10-A')")
            old.execSQL("INSERT INTO students(id, classId, number, fullName) VALUES (1, 1, 214, 'Ayşe')")
            old.execSQL("INSERT INTO exams(id, classId, name, dateEpochDay) VALUES (1, 1, 'a', 0), (2, 1, 'b', 0)")
            old.version = 1
        }

        db.close()
        db = Room.databaseBuilder(context, AppDatabase::class.java, name)
            .addMigrations(AppDatabase.MIGRATION_1_2)
            .build()

        // Açılışta Room, yükseltilmiş şemanın kodla birebir uyuştuğunu da denetler.
        assertEquals(listOf(214 to "Ayşe"), db.schoolDao().students(1).map { it.number to it.fullName })
        val keys = listOf(1L, 2L).map { db.examDao().exam(it)!!.formKey }
        assertEquals(2, keys.toSet().size)
    }
}
