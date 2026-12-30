package com.optikpuan.okuyucu.core.importer

import java.util.Locale

/** Hangi sütunun ne olduğu. [headerRow] -1 ise başlık yok, veri ilk satırdan başlar. */
data class ColumnMapping(
    val headerRow: Int,
    val numberColumn: Int?,
    val nameColumn: Int?,
    val surnameColumn: Int?,
)

data class ParsedStudent(val row: Int, val number: Int, val fullName: String)

enum class SkipReason { NO_NUMBER, NO_NAME, DUPLICATE_NUMBER }

data class SkippedRow(val row: Int, val text: String, val reason: SkipReason)

data class ParseResult(val students: List<ParsedStudent>, val skipped: List<SkippedRow>)

data class Rename(val number: Int, val oldName: String, val newName: String)

/** İçe aktarmanın sınıfta neyi değiştireceği. */
data class ImportPlan(
    val added: List<ParsedStudent>,
    val renamed: List<Rename>,
    val unchanged: Int,
)

object StudentImport {
    const val MAX_NUMBER = 999_999
    private const val HEADER_SEARCH_ROWS = 30

    private val turkish = Locale.forLanguageTag("tr-TR")

    private val strongNumberHeaders = setOf(
        "ogrencino", "ogrencinumarasi", "okulno", "okulnumarasi", "ogrno", "ogrencinosu",
    )
    private val numberHeaders = setOf("numara", "numarasi", "no")
    private val fullNameHeaders = setOf(
        "adisoyadi", "adsoyad", "ogrenciadisoyadi", "ogrenciadsoyad", "isimsoyisim",
        "adivesoyadi", "advesoyad",
    )
    private val firstNameHeaders = setOf("adi", "ad", "ogrenciadi", "isim")
    private val surnameHeaders = setOf("soyadi", "soyad", "soyisim", "ogrencisoyadi")

    /** "Öğrenci No." -> "ogrencino" */
    fun normalizeHeader(text: String): String = text.lowercase(turkish)
        .map {
            when (it) {
                'ı' -> 'i'
                'ş' -> 's'
                'ğ' -> 'g'
                'ü' -> 'u'
                'ö' -> 'o'
                'ç' -> 'c'
                else -> it
            }
        }
        .filter { it.isLetterOrDigit() }
        .joinToString("")

    fun parseNumber(text: String): Int? {
        val t = text.trim()
        if (t.isEmpty() || t.length > 9 || !t.all { it in '0'..'9' }) return null
        return t.toInt().takeIf { it in 1..MAX_NUMBER }
    }

    fun cleanName(text: String): String = text.trim().split(Regex("[\\s\\u00A0]+")).joinToString(" ")

    fun detect(rows: List<List<String>>): ColumnMapping {
        val header = findHeader(rows)
        if (header == null) return guessWithoutHeader(rows)

        val (headerRow, cells) = header
        val names = cells.map { normalizeHeader(it) }
        fun indexOfAny(set: Set<String>) = names.indexOfFirst { it in set }.takeIf { it >= 0 }

        val number = indexOfAny(strongNumberHeaders) ?: indexOfAny(numberHeaders)
        val full = indexOfAny(fullNameHeaders)
        val first = full ?: indexOfAny(firstNameHeaders)
        val surname = if (full == null) indexOfAny(surnameHeaders) else null

        val data = rows.drop(headerRow + 1)
        val guess = if (number == null || first == null) guessWithoutHeader(data) else null

        return ColumnMapping(
            headerRow = headerRow,
            numberColumn = number?.let { nearestFilled(data, it) { c -> parseNumber(c) != null } }
                ?: guess?.numberColumn,
            nameColumn = first?.let { nearestFilled(data, it, ::hasLetter) } ?: guess?.nameColumn,
            surnameColumn = surname?.let { nearestFilled(data, it, ::hasLetter) },
        )
    }

    fun parse(rows: List<List<String>>, mapping: ColumnMapping): ParseResult {
        val students = mutableListOf<ParsedStudent>()
        val skipped = mutableListOf<SkippedRow>()
        val seen = HashSet<Int>()

        for (index in (mapping.headerRow + 1) until rows.size) {
            val row = rows[index]
            if (row.all { it.isBlank() }) continue

            fun cell(column: Int?) = column?.let { row.getOrNull(it) }.orEmpty()
            val number = parseNumber(cell(mapping.numberColumn))
            val name = cleanName(
                listOf(cell(mapping.nameColumn), cell(mapping.surnameColumn))
                    .filter { it.isNotBlank() }
                    .joinToString(" "),
            )
            val reason = when {
                number == null -> SkipReason.NO_NUMBER
                !hasLetter(name) -> SkipReason.NO_NAME
                !seen.add(number) -> SkipReason.DUPLICATE_NUMBER
                else -> null
            }
            if (reason == null) {
                students.add(ParsedStudent(index, number!!, name))
            } else {
                val text = row.filter { it.isNotBlank() }.joinToString(" · ")
                skipped.add(SkippedRow(index, text, reason))
            }
        }
        return ParseResult(students, skipped)
    }

    /** [existing]: sınıfta şu an kayıtlı numara -> ad. */
    fun plan(existing: Map<Int, String>, incoming: List<ParsedStudent>): ImportPlan {
        val added = mutableListOf<ParsedStudent>()
        val renamed = mutableListOf<Rename>()
        var unchanged = 0
        for (student in incoming) {
            val old = existing[student.number]
            when {
                old == null -> added.add(student)
                old == student.fullName -> unchanged++
                else -> renamed.add(Rename(student.number, old, student.fullName))
            }
        }
        return ImportPlan(added, renamed, unchanged)
    }

    private fun hasLetter(text: String) = text.any { it.isLetter() }

    private fun findHeader(rows: List<List<String>>): Pair<Int, List<String>>? {
        var fallback: Pair<Int, List<String>>? = null
        for (index in 0 until minOf(rows.size, HEADER_SEARCH_ROWS)) {
            val names = rows[index].map { normalizeHeader(it) }
            val hasNumber = names.any { it in strongNumberHeaders || it in numberHeaders }
            val hasName = names.any { it in fullNameHeaders || it in firstNameHeaders }
            if (hasNumber && hasName) return index to rows[index]
            if ((hasNumber || hasName) && fallback == null && names.count { it.isNotEmpty() } > 1) {
                fallback = index to rows[index]
            }
        }
        return fallback
    }

    /**
     * Rapor tarzı dosyalarda birleştirilmiş hücreler yüzünden veri, başlığın
     * bir iki sütun yanında olabilir.
     */
    private fun nearestFilled(
        data: List<List<String>>,
        column: Int,
        accepts: (String) -> Boolean,
    ): Int {
        fun score(c: Int) = data.count { row -> row.getOrNull(c)?.let(accepts) == true }
        if (score(column) > 0) return column
        return listOf(1, -1, 2, -2)
            .map { column + it }
            .firstOrNull { it >= 0 && score(it) > 0 }
            ?: column
    }

    private fun guessWithoutHeader(rows: List<List<String>>): ColumnMapping {
        val width = rows.maxOfOrNull { it.size } ?: 0
        fun values(c: Int) = rows.mapNotNull { it.getOrNull(c)?.takeIf(String::isNotBlank) }

        val numberColumns = (0 until width).filter { c ->
            val v = values(c)
            v.isNotEmpty() && v.count { parseNumber(it) != null } * 2 > v.size
        }
        // 1,2,3... diye giden sütun büyük olasılıkla sıra numarasıdır.
        fun isSequence(c: Int): Boolean {
            val v = values(c).mapNotNull { parseNumber(it) }
            return v.isNotEmpty() && v == (1..v.size).toList()
        }
        val number = numberColumns.filterNot(::isSequence).maxByOrNull { values(it).size }
            ?: numberColumns.firstOrNull()

        val textColumns = (0 until width)
            .filter { c ->
                val v = values(c)
                v.isNotEmpty() && v.count(::hasLetter) * 2 > v.size
            }
        // Cinsiyet gibi az çeşitli sütunlar ad sayılmasın.
        val distinct = textColumns.associateWith { values(it).toSet().size }
        val most = distinct.values.maxOrNull() ?: 0
        val nameLike = textColumns.filter { distinct.getValue(it) * 2 >= most }

        val first = nameLike.firstOrNull()
        val surname = first?.let { f -> nameLike.firstOrNull { it == f + 1 } }
        return ColumnMapping(-1, number, first, surname)
    }
}
