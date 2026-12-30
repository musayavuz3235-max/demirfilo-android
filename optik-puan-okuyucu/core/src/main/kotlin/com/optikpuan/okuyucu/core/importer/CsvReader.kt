package com.optikpuan.okuyucu.core.importer

import java.nio.ByteBuffer
import java.nio.charset.CharacterCodingException
import java.nio.charset.Charset
import java.nio.charset.CodingErrorAction

internal object CsvReader {

    fun read(bytes: ByteArray): List<List<String>> {
        val text = decode(bytes)
        if (text.any { it == '\u0000' }) throw TableReadException(TableError.UNSUPPORTED)
        return parse(text, detectDelimiter(text))
    }

    /** Türkçe Excel CSV'leri çoğunlukla Windows-1254 olur; UTF-8 değilse ona düşülür. */
    fun decode(bytes: ByteArray): String {
        fun startsWith(a: Int, b: Int) =
            bytes.size >= 2 && bytes[0] == a.toByte() && bytes[1] == b.toByte()

        if (startsWith(0xFF, 0xFE) || startsWith(0xFE, 0xFF)) return String(bytes, Charsets.UTF_16)

        return try {
            Charsets.UTF_8.newDecoder()
                .onMalformedInput(CodingErrorAction.REPORT)
                .onUnmappableCharacter(CodingErrorAction.REPORT)
                .decode(ByteBuffer.wrap(bytes))
                .toString()
                .removePrefix("\uFEFF")
        } catch (e: CharacterCodingException) {
            String(bytes, Charset.forName("windows-1254"))
        }
    }

    /** İlk satırlarda tırnak dışında en sık geçen ayırıcıyı seçer. */
    fun detectDelimiter(text: String): Char {
        val counts = linkedMapOf(';' to 0, '\t' to 0, ',' to 0)
        var inQuotes = false
        var lines = 0
        for (c in text) {
            if (c == '"') inQuotes = !inQuotes
            if (inQuotes) continue
            if (c == '\n' && ++lines == 20) break
            counts[c]?.let { counts[c] = it + 1 }
        }
        val best = counts.maxByOrNull { it.value }!!
        return if (best.value == 0) ';' else best.key
    }

    fun parse(text: String, delimiter: Char): List<List<String>> {
        val rows = mutableListOf<List<String>>()
        var row = mutableListOf<String>()
        val field = StringBuilder()
        var inQuotes = false
        var i = 0

        fun endField() {
            row.add(field.toString().trim())
            field.setLength(0)
        }

        fun endRow() {
            endField()
            rows.add(row)
            row = mutableListOf()
        }

        while (i < text.length) {
            val c = text[i]
            if (inQuotes) {
                if (c == '"' && text.getOrNull(i + 1) == '"') {
                    field.append('"')
                    i++
                } else if (c == '"') {
                    inQuotes = false
                } else {
                    field.append(c)
                }
            } else when (c) {
                '"' -> if (field.isBlank()) {
                    field.setLength(0)
                    inQuotes = true
                } else {
                    field.append(c)
                }

                delimiter -> endField()
                '\r' -> {
                    if (text.getOrNull(i + 1) == '\n') i++
                    endRow()
                }

                '\n' -> endRow()
                else -> field.append(c)
            }
            i++
        }
        if (field.isNotEmpty() || row.isNotEmpty()) endRow()
        return rows
    }
}
