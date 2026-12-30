package com.optikpuan.okuyucu.data

import androidx.room.withTransaction
import com.optikpuan.okuyucu.core.importer.StudentImport
import java.security.SecureRandom

/** Kaydedilecek sınav; [id] 0 ise yeni. Soru puanları yarım puan sayısıdır. */
data class ExamDraft(
    val id: Long,
    val classId: Long,
    val name: String,
    val dateEpochDay: Long,
    val maxHalfPoints: List<Int>,
)

sealed interface ExamSaveResult {
    data class Saved(val id: Long) : ExamSaveResult

    /** Okutulmuş kâğıdı olan sınavın sınıfı değiştirilemez. */
    data object ClassLocked : ExamSaveResult
}

class ExamRepository(private val db: AppDatabase) {
    private val dao = db.examDao()
    private val random = SecureRandom()

    fun observeExams() = dao.observeExams()
    fun observeExam(id: Long) = dao.observeExam(id)
    fun observeQuestions(examId: Long) = dao.observeQuestions(examId)

    suspend fun exam(id: Long) = dao.exam(id)
    suspend fun questions(examId: Long) = dao.questions(examId)
    suspend fun deleteExam(id: Long) = dao.deleteExam(id)

    suspend fun save(draft: ExamDraft): ExamSaveResult = db.withTransaction {
        val name = StudentImport.cleanName(draft.name)
        val old = if (draft.id == 0L) null else dao.exam(draft.id)
        if (old != null && old.classId != draft.classId && dao.paperCount(old.id) > 0) {
            return@withTransaction ExamSaveResult.ClassLocked
        }
        val id = if (old == null) {
            dao.insertExam(
                Exam(
                    classId = draft.classId,
                    name = name,
                    dateEpochDay = draft.dateEpochDay,
                    formKey = random.nextLong() and Long.MAX_VALUE,
                ),
            )
        } else {
            dao.updateExam(old.copy(classId = draft.classId, name = name, dateEpochDay = draft.dateEpochDay))
            old.id
        }

        // Sorular sıraya göre güncellenir: kimlikleri, dolayısıyla notları ve kazanımları korunur.
        val existing = dao.questions(id).associateBy { it.position }
        val wanted = draft.maxHalfPoints.mapIndexed { index, max ->
            existing[index + 1]?.copy(maxHalfPoints = max)
                ?: Question(examId = id, position = index + 1, maxHalfPoints = max)
        }
        dao.updateQuestions(wanted.filter { it.id != 0L })
        dao.insertQuestions(wanted.filter { it.id == 0L })
        dao.deleteQuestionsAfter(id, draft.maxHalfPoints.size)
        ExamSaveResult.Saved(id)
    }
}
