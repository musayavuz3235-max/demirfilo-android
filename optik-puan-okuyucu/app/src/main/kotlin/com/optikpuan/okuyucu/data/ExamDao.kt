package com.optikpuan.okuyucu.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import androidx.room.Update
import kotlinx.coroutines.flow.Flow

data class ExamSummary(
    val id: Long,
    val name: String,
    val dateEpochDay: Long,
    val className: String,
    val questionCount: Int,
    val totalHalfPoints: Int,
)

@Dao
interface ExamDao {
    @Query(
        """
        SELECT e.id, e.name, e.dateEpochDay, c.name AS className,
               COUNT(q.id) AS questionCount, COALESCE(SUM(q.maxHalfPoints), 0) AS totalHalfPoints
        FROM exams e
        JOIN classes c ON c.id = e.classId
        LEFT JOIN questions q ON q.examId = e.id
        GROUP BY e.id ORDER BY e.dateEpochDay DESC, c.name, e.name
        """,
    )
    fun observeExams(): Flow<List<ExamSummary>>

    @Query("SELECT * FROM exams WHERE id = :id")
    fun observeExam(id: Long): Flow<Exam?>

    @Query("SELECT * FROM exams WHERE id = :id")
    suspend fun exam(id: Long): Exam?

    @Query("SELECT * FROM questions WHERE examId = :examId ORDER BY position")
    fun observeQuestions(examId: Long): Flow<List<Question>>

    @Query("SELECT * FROM questions WHERE examId = :examId ORDER BY position")
    suspend fun questions(examId: Long): List<Question>

    @Insert
    suspend fun insertExam(exam: Exam): Long

    @Update
    suspend fun updateExam(exam: Exam)

    @Insert
    suspend fun insertQuestions(questions: List<Question>)

    @Update
    suspend fun updateQuestions(questions: List<Question>)

    @Query("DELETE FROM questions WHERE examId = :examId AND position > :count")
    suspend fun deleteQuestionsAfter(examId: Long, count: Int)

    @Query("DELETE FROM exams WHERE id = :id")
    suspend fun deleteExam(id: Long)

    @Query("SELECT COUNT(*) FROM papers WHERE examId = :examId")
    suspend fun paperCount(examId: Long): Int
}
