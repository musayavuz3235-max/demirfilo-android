package com.optikpuan.okuyucu.core.importer

import java.io.ByteArrayOutputStream
import java.nio.charset.Charset
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertThrows
import org.junit.Test

class ImportTest {

    private fun resource(name: String) =
        javaClass.classLoader!!.getResourceAsStream(name)!!.use { it.readBytes() }

    private fun parse(bytes: ByteArray): ParseResult {
        val rows = TableReader.read(bytes).first().rows
        return StudentImport.parse(rows, StudentImport.detect(rows))
    }

    private fun names(result: ParseResult) = result.students.map { it.number to it.fullName }

    private val expected = listOf(
        214 to "AYŞE ŞİMŞEK",
        37 to "İLKER ÇAĞLAR",
        1052 to "IŞIL NUR ÖZTÜRK",
    )

    @Test
    fun eokulBenzeriXlsx() {
        val sheets = TableReader.read(resource("sinif_listesi.xlsx"))
        assertEquals(listOf("10-A"), sheets.map { it.name }) // boş sayfa atlanır
        val rows = sheets.first().rows
        val mapping = StudentImport.detect(rows)
        assertEquals(ColumnMapping(3, 1, 2, 4), mapping)
        val result = StudentImport.parse(rows, mapping)
        assertEquals(expected, names(result))
        // Alt bilgi satırı sessizce kaybolmaz, atlananlarda görünür.
        assertEquals(listOf(SkipReason.NO_NUMBER), result.skipped.map { it.reason })
    }

    @Test
    fun eskiXls() {
        val result = parse(resource("sinif_listesi.xls"))
        assertEquals(expected, names(result))
    }

    @Test
    fun noktaliVirgulluWindows1254Csv() {
        val csv = "Okul No;Adı;Soyadı\r\n214;Ayşe;Şimşek\r\n37;İlker;Çağlar\r\n"
        val result = parse(csv.toByteArray(Charset.forName("windows-1254")))
        assertEquals(listOf(214 to "Ayşe Şimşek", 37 to "İlker Çağlar"), names(result))
    }

    @Test
    fun virgulluUtf8CsvTirnakli() {
        val csv = "\uFEFFNumara,Ad Soyad\n5,\"Yılmaz, Ali \"\"Can\"\"\"\n6,  Veli   Kaya  \n"
        val result = parse(csv.toByteArray())
        assertEquals(listOf(5 to "Yılmaz, Ali \"Can\"", 6 to "Veli Kaya"), names(result))
    }

    @Test
    fun basliksizListe() {
        val csv = "1;214;Ayşe;Şimşek;K\n2;37;İlker;Çağlar;E\n3;52;Can;Öz;E\n"
        val rows = TableReader.read(csv.toByteArray()).first().rows
        val mapping = StudentImport.detect(rows)
        assertEquals(ColumnMapping(-1, 1, 2, 3), mapping)
        assertEquals(3, StudentImport.parse(rows, mapping).students.size)
    }

    @Test
    fun siraNumarasiOkulNumarasiSanilmaz() {
        val csv = "Sıra No;No;Ad Soyad\n1;805;Ayşe Şimşek\n2;17;Can Öz\n"
        val result = parse(csv.toByteArray())
        assertEquals(listOf(805 to "Ayşe Şimşek", 17 to "Can Öz"), names(result))
    }

    @Test
    fun hataliSatirlarNedeniyleBirlikteBildirilir() {
        val csv = "No;Ad Soyad\n10;Ali Kaya\n10;Veli Kaya\n;Adı Var\n11;\nabc;Zeynep Ak\n0;Sıfır Numara\n"
        val result = parse(csv.toByteArray())
        assertEquals(listOf(10 to "Ali Kaya"), names(result))
        assertEquals(
            listOf(
                SkipReason.DUPLICATE_NUMBER,
                SkipReason.NO_NUMBER,
                SkipReason.NO_NAME,
                SkipReason.NO_NUMBER,
                SkipReason.NO_NUMBER,
            ),
            result.skipped.map { it.reason },
        )
    }

    @Test
    fun aktarmaPlani() {
        val incoming = listOf(
            ParsedStudent(1, 10, "Ali Kaya"),
            ParsedStudent(2, 11, "Veli Ak"),
            ParsedStudent(3, 12, "Yeni Öğrenci"),
        )
        val plan = StudentImport.plan(mapOf(10 to "Ali Kaya", 11 to "Veli Kara"), incoming)
        assertEquals(1, plan.unchanged)
        assertEquals(listOf(Rename(11, "Veli Kara", "Veli Ak")), plan.renamed)
        assertEquals(listOf(12), plan.added.map { it.number })
    }

    @Test
    fun satirIciMetinVeOnEkliXlsx() {
        fun xml(body: String) = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>$body".toByteArray()
        val out = ByteArrayOutputStream()
        ZipOutputStream(out).use { zip ->
            fun entry(name: String, data: ByteArray) {
                zip.putNextEntry(ZipEntry(name)); zip.write(data); zip.closeEntry()
            }
            entry(
                "xl/workbook.xml",
                xml("<x:workbook xmlns:x=\"a\" xmlns:r=\"b\"><x:sheets><x:sheet name=\"S\" sheetId=\"1\" r:id=\"rId1\"/></x:sheets></x:workbook>"),
            )
            entry(
                "xl/_rels/workbook.xml.rels",
                xml("<Relationships><Relationship Id=\"rId1\" Target=\"/xl/worksheets/sheet1.xml\"/></Relationships>"),
            )
            entry(
                "xl/worksheets/sheet1.xml",
                xml(
                    "<x:worksheet xmlns:x=\"a\"><x:sheetData><x:row r=\"2\">" +
                        "<x:c r=\"B2\" t=\"inlineStr\"><x:is><x:t>Ayşe</x:t></x:is></x:c>" +
                        "<x:c r=\"C2\"><x:v>2.14E2</x:v></x:c>" +
                        "</x:row></x:sheetData></x:worksheet>",
                ),
            )
        }
        val rows = TableReader.read(out.toByteArray()).single().rows
        assertEquals(listOf(emptyList<String>(), listOf("", "Ayşe", "214")), rows)
    }

    @Test
    fun okunamayanDosyalar() {
        fun reason(bytes: ByteArray) =
            assertThrows(TableReadException::class.java) { TableReader.read(bytes) }.reason
        assertEquals(TableError.EMPTY, reason(ByteArray(0)))
        assertEquals(TableError.EMPTY, reason(";;;\n;;;\n".toByteArray()))
        assertEquals(TableError.UNSUPPORTED, reason("%PDF-1.7 ...".toByteArray()))
        assertEquals(TableError.UNSUPPORTED, reason("<html><table></table></html>".toByteArray()))
        assertEquals(TableError.CORRUPT, reason(byteArrayOf(0xD0.toByte(), 0xCF.toByte(), 0x11, 0xE0.toByte(), 1, 2)))
    }

    @Test
    fun sayiAyrıstirma() {
        assertEquals(214, StudentImport.parseNumber(" 214 "))
        assertNull(StudentImport.parseNumber("214a"))
        assertNull(StudentImport.parseNumber("-3"))
        assertNull(StudentImport.parseNumber("1234567"))
    }
}
