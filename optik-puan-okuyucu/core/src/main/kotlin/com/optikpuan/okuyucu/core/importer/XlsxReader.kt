package com.optikpuan.okuyucu.core.importer

import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.util.zip.ZipInputStream
import javax.xml.parsers.SAXParserFactory
import org.xml.sax.Attributes
import org.xml.sax.InputSource
import org.xml.sax.helpers.DefaultHandler

/** .xlsx okuyucu (yalnızca hücre değerleri). Ağır bir kütüphane gerektirmez. */
internal object XlsxReader {
    private const val MAX_ENTRY_BYTES = 30 * 1024 * 1024
    private const val MAX_ROWS = 5000
    private const val MAX_COLUMNS = 200

    fun read(bytes: ByteArray): List<Sheet> {
        val parts = unzip(bytes)
        val workbook = parts["xl/workbook.xml"] ?: throw TableReadException(TableError.UNSUPPORTED)
        val targets = readRelationships(parts["xl/_rels/workbook.xml.rels"])
        val shared = parts["xl/sharedStrings.xml"]?.let { readSharedStrings(it) } ?: emptyList()

        return readSheetList(workbook).mapNotNull { (name, relationId) ->
            val target = targets[relationId] ?: return@mapNotNull null
            val path = if (target.startsWith("/")) target.drop(1) else "xl/$target"
            parts[path]?.let { Sheet(name, readSheet(it, shared)) }
        }
    }

    private fun unzip(bytes: ByteArray): Map<String, ByteArray> {
        val parts = HashMap<String, ByteArray>()
        var total = 0L
        ZipInputStream(ByteArrayInputStream(bytes)).use { zip ->
            while (true) {
                val entry = zip.nextEntry ?: break
                if (!entry.name.startsWith("xl/") || entry.name.startsWith("xl/media/")) continue
                val out = ByteArrayOutputStream()
                val buffer = ByteArray(16 * 1024)
                while (true) {
                    val n = zip.read(buffer)
                    if (n < 0) break
                    total += n
                    if (total > MAX_ENTRY_BYTES) throw TableReadException(TableError.TOO_LARGE)
                    out.write(buffer, 0, n)
                }
                parts[entry.name] = out.toByteArray()
            }
        }
        return parts
    }

    private fun parse(xml: ByteArray, handler: DefaultHandler) {
        val factory = SAXParserFactory.newInstance()
        factory.isNamespaceAware = false
        val parser = factory.newSAXParser()
        parser.parse(InputSource(ByteArrayInputStream(xml)), handler)
    }

    /** "x:row" gibi ön ekli adları da tanımak için. */
    private fun local(qName: String) = qName.substringAfterLast(':')

    private fun readSheetList(xml: ByteArray): List<Pair<String, String>> {
        val sheets = mutableListOf<Pair<String, String>>()
        parse(xml, object : DefaultHandler() {
            override fun startElement(uri: String?, localName: String?, qName: String, a: Attributes) {
                if (local(qName) != "sheet") return
                val relationId = (0 until a.length)
                    .firstOrNull { a.getQName(it).endsWith(":id") }
                    ?.let { a.getValue(it) } ?: return
                sheets.add((a.getValue("name") ?: "Sayfa ${sheets.size + 1}") to relationId)
            }
        })
        return sheets
    }

    private fun readRelationships(xml: ByteArray?): Map<String, String> {
        if (xml == null) return emptyMap()
        val map = HashMap<String, String>()
        parse(xml, object : DefaultHandler() {
            override fun startElement(uri: String?, localName: String?, qName: String, a: Attributes) {
                if (local(qName) == "Relationship") {
                    map[a.getValue("Id")] = a.getValue("Target")
                }
            }
        })
        return map
    }

    private fun readSharedStrings(xml: ByteArray): List<String> {
        val strings = mutableListOf<String>()
        parse(xml, object : DefaultHandler() {
            val current = StringBuilder()
            var inText = false
            var inPhonetic = false

            override fun startElement(uri: String?, localName: String?, qName: String, a: Attributes) {
                when (local(qName)) {
                    "si" -> current.setLength(0)
                    "rPh" -> inPhonetic = true
                    "t" -> inText = !inPhonetic
                }
            }

            override fun characters(ch: CharArray, start: Int, length: Int) {
                if (inText) current.appendRange(ch, start, start + length)
            }

            override fun endElement(uri: String?, localName: String?, qName: String) {
                when (local(qName)) {
                    "t" -> inText = false
                    "rPh" -> inPhonetic = false
                    "si" -> strings.add(current.toString())
                }
            }
        })
        return strings
    }

    private fun readSheet(xml: ByteArray, shared: List<String>): List<List<String>> {
        val rows = mutableListOf<MutableList<String>>()
        parse(xml, object : DefaultHandler() {
            var row = -1
            var column = -1
            var type = ""
            val value = StringBuilder()
            var capture = false

            override fun startElement(uri: String?, localName: String?, qName: String, a: Attributes) {
                when (local(qName)) {
                    "row" -> {
                        row = a.getValue("r")?.toIntOrNull()?.minus(1) ?: (row + 1)
                        column = -1
                    }

                    "c" -> {
                        column = a.getValue("r")?.let { columnIndex(it) } ?: (column + 1)
                        type = a.getValue("t") ?: "n"
                        value.setLength(0)
                    }

                    "v", "t" -> capture = true
                }
            }

            override fun characters(ch: CharArray, start: Int, length: Int) {
                if (capture) value.appendRange(ch, start, start + length)
            }

            override fun endElement(uri: String?, localName: String?, qName: String) {
                when (local(qName)) {
                    "v", "t" -> capture = false
                    "c" -> store()
                }
            }

            fun store() {
                if (value.isEmpty()) return
                if (row !in 0 until MAX_ROWS || column !in 0 until MAX_COLUMNS) return
                val raw = value.toString()
                val text = when (type) {
                    "s" -> raw.trim().toIntOrNull()?.let { shared.getOrNull(it) } ?: ""
                    "n" -> plainNumber(raw)
                    else -> raw
                }
                while (rows.size <= row) rows.add(mutableListOf())
                val cells = rows[row]
                while (cells.size <= column) cells.add("")
                cells[column] = text.trim()
            }
        })
        return rows
    }

    /** "BC12" -> 54 (0 tabanlı sütun). */
    fun columnIndex(reference: String): Int {
        var index = 0
        for (c in reference) {
            if (c !in 'A'..'Z') break
            index = index * 26 + (c - 'A' + 1)
        }
        return index - 1
    }

    /** "214.0" veya "2.14E2" -> "214". */
    private fun plainNumber(raw: String): String =
        raw.trim().toBigDecimalOrNull()?.stripTrailingZeros()?.toPlainString() ?: raw
}
