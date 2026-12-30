package com.optikpuan.okuyucu.data

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.Query
import androidx.room.Update
import kotlinx.coroutines.flow.Flow

data class ClassSummary(val id: Long, val name: String, val studentCount: Int)

/** 1. aşamada yalnızca sınıf ve öğrenci sorguları gerekiyor. */
@Dao
interface SchoolDao {
    @Query(
        """
        SELECT c.id, c.name, COUNT(s.id) AS studentCount
        FROM classes c LEFT JOIN students s ON s.classId = c.id
        GROUP BY c.id ORDER BY c.name
        """,
    )
    fun observeClasses(): Flow<List<ClassSummary>>

    @Query("SELECT * FROM classes")
    suspend fun allClasses(): List<SchoolClass>

    @Query("SELECT * FROM classes WHERE id = :id")
    fun observeClass(id: Long): Flow<SchoolClass?>

    @Insert
    suspend fun insertClass(schoolClass: SchoolClass): Long

    @Update
    suspend fun updateClass(schoolClass: SchoolClass)

    @Query("DELETE FROM classes WHERE id = :id")
    suspend fun deleteClass(id: Long)

    @Query("SELECT * FROM students WHERE classId = :classId ORDER BY number")
    fun observeStudents(classId: Long): Flow<List<Student>>

    @Query("SELECT * FROM students WHERE classId = :classId ORDER BY number")
    suspend fun students(classId: Long): List<Student>

    @Insert
    suspend fun insertStudent(student: Student): Long

    @Insert
    suspend fun insertStudents(students: List<Student>)

    @Update
    suspend fun updateStudent(student: Student)

    @Update
    suspend fun updateStudents(students: List<Student>)

    @Delete
    suspend fun deleteStudent(student: Student)
}
