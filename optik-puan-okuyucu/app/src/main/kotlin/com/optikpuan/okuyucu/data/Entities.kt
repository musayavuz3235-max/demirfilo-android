package com.optikpuan.okuyucu.data

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

/*
 * Puanlar her yerde "yarım puan" sayısı olarak tam sayı tutulur:
 * 12,5 puan -> 25. Böylece toplama ve karşılaştırmada ondalık hatası olmaz.
 */

@Entity(tableName = "classes", indices = [Index(value = ["name"], unique = true)])
data class SchoolClass(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val name: String,
)

@Entity(
    tableName = "students",
    foreignKeys = [
        ForeignKey(
            entity = SchoolClass::class,
            parentColumns = ["id"],
            childColumns = ["classId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["classId", "number"], unique = true)],
)
data class Student(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val classId: Long,
    val number: Int,
    val fullName: String,
)

@Entity(
    tableName = "exams",
    foreignKeys = [
        ForeignKey(
            entity = SchoolClass::class,
            parentColumns = ["id"],
            childColumns = ["classId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index("classId"), Index(value = ["formKey"], unique = true)],
)
data class Exam(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val classId: Long,
    val name: String,
    /** 1970-01-01'den bu yana gün sayısı. */
    val dateEpochDay: Long,
    /** Basılı formların karekodunda sınavı tanıtan rastgele sayı; hiç değişmez. */
    @ColumnInfo(defaultValue = "0") val formKey: Long,
)

@Entity(
    tableName = "questions",
    foreignKeys = [
        ForeignKey(
            entity = Exam::class,
            parentColumns = ["id"],
            childColumns = ["examId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["examId", "position"], unique = true)],
)
data class Question(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val examId: Long,
    /** Sınavdaki sıra, 1'den başlar. */
    val position: Int,
    val maxHalfPoints: Int,
)

/** Kazanım. Arayüzü sonraki sürümlerde eklenecek. */
@Entity(tableName = "outcomes", indices = [Index(value = ["code"], unique = true)])
data class Outcome(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val code: String,
    val description: String,
)

/** Bir soru birden çok kazanımı ölçebilir. */
@Entity(
    tableName = "question_outcomes",
    primaryKeys = ["questionId", "outcomeId"],
    foreignKeys = [
        ForeignKey(
            entity = Question::class,
            parentColumns = ["id"],
            childColumns = ["questionId"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = Outcome::class,
            parentColumns = ["id"],
            childColumns = ["outcomeId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index("outcomeId")],
)
data class QuestionOutcome(
    val questionId: Long,
    val outcomeId: Long,
)

enum class PaperStatus { NEEDS_REVIEW, COMPLETE }

/** Bir öğrencinin bir sınavdaki okutulmuş (veya elle girilmiş) kâğıdı. */
@Entity(
    tableName = "papers",
    foreignKeys = [
        ForeignKey(
            entity = Exam::class,
            parentColumns = ["id"],
            childColumns = ["examId"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = Student::class,
            parentColumns = ["id"],
            childColumns = ["studentId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index(value = ["examId", "studentId"], unique = true), Index("studentId")],
)
data class Paper(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val examId: Long,
    val studentId: Long,
    val status: PaperStatus,
    val readAtMillis: Long,
    /** Kontrol ekranında gösterilecek kâğıt görüntüsünün dosya adı. */
    val imageFile: String? = null,
)

enum class ScoreSource { SCAN, MANUAL }

@Entity(
    tableName = "scores",
    primaryKeys = ["paperId", "questionId"],
    foreignKeys = [
        ForeignKey(
            entity = Paper::class,
            parentColumns = ["id"],
            childColumns = ["paperId"],
            onDelete = ForeignKey.CASCADE,
        ),
        ForeignKey(
            entity = Question::class,
            parentColumns = ["id"],
            childColumns = ["questionId"],
            onDelete = ForeignKey.CASCADE,
        ),
    ],
    indices = [Index("questionId")],
)
data class Score(
    val paperId: Long,
    val questionId: Long,
    /** null: henüz karar verilmedi. Boş değer asla 0 sayılmaz. */
    val halfPoints: Int?,
    val source: ScoreSource,
)
