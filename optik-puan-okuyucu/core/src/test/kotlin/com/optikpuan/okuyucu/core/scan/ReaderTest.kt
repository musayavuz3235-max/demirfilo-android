package com.optikpuan.okuyucu.core.scan

import com.optikpuan.okuyucu.core.form.BubblePart
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.form.FormExam
import com.optikpuan.okuyucu.core.form.FormGeometry
import com.optikpuan.okuyucu.core.form.FormTarget
import java.io.File
import java.util.Random
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.BeforeClass
import org.junit.Test
import org.opencv.core.Mat
import org.opencv.imgcodecs.Imgcodecs

/** Bir satır için niyet edilen puan ve okuyucunun değer üretmesine izin olup olmadığı. */
private data class Truth(val value: Int?, val mustRead: Boolean, val kind: String)

private class Tally {
    var photos = 0
    var rejected = 0
    val problems = sortedMapOf<PageProblem, Int>()
    var clean = 0
    var cleanRead = 0
    var doubtful = 0
    val wrong = mutableListOf<String>()
    val unneeded = sortedMapOf<String, Int>()

    fun report(title: String) = println(
        "$title: $photos fotoğraf, $rejected reddedildi $problems; " +
            "düzgün satır $cleanRead/$clean okundu; sorulması gereken $doubtful; YANLIŞ ${wrong.size}" +
            if (unneeded.isEmpty()) "" else "; gereksiz soru nedenleri $unneeded",
    )
}

class ReaderTest {
    private val tallies = Tally()

    private fun maxList(random: Random): List<Int> {
        val count = 1 + random.nextInt(FormGeometry.MAX_QUESTIONS)
        val choices = intArrayOf(2, 5, 8, 10, 15, 20, 20, 20, 30, 40, 50, 199)
        val same = choices[random.nextInt(choices.size)]
        return List(count) { if (random.nextInt(3) == 0) choices[random.nextInt(choices.size)] else same }
    }

    /** Satırları rastgele senaryolarla işaretler. */
    private fun fill(sheet: Sheet, max: List<Int>, digits: Int?, random: Random): List<Truth> {
        val bubbles = FormGeometry.scoreBubbles(max, digits)
        val pen = SOLID_STYLES[random.nextInt(SOLID_STYLES.size)]
        return max.mapIndexed { q, limit ->
            val row = bubbles.filter { it.question == q }
            val hasTens = FormGeometry.maxTensDigit(limit) >= 0
            fun bubble(part: BubblePart, digit: Int) = row.single { it.part == part && it.digit == digit }
            fun put(part: BubblePart, digit: Int, style: Style = pen) =
                bubble(part, digit).let { sheet.mark(it.x, it.y, style) }

            fun write(value: Int, tens: Boolean = true, units: Boolean = true, unitsStyle: Style = pen) {
                if (hasTens && tens) put(BubblePart.TENS, value / 20)
                if (units) put(BubblePart.UNITS, if (hasTens) value % 20 / 2 else value / 2, unitsStyle)
                if (value % 2 == 1) put(BubblePart.HALF, 5)
            }

            /** Yazılan değerden farklı, boş bir yuvarlak. */
            fun other(value: Int): Pair<BubblePart, Int> {
                val used = buildSet {
                    if (hasTens) add(BubblePart.TENS to value / 20)
                    add(BubblePart.UNITS to if (hasTens) value % 20 / 2 else value / 2)
                    if (value % 2 == 1) add(BubblePart.HALF to 5)
                }
                val free = row.map { it.part to it.digit }.filter { it !in used }
                return free[random.nextInt(free.size)]
            }

            val value = random.nextInt(limit + 1)
            val roll = random.nextInt(100)
            when {
                roll < 6 -> Truth(null, false, "boş")
                roll < 11 && hasTens -> {
                    write(value, tens = false)
                    Truth(null, false, "onlar boş")
                }

                roll < 14 && hasTens -> {
                    write(value, units = false)
                    Truth(null, false, "birler boş")
                }

                roll < 21 -> {
                    write(value)
                    val (part, digit) = generateSequence { other(value) }.first {
                        // ",5" tek yuvarlak olduğundan ikinci bir dolu işaret puanın parçası sayılır.
                        it.first != BubblePart.HALF
                    }
                    put(part, digit, SOLID_STYLES[random.nextInt(SOLID_STYLES.size)])
                    Truth(null, false, "çift işaret")
                }

                roll < 25 -> {
                    val tensMax = FormGeometry.maxTensDigit(limit).coerceAtLeast(0)
                    val printable = tensMax * 20 + FormGeometry.maxUnitsDigit(limit) * 2 + 1
                    if (printable > limit) {
                        write(limit + 1 + random.nextInt(printable - limit))
                        Truth(null, false, "tam puanı aşıyor")
                    } else {
                        write(value)
                        Truth(value, true, "düzgün")
                    }
                }

                roll < 36 -> {
                    write(value)
                    val style = DOUBTFUL_STYLES[random.nextInt(DOUBTFUL_STYLES.size)]
                    val (part, digit) = other(value)
                    put(part, digit, style)
                    Truth(null, false, "fazladan $style")
                }

                roll < 43 -> {
                    val style = DOUBTFUL_STYLES[random.nextInt(DOUBTFUL_STYLES.size)]
                    write(value, unitsStyle = style)
                    Truth(null, false, "yalnız $style")
                }

                roll < 47 -> {
                    write(value)
                    val (part, digit) = other(value)
                    put(part, digit, Style.SMUDGE)
                    Truth(value, false, "silgi izi")
                }

                else -> {
                    write(value)
                    Truth(value, true, "düzgün")
                }
            }
        }
    }

    private fun judge(result: ScanResult, code: FormCode, max: List<Int>, truths: List<Truth>, label: String, photo: Mat) {
        tallies.photos++
        if (result is ScanResult.Failed) {
            tallies.rejected++
            tallies.problems.merge(result.problem, 1, Int::plus)
            return
        }
        val page = (result as ScanResult.Found).page
        assertEquals("$label: karekod", code, page.code)
        val readings = FormReader.readScores(page, max)
        page.close()
        readings.forEachIndexed { q, reading ->
            val truth = truths[q]
            if (truth.mustRead) tallies.clean++ else tallies.doubtful++
            when (reading) {
                is QuestionReading.Value -> {
                    if (reading.halfPoints != truth.value) {
                        tallies.wrong += "$label soru ${q + 1}: ${truth.kind} niyet ${truth.value}, okunan ${reading.halfPoints}, tam ${max[q]}"
                        save(label, photo)
                    } else if (truth.mustRead) {
                        tallies.cleanRead++
                    }
                }

                is QuestionReading.Ask -> if (truth.mustRead) {
                    tallies.unneeded.merge(reading.reason.name, 1, Int::plus)
                }
            }
        }
    }

    private fun save(label: String, photo: Mat) {
        val directory = File("build/scan-failures").apply { mkdirs() }
        Imgcodecs.imwrite(File(directory, "$label.jpg").path, photo)
    }

    private fun run(title: String, count: Int, seed: Long, conditions: (Random) -> Conditions) {
        repeat(count) { index ->
            val random = Random(seed + index)
            val max = maxList(random)
            val exam = FormExam(random.nextLong() ushr 1, "1. Yazılı", "12.01.2027", "10-A", max)
            val blank = random.nextInt(8) == 0
            val target = if (blank) FormTarget.Blank(4) else FormTarget.Student(7, 214, "Deneme Öğrenci")
            val sheet = Sheet(exam, target, random)
            val truths = fill(sheet, max, if (blank) 4 else null, random)
            val c = conditions(random)
            val photo = photograph(sheet.page, c, random)
            sheet.release()
            val hash = FormCode.layoutHash(max)
            val code = if (blank) FormCode.Blank(exam.key, hash, 4) else FormCode.Named(exam.key, hash, 7, 214)
            judge(PageScanner.scan(photo), code, max, truths, "$title-$index", photo)
            photo.release()
        }
        tallies.report(title)
        assertTrue(
            "Yanlış okuma:\n" + tallies.wrong.take(30).joinToString("\n"),
            tallies.wrong.isEmpty(),
        )
    }

    private val trials = System.getProperty("okuma.deneme")?.toInt()

    @Test
    fun olaganFotograflar() {
        run("olagan", trials ?: 60, 1_000L, Conditions::ordinary)
        assertTrue("Çok fotoğraf reddedildi", tallies.rejected <= tallies.photos / 25)
        assertTrue("Düzgün satırlar gereksiz soruluyor", tallies.cleanRead >= tallies.clean * 0.97)
    }

    @Test
    fun zorFotograflar() {
        run("zor", trials ?: 90, 500_000L, Conditions::harsh)
    }

    companion object {
        @BeforeClass
        @JvmStatic
        fun loadOpenCv() = nu.pattern.OpenCV.loadLocally()
    }
}
