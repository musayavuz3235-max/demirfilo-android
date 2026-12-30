package com.optikpuan.okuyucu.data

import androidx.room.withTransaction
import com.optikpuan.okuyucu.core.importer.ImportPlan
import com.optikpuan.okuyucu.core.importer.ParsedStudent
import com.optikpuan.okuyucu.core.importer.StudentImport
import java.util.Locale

sealed interface SaveResult {
    data object Saved : SaveResult

    /** Aynı ad/numara zaten var; [existingName] çakışan kaydın adı. */
    data class Duplicate(val existingName: String) : SaveResult
}

class SchoolRepository(private val db: AppDatabase) {
    private val dao = db.schoolDao()
    private val turkish = Locale.forLanguageTag("tr-TR")

    fun observeClasses() = dao.observeClasses()
    fun observeClass(id: Long) = dao.observeClass(id)
    fun observeStudents(classId: Long) = dao.observeStudents(classId)

    /** [id] 0 ise yeni sınıf ekler, değilse adını değiştirir. */
    suspend fun saveClass(id: Long, name: String): SaveResult = db.withTransaction {
        val clean = StudentImport.cleanName(name)
        val clash = dao.allClasses().firstOrNull {
            it.id != id && it.name.lowercase(turkish) == clean.lowercase(turkish)
        }
        if (clash != null) return@withTransaction SaveResult.Duplicate(clash.name)
        if (id == 0L) {
            dao.insertClass(SchoolClass(name = clean))
        } else {
            dao.updateClass(SchoolClass(id, clean))
        }
        SaveResult.Saved
    }

    suspend fun deleteClass(id: Long) = dao.deleteClass(id)

    suspend fun saveStudent(student: Student): SaveResult = db.withTransaction {
        val clean = student.copy(fullName = StudentImport.cleanName(student.fullName))
        val clash = dao.students(clean.classId)
            .firstOrNull { it.id != clean.id && it.number == clean.number }
        if (clash != null) return@withTransaction SaveResult.Duplicate(clash.fullName)
        if (clean.id == 0L) dao.insertStudent(clean) else dao.updateStudent(clean)
        SaveResult.Saved
    }

    suspend fun deleteStudent(student: Student) = dao.deleteStudent(student)

    suspend fun planImport(classId: Long, incoming: List<ParsedStudent>): ImportPlan =
        StudentImport.plan(dao.students(classId).associate { it.number to it.fullName }, incoming)

    /**
     * Listeyi sınıfa işler: yeni numaralar eklenir, adı değişenler güncellenir.
     * Dosyada olmayan öğrenciler silinmez.
     */
    suspend fun import(classId: Long, incoming: List<ParsedStudent>): ImportPlan =
        db.withTransaction {
            val current = dao.students(classId).associateBy { it.number }
            val plan = StudentImport.plan(current.mapValues { it.value.fullName }, incoming)
            dao.insertStudents(
                plan.added.map { Student(classId = classId, number = it.number, fullName = it.fullName) },
            )
            dao.updateStudents(
                plan.renamed.map { current.getValue(it.number).copy(fullName = it.newName) },
            )
            plan
        }
}
