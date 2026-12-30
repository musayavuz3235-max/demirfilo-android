package com.optikpuan.okuyucu.core.form

import com.google.zxing.BinaryBitmap
import com.google.zxing.client.j2se.BufferedImageLuminanceSource
import com.google.zxing.common.HybridBinarizer
import com.google.zxing.qrcode.QRCodeReader
import kotlin.math.hypot
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.BeforeClass
import org.junit.Test
import org.opencv.core.Mat
import org.opencv.objdetect.ArucoDetector
import org.opencv.objdetect.Objdetect

class FormTest {

    companion object {
        @BeforeClass
        @JvmStatic
        fun loadOpenCv() = nu.pattern.OpenCV.loadLocally()
    }

    /** En kalabalık hal: 20 soru, karışık puanlar, 6 haneli numara. */
    private val mixed = List(20) { listOf(1, 10, 19, 20, 39, 40, 199)[it % 7] }

    private fun exam(maxima: List<Int>) =
        FormExam(0x1A2B3C4D5E6F7080, "Matematik 1. Dönem 2. Yazılı", "12.01.2027", "10-A", maxima)

    @Test
    fun puanBicimi() {
        assertEquals("7", Points.format(14))
        assertEquals("7,5", Points.format(15))
        assertEquals(15, Points.parse("7,5"))
        assertEquals(15, Points.parse(" 7.5 "))
        assertEquals(20, Points.parse("10"))
        assertEquals(14, Points.parse("7,0"))
        assertEquals(199, Points.parse("99,5"))
        listOf("", "0", "7,3", "100", "-1", "a", "7,55", ",5").forEach { assertNull(it, Points.parse(it)) }
    }

    @Test
    fun yalnizMumkunOlanYuvarlaklarBasilir() {
        fun digits(maxHalf: Int, part: BubblePart) =
            FormGeometry.scoreBubbles(listOf(maxHalf), null).filter { it.part == part }.map { it.digit }

        assertEquals(emptyList<Int>(), digits(10, BubblePart.TENS)) // 5 puan
        assertEquals((0..5).toList(), digits(10, BubblePart.UNITS))
        assertEquals(emptyList<Int>(), digits(19, BubblePart.TENS)) // 9,5 puan
        assertEquals((0..9).toList(), digits(19, BubblePart.UNITS))
        assertEquals(listOf(0, 1), digits(20, BubblePart.TENS)) // 10 puan
        assertEquals((0..9).toList(), digits(20, BubblePart.UNITS))
        assertEquals(listOf(0, 1, 2), digits(40, BubblePart.TENS)) // 20 puan
        assertEquals((0..9).toList(), digits(199, BubblePart.TENS)) // 99,5 puan
        assertEquals(listOf(5), digits(1, BubblePart.HALF))
    }

    @Test
    fun yuvarlaklarCakismazVeSayfadaKalir() {
        for (digits in listOf(null, 4, 5, 6)) {
            val score = FormGeometry.scoreBubbles(List(20) { 199 }, digits).map { it.x to it.y }
            val number = digits?.let { n -> FormGeometry.numberBubbles(n).map { it.x to it.y } }.orEmpty()
            val all = score + number
            val gap = 2 * FormGeometry.BUBBLE_RADIUS
            for (i in all.indices) for (j in i + 1 until all.size) {
                assertTrue(hypot(all[i].first - all[j].first, all[i].second - all[j].second) >= gap)
            }
            // Alt köşe işaretlerine ve alt yazıya taşmamalı.
            assertTrue(all.maxOf { it.second } + FormGeometry.BUBBLE_RADIUS < 275.0)
            assertTrue(all.minOf { it.first } > 8.0 && all.maxOf { it.first } < 202.0)
            if (digits != null) {
                val gridHeader = FormGeometry.gridTop(digits) - 7.0
                assertTrue(number.maxOf { it.second } + FormGeometry.BUBBLE_RADIUS < gridHeader)
            }
        }
    }

    @Test
    fun karekodIcerigiGeriOkunur() {
        val named = FormCode.Named(0x7FFFFFFFFFFFFFFF, -5, 123, 214)
        val blank = FormCode.Blank(42, FormCode.layoutHash(mixed), 4)
        assertEquals(named, FormCode.decode(named.encode()))
        assertEquals(blank, FormCode.decode(blank.encode()))
        listOf(
            "", "merhaba", "OPO2.1.1.B.4", "OPO1.1.1.B.3", "OPO1.1.1.S.0.5",
            "OPO1.1.1.S.5", "OPO1.ZZ.1.B.4", "https://ornek",
        ).forEach { assertNull(it, FormCode.decode(it)) }
        assertTrue(FormCode.layoutHash(listOf(10, 20)) != FormCode.layoutHash(listOf(20, 10)))
    }

    private fun checkMachineReadable(target: FormTarget, maxima: List<Int>, expected: FormCode) {
        val image = renderForm(FormPage.build(exam(maxima), target))

        val qr = QRCodeReader().decode(BinaryBitmap(HybridBinarizer(BufferedImageLuminanceSource(image))))
        assertEquals(expected, FormCode.decode(qr.text))

        val corners = mutableListOf<Mat>()
        val ids = Mat()
        ArucoDetector(Objdetect.getPredefinedDictionary(Objdetect.DICT_4X4_50))
            .detectMarkers(image.toMat(), corners, ids)
        val found = (0 until ids.rows()).associate { i ->
            val x = (0..3).map { corners[i].get(0, it)[0] }.average() / 8.0
            val y = (0..3).map { corners[i].get(0, it)[1] }.average() / 8.0
            ids.get(i, 0)[0].toInt() to (x to y)
        }
        assertEquals(setOf(0, 1, 2, 3), found.keys)
        for (marker in FormGeometry.markers) {
            val (x, y) = found.getValue(marker.id)
            assertEquals(marker.centerX, x, 0.3)
            assertEquals(marker.centerY, y, 0.3)
        }
    }

    @Test
    fun ogrenciFormuMakineyleOkunur() {
        val key = exam(mixed).key
        checkMachineReadable(
            FormTarget.Student(57, 214, "Ayşe Şimşek"),
            mixed,
            FormCode.Named(key, FormCode.layoutHash(mixed), 57, 214),
        )
    }

    @Test
    fun bosFormMakineyleOkunur() {
        val key = exam(mixed).key
        checkMachineReadable(
            FormTarget.Blank(6),
            mixed,
            FormCode.Blank(key, FormCode.layoutHash(mixed), 6),
        )
    }

    /** Gözle kontrol için core/build/forms altına örnek sayfalar yazar. */
    @Test
    fun ornekSayfalar() {
        val dir = java.io.File("build/forms").apply { mkdirs() }
        val typical = listOf(10, 10, 20, 20, 20, 20, 20, 15, 30, 30)
        val pages = mapOf(
            "ogrenci" to FormPage.build(exam(typical), FormTarget.Student(1, 214, "Örnek Öğrenci İşıl Çağlar")),
            "bos" to FormPage.build(exam(List(20) { 10 }), FormTarget.Blank(4)),
            "bos_en_kalabalik" to FormPage.build(exam(mixed), FormTarget.Blank(6)),
        )
        pages.forEach { (name, ops) -> javax.imageio.ImageIO.write(renderForm(ops, 4.0), "png", dir.resolve("$name.png")) }
    }

    @Test
    fun numaraHaneSayisi() {
        assertEquals(4, FormPage.numberDigitsFor(7))
        assertEquals(4, FormPage.numberDigitsFor(9999))
        assertEquals(5, FormPage.numberDigitsFor(10000))
        assertEquals(6, FormPage.numberDigitsFor(999999))
    }
}
