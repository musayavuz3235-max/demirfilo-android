package com.optikpuan.okuyucu.core.scan

import com.optikpuan.okuyucu.core.form.BubblePart
import com.optikpuan.okuyucu.core.form.FormExam
import com.optikpuan.okuyucu.core.form.FormGeometry
import com.optikpuan.okuyucu.core.form.FormTarget
import java.io.File
import java.util.Random
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Assert.assertTrue
import org.junit.BeforeClass
import org.junit.Test
import org.opencv.core.Core
import org.opencv.core.CvType
import org.opencv.core.Mat
import org.opencv.core.MatOfInt
import org.opencv.core.Point
import org.opencv.core.Rect
import org.opencv.core.Scalar
import org.opencv.imgcodecs.Imgcodecs
import org.opencv.imgproc.Imgproc

class ReaderEdgeTest {
    private val max = List(10) { 20 }
    private val exam = FormExam(99, "1. Yazılı", "12.01.2027", "10-A", max)
    private val student = FormTarget.Student(7, 214, "Deneme Öğrenci")
    private val gentle = Conditions(rotation = 4.0, perspective = 0.03, noise = 1.5, blur = 0.6)

    /** Her soruya 7 yazılmış (onlar 0, birler 7) örnek kâğıt. */
    private fun sevens(random: Random = Random(1)): Sheet {
        val sheet = Sheet(exam, student, random)
        FormGeometry.scoreBubbles(max, null)
            .filter { (it.part == BubblePart.TENS && it.digit == 0) || (it.part == BubblePart.UNITS && it.digit == 7) }
            .forEach { sheet.mark(it.x, it.y, Style.BLUE_PEN) }
        return sheet
    }

    private fun readings(photo: Mat): List<QuestionReading> {
        val result = PageScanner.scan(photo)
        assertTrue("$result", result is ScanResult.Found)
        return (result as ScanResult.Found).page.use { FormReader.readScores(it, max) }
    }

    private fun problem(photo: Mat): PageProblem {
        val result = PageScanner.scan(photo)
        assertTrue("$result", result is ScanResult.Failed)
        return (result as ScanResult.Failed).problem
    }

    private val seven = QuestionReading.Value(14)

    @Test
    fun yanVeBasAsagiFotografOkunur() {
        val sheet = sevens()
        for (turn in listOf(0.0, 90.0, 180.0, 270.0, 45.0)) {
            val photo = photograph(sheet.page, gentle.copy(rotation = turn), Random(2))
            assertEquals("$turn derece", List(10) { seven }, readings(photo))
        }
    }

    @Test
    fun bosFormdaHerSatirSorulur() {
        val photo = photograph(Sheet(exam, student, Random(1)).page, gentle, Random(3))
        assertEquals(List(10) { QuestionReading.Ask(AskReason.BLANK) }, readings(photo))
    }

    @Test
    fun parmakKapatinca_tahminEtmez() {
        // Parmak, bir satırın dolu birler yuvarlağının ve komşularının üstünde.
        for (radius in listOf(3.5, 5.0, 8.0, 12.0)) {
            val sheet = sevens()
            val y = FormGeometry.rowY(3, null)
            Imgproc.circle(
                sheet.page, Point(FormGeometry.unitsX(7) * 10, y * 10), (radius * 10).toInt(),
                Scalar(80.0, 110.0, 160.0), -1, Imgproc.LINE_AA,
            )
            val result = readings(photograph(sheet.page, gentle, Random(4)))
            assertTrue("yarıçap $radius: ${result[3]}", result[3] is QuestionReading.Ask)
            result.forEach { assertTrue(it == seven || it is QuestionReading.Ask) }
        }
    }

    @Test
    fun sertGolgeKenari_yanlisOkutmaz() {
        val sheet = sevens()
        for (edge in 0..24) {
            val shaded = sheet.page.clone()
            val x = 300 + edge * 62
            val region = shaded.submat(Rect(x, 0, shaded.cols() - x, shaded.rows()))
            Core.multiply(region, Scalar(0.4, 0.4, 0.4), region)
            val result = PageScanner.scan(photograph(shaded, gentle, Random(edge.toLong())))
            if (result is ScanResult.Found) {
                FormReader.readScores(result.page, max).forEach {
                    assertTrue("gölge x=$x: $it", it == seven || it is QuestionReading.Ask)
                }
            }
        }
    }

    @Test
    fun kesikSayfaVeFormOlmayanGoruntu() {
        val sheet = sevens()
        val cropped = sheet.page.submat(Rect(0, 0, sheet.page.cols(), sheet.page.rows() * 9 / 10))
        assertEquals(PageProblem.CORNERS_MISSING, problem(cropped))

        val noise = Mat(1600, 1200, CvType.CV_8UC3)
        Core.randu(noise, 0.0, 255.0)
        assertEquals(PageProblem.CORNERS_MISSING, problem(noise))
        assertEquals(PageProblem.CORNERS_MISSING, problem(Mat(800, 600, CvType.CV_8UC3, Scalar(200.0, 200.0, 200.0))))
    }

    @Test
    fun uzaktanCekilenKagit_reddedilir() {
        val photo = photograph(sevens().page, gentle.copy(longSide = 1400, coverage = 0.6), Random(5))
        assertEquals(PageProblem.TOO_SMALL, problem(photo))
    }

    @Test
    fun ikiFormYanYana_reddedilir_yarimKomsuSorunDegil() {
        val sheet = sevens()
        fun canvas(width: Int) = Mat(sheet.page.rows() + 200, width, CvType.CV_8UC3, Scalar(120.0, 130.0, 140.0))
        fun place(target: Mat, left: Int, width: Int = sheet.page.cols()) {
            val part = sheet.page.submat(Rect(0, 0, width, sheet.page.rows()))
            part.copyTo(target.submat(Rect(left, 100, width, sheet.page.rows())))
        }

        val two = canvas(sheet.page.cols() * 2 + 300)
        place(two, 100)
        place(two, sheet.page.cols() + 200)
        assertEquals(PageProblem.SEVERAL_FORMS, problem(two))

        // Yandaki kâğıdın yalnızca sol köşeleri kadrajda.
        val partial = canvas(sheet.page.cols() + 600)
        place(partial, 50)
        place(partial, sheet.page.cols() + 100, 450)
        assertEquals(List(10) { seven }, readings(partial))
    }

    @Test
    fun baskaPuanlarlaBasilanForm_okunmaz() {
        val result = PageScanner.scan(photograph(sevens().page, gentle, Random(6))) as ScanResult.Found
        assertThrows(IllegalArgumentException::class.java) { FormReader.readScores(result.page, List(10) { 10 }) }
    }

    /** Boş formdaki numara: yanlış öğrenciye yazmak yanlış puan kadar kötüdür. */
    @Test
    fun bosFormNumarasi() {
        var clean = 0
        var cleanRead = 0
        val wrong = mutableListOf<String>()
        for (index in 0 until (System.getProperty("okuma.deneme")?.toInt()?.div(4) ?: 40)) {
            val random = Random(30_000L + index)
            val digits = 4 + random.nextInt(3)
            val sheet = Sheet(exam, FormTarget.Blank(digits), random)
            val bubbles = FormGeometry.numberBubbles(digits)
            val number = 1 + random.nextInt(if (random.nextBoolean()) 999 else 9999)
            val text = number.toString()
            val written = if (random.nextBoolean()) text.padStart(digits, '0') else text
            val first = digits - written.length
            val pen = SOLID_STYLES[random.nextInt(SOLID_STYLES.size)]
            fun put(place: Int, digit: Int, style: Style = pen) =
                bubbles.single { it.place == place && it.digit == digit }.let { sheet.mark(it.x, it.y, style) }

            val scenario = random.nextInt(10)
            // Atlanan ortadaki rakam; yalnızca üç veya daha çok rakam yazıldıysa anlamlı.
            val skipped = if (scenario == 0 && written.length >= 3) 1 else -1
            val doubtful = if (scenario == 1) random.nextInt(written.length) else -1
            written.forEachIndexed { i, character ->
                val digit = character.digitToInt()
                when (i) {
                    skipped -> Unit
                    doubtful -> put(first + i, digit, DOUBTFUL_STYLES[random.nextInt(DOUBTFUL_STYLES.size)])
                    else -> put(first + i, digit)
                }
            }
            if (scenario == 2) put(digits - 1, (text.last().digitToInt() + 1 + random.nextInt(9)) % 10)
            val mustAsk = skipped >= 0 || doubtful >= 0 || scenario == 2
            val truth = if (mustAsk) null else number

            val result = PageScanner.scan(photograph(sheet.page, Conditions.ordinary(random), random))
            sheet.release()
            if (result !is ScanResult.Found) continue
            val reading = FormReader.readNumber(result.page)
            result.page.close()
            if (truth != null) clean++
            if (reading is NumberReading.Value) {
                if (reading.number != truth) wrong += "#$index: niyet $truth, okunan ${reading.number}"
                else cleanRead++
            } else if (truth != null) {
                println("numara gereksiz soru #$index: $reading")
            }
        }
        println("numara: düzgün $cleanRead/$clean okundu; YANLIŞ ${wrong.size}")
        assertTrue(wrong.joinToString("\n"), wrong.isEmpty())
        assertTrue("Numara gereksiz soruluyor: $cleanRead/$clean", cleanRead >= clean * 0.90)
    }

    /**
     * Cihaz testinin fotoğrafı (app/src/androidTest/assets). Dosya build altına
     * yeniden üretilir; form değişirse oraya kopyalanmalıdır.
     */
    @Test
    fun cihazTestiFotografi() {
        val random = Random(2026)
        val sheet = Sheet(exam, student, random)
        val bubbles = FormGeometry.scoreBubbles(max, null)
        fun mark(question: Int, part: BubblePart, digit: Int, style: Style = Style.BLUE_PEN) =
            bubbles.single { it.question == question && it.part == part && it.digit == digit }
                .let { sheet.mark(it.x, it.y, style) }
        fun write(question: Int, tens: Int, units: Int, half: Boolean = false) {
            mark(question, BubblePart.TENS, tens)
            mark(question, BubblePart.UNITS, units)
            if (half) mark(question, BubblePart.HALF, 5)
        }
        write(0, 0, 7)
        write(1, 1, 0)
        write(2, 0, 8, half = true)
        // 4. soru boş.
        write(4, 0, 6)
        mark(4, BubblePart.UNITS, 2)
        write(5, 0, 0)
        mark(6, BubblePart.TENS, 0)
        mark(6, BubblePart.UNITS, 5, Style.FAINT)
        write(7, 1, 5)
        write(8, 0, 9, half = true)
        write(9, 0, 3)

        val photo = photograph(
            sheet.page,
            Conditions(rotation = 96.0, perspective = 0.04, longSide = 2200, gradient = 0.75, shadow = 0.7, blur = 0.7, noise = 2.0),
            random,
        )
        val expected = listOf(
            QuestionReading.Value(14),
            QuestionReading.Value(20),
            QuestionReading.Value(17),
            QuestionReading.Ask(AskReason.BLANK),
            QuestionReading.Ask(AskReason.DOUBLE),
            QuestionReading.Value(0),
            QuestionReading.Ask(AskReason.UNCLEAR),
            QuestionReading.Ask(AskReason.OVER_MAX),
            QuestionReading.Value(19),
            QuestionReading.Value(6),
        )
        assertEquals(expected, readings(photo))
        File("build/forms").mkdirs()
        Imgcodecs.imwrite("build/forms/cihaz-testi.jpg", photo, MatOfInt(Imgcodecs.IMWRITE_JPEG_QUALITY, 80))
    }

    companion object {
        @BeforeClass
        @JvmStatic
        fun loadOpenCv() = nu.pattern.OpenCV.loadLocally()
    }
}
