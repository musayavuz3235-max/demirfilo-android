package com.optikpuan.okuyucu.core.importer

/** Dosyadaki bir sayfa: satır satır hücre metinleri. */
data class Sheet(val name: String, val rows: List<List<String>>)

enum class TableError { EMPTY, UNSUPPORTED, CORRUPT, TOO_LARGE }

class TableReadException(val reason: TableError, cause: Throwable? = null) :
    Exception(reason.name, cause)

/**
 * Excel (.xlsx, .xls) ve CSV dosyalarını okur. Biçim dosya adına değil
 * içeriğe bakılarak anlaşılır; telefon dosya adlarını her zaman vermez.
 */
object TableReader {
    const val MAX_FILE_BYTES = 10 * 1024 * 1024

    fun read(bytes: ByteArray): List<Sheet> {
        if (bytes.isEmpty()) throw TableReadException(TableError.EMPTY)
        if (bytes.size > MAX_FILE_BYTES) throw TableReadException(TableError.TOO_LARGE)

        val sheets = try {
            when {
                bytes.startsWith(0x50, 0x4B) -> XlsxReader.read(bytes)
                bytes.startsWith(0xD0, 0xCF, 0x11, 0xE0) -> XlsReader.read(bytes)
                looksLikeMarkup(bytes) || bytes.startsWith(0x25, 0x50, 0x44, 0x46) ->
                    throw TableReadException(TableError.UNSUPPORTED)
                else -> listOf(Sheet("CSV", CsvReader.read(bytes)))
            }
        } catch (e: TableReadException) {
            throw e
        } catch (e: Exception) {
            throw TableReadException(TableError.CORRUPT, e)
        }

        val filled = sheets.filter { sheet -> sheet.rows.any { row -> row.any { it.isNotBlank() } } }
        if (filled.isEmpty()) throw TableReadException(TableError.EMPTY)
        return filled
    }

    private fun ByteArray.startsWith(vararg magic: Int): Boolean =
        size >= magic.size && magic.indices.all { this[it] == magic[it].toByte() }

    /** HTML/XML olarak kaydedilmiş sahte ".xls" dosyalarını CSV sanmamak için. */
    private fun looksLikeMarkup(bytes: ByteArray): Boolean {
        val head = String(bytes, 0, minOf(bytes.size, 512), Charsets.ISO_8859_1)
            .removePrefix("\u00EF\u00BB\u00BF")
            .trimStart()
        return head.startsWith("<")
    }
}
