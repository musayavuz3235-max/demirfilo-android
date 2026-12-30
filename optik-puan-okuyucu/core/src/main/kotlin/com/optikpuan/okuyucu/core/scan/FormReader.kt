package com.optikpuan.okuyucu.core.scan

import com.optikpuan.okuyucu.core.form.BubblePart
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.form.FormGeometry
import com.optikpuan.okuyucu.core.form.ScoreBubble
import kotlin.math.roundToInt

/** Sayfa resminde bir bölge (piksel). */
data class Area(val left: Int, val top: Int, val width: Int, val height: Int)

/** Düzeltilmiş sayfadaki yuvarlakları okur. */
object FormReader {
    private const val SCALE = PageScanner.PX_PER_MM

    /** Grubun beklenen yerden en fazla bu kadar kaymış olmasına izin verilir: 2 mm. */
    private const val GROUP_REACH = 16
    private const val HALF_REACH = 6

    private const val MAX_BASE_FILL = 0.20f
    private const val MAX_BASE_MEAN = 0.15f

    fun numberDigits(code: FormCode): Int? = (code as? FormCode.Blank)?.numberDigits

    /** [maxHalfPoints] formun basıldığı puanlar olmalıdır (karekoddaki özetle denetlenir). */
    fun readScores(page: ScannedPage, maxHalfPoints: List<Int>): List<QuestionReading> {
        require(FormCode.layoutHash(maxHalfPoints) == page.code.layoutHash) { "Form bu puanlarla basılmamış" }
        val meter = BubbleMeter(page.darkness)
        val bubbles = FormGeometry.scoreBubbles(maxHalfPoints, numberDigits(page.code))

        val measures = HashMap<ScoreBubble, Measure>()
        for (row in bubbles.groupBy { it.question }.values) {
            val parts = row.groupBy { it.part }
            var unitsOffset = Offset(0, 0)
            for (part in listOf(BubblePart.TENS, BubblePart.UNITS, BubblePart.HALF)) {
                val group = parts[part] ?: continue
                val centres = group.map { it.x * SCALE to it.y * SCALE }
                val offset = if (part == BubblePart.HALF) {
                    meter.align(centres, unitsOffset, HALF_REACH)
                } else {
                    meter.align(centres, Offset(0, 0), GROUP_REACH)
                }
                if (part == BubblePart.UNITS) unitsOffset = offset
                group.forEachIndexed { i, bubble ->
                    measures[bubble] = meter.measure(centres[i], offset, sideOnly = false)
                }
            }
        }

        val marks = classify(measures) { if (it.part == BubblePart.HALF) HALF_LABEL else it.digit }
        return maxHalfPoints.mapIndexed { q, max ->
            decide(bubbles.filter { it.question == q }.map { it to marks.getValue(it) }, max)
        }
    }

    private const val HALF_LABEL = -1

    /** Aynı basılı rakamı taşıyan yuvarlaklar birbirine göre değerlendirilir. */
    private fun <T> classify(measures: Map<T, Measure>, label: (T) -> Int): Map<T, Mark> {
        val bases = measures.entries.groupBy({ label(it.key) }, { it.value }).mapValues { (_, same) ->
            fun low(values: List<Float>) = values.sorted()[(values.size - 1) / 4]
            minOf(low(same.map { it.fill }), MAX_BASE_FILL) to minOf(low(same.map { it.mean }), MAX_BASE_MEAN)
        }
        return measures.mapValues { (key, measure) ->
            val (fill, mean) = bases.getValue(label(key))
            BubbleMeter.classify(measure, fill, mean)
        }
    }

    private fun decide(row: List<Pair<ScoreBubble, Mark>>, max: Int): QuestionReading {
        fun ask(reason: AskReason) = QuestionReading.Ask(reason)
        if (row.any { it.second == Mark.MISSING }) return ask(AskReason.NOT_VISIBLE)
        if (row.any { it.second == Mark.UNCLEAR }) return ask(AskReason.UNCLEAR)

        fun filled(part: BubblePart) = row.filter { it.first.part == part && it.second == Mark.FILLED }.map { it.first }
        val tens = filled(BubblePart.TENS)
        val units = filled(BubblePart.UNITS)
        val half = filled(BubblePart.HALF).isNotEmpty()
        val hasTens = row.any { it.first.part == BubblePart.TENS }

        if (tens.size > 1 || units.size > 1) return ask(AskReason.DOUBLE)
        if (tens.isEmpty() && units.isEmpty() && !half) return ask(AskReason.BLANK)
        // Onlar sütunu varsa 10'dan küçük puanda bile "0" işaretlenmiş olmalı.
        if (hasTens && tens.isEmpty()) return ask(AskReason.TENS_BLANK)
        if (units.isEmpty()) return ask(AskReason.UNITS_BLANK)

        val value = (tens.singleOrNull()?.digit ?: 0) * 20 + units.single().digit * 2 + if (half) 1 else 0
        return if (value > max) ask(AskReason.OVER_MAX) else QuestionReading.Value(value)
    }

    /** Boş formdaki okul numarası; sağa dayalı, baştaki basamaklar boş bırakılabilir. */
    fun readNumber(page: ScannedPage): NumberReading {
        val digits = requireNotNull(numberDigits(page.code)) { "Bu formda numara ızgarası yok" }
        val meter = BubbleMeter(page.darkness)
        val bubbles = FormGeometry.numberBubbles(digits)
        val measures = bubbles.groupBy { it.place }.values.flatMap { row ->
            val centres = row.map { it.x * SCALE to it.y * SCALE }
            val offset = meter.align(centres, Offset(0, 0), GROUP_REACH)
            row.mapIndexed { i, bubble -> bubble to meter.measure(centres[i], offset, sideOnly = true) }
        }.toMap()
        val marks = classify(measures) { it.digit }

        fun ask(reason: AskReason) = NumberReading.Ask(reason)
        if (marks.values.any { it == Mark.MISSING }) return ask(AskReason.NOT_VISIBLE)
        if (marks.values.any { it == Mark.UNCLEAR }) return ask(AskReason.UNCLEAR)
        val chosen = (0 until digits).map { place ->
            val filled = marks.filter { it.key.place == place && it.value == Mark.FILLED }.keys
            if (filled.size > 1) return ask(AskReason.DOUBLE)
            filled.singleOrNull()?.digit
        }
        val written = chosen.dropWhile { it == null }
        if (written.isEmpty()) return ask(AskReason.BLANK)
        if (written.any { it == null }) return ask(AskReason.UNITS_BLANK)
        val number = written.fold(0) { total, digit -> total * 10 + digit!! }
        return if (number == 0) ask(AskReason.UNCLEAR) else NumberReading.Value(number)
    }

    /**
     * Bir sorunun satırından kullanıcıya gösterilecek parçalar, soldan sağa. Onlar
     * ile birler arasındaki boşluk atlanır ki yuvarlaklar ekranda büyük görünsün.
     */
    fun rowAreas(question: Int, code: FormCode, maxHalfPoints: List<Int>): List<Area> {
        val top = FormGeometry.rowY(question, numberDigits(code)) - 4.8
        val tens = maxHalfPoints.maxOf { FormGeometry.maxTensDigit(it) }.coerceAtLeast(0)
        val leftEnd = FormGeometry.tensX(tens) + 5.0
        val rightStart = FormGeometry.unitsX(0) - 5.0
        return if (leftEnd >= rightStart) {
            listOf(area(10.0, top, 190.0, 9.6))
        } else {
            listOf(area(10.0, top, leftEnd - 10.0, 9.6), area(rightStart, top, 200.0 - rightStart, 9.6))
        }
    }

    fun numberArea(digits: Int): Area = area(
        24.0,
        FormGeometry.NUMBER_TOP - 3.5,
        76.0,
        (digits - 1) * FormGeometry.NUMBER_PITCH + 7.0,
    )

    private fun area(left: Double, top: Double, width: Double, height: Double) = Area(
        (left * SCALE).roundToInt(),
        (top * SCALE).roundToInt(),
        (width * SCALE).roundToInt(),
        (height * SCALE).roundToInt(),
    )
}
