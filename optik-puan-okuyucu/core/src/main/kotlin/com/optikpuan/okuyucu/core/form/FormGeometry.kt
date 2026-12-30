package com.optikpuan.okuyucu.core.form

/*
 * Formdaki her şeyin yeri, A4 sayfanın sol üst köşesinden milimetre olarak.
 * PDF üretimi de okuma motoru da yalnızca buradaki ölçüleri kullanır; bir ölçü
 * değişirse eski çıktılar okunamayacağı için FormCode sürümü de artırılmalıdır.
 */

enum class BubblePart { TENS, UNITS, HALF }

/** [question] 0'dan başlar. HALF için [digit] 5'tir. */
data class ScoreBubble(
    val question: Int,
    val part: BubblePart,
    val digit: Int,
    val x: Double,
    val y: Double,
)

/** Boş formda numara yuvarlağı. [place] 0 = en soldaki (en büyük) basamak. */
data class NumberBubble(val place: Int, val digit: Int, val x: Double, val y: Double)

data class MarkerSpot(val id: Int, val left: Double, val top: Double) {
    val centerX get() = left + FormGeometry.MARKER_SIZE / 2
    val centerY get() = top + FormGeometry.MARKER_SIZE / 2
}

object FormGeometry {
    const val PAGE_WIDTH = 210.0
    const val PAGE_HEIGHT = 297.0

    const val MARKER_SIZE = 11.0

    /** Köşe işaretleri: 0 sol üst, 1 sağ üst, 2 sağ alt, 3 sol alt. */
    val markers = listOf(
        MarkerSpot(0, 8.0, 8.0),
        MarkerSpot(1, 191.0, 8.0),
        MarkerSpot(2, 191.0, 278.0),
        MarkerSpot(3, 8.0, 278.0),
    )

    const val QR_LEFT = 156.0
    const val QR_TOP = 10.0
    const val QR_SIZE = 30.0

    const val BUBBLE_RADIUS = 2.6
    const val MAX_QUESTIONS = 20
    const val MIN_NUMBER_DIGITS = 4
    const val MAX_NUMBER_DIGITS = 6

    const val QUESTION_X = 15.0
    const val MAX_POINTS_X = 29.5
    private const val TENS_X = 40.0
    private const val UNITS_X = 115.0
    const val HALF_X = 192.0
    const val DIGIT_PITCH = 7.0
    const val ROW_PITCH = 9.6

    private const val NUMBER_X = 46.0
    const val NUMBER_TOP = 33.0
    const val NUMBER_PITCH = 5.6

    fun tensX(digit: Int) = TENS_X + digit * DIGIT_PITCH
    fun unitsX(digit: Int) = UNITS_X + digit * DIGIT_PITCH
    fun numberX(digit: Int) = NUMBER_X + digit * DIGIT_PITCH

    /** Sütun rakamlarının yazıldığı satır. [numberDigits] yalnızca boş formda verilir. */
    fun gridTop(numberDigits: Int?): Double =
        if (numberDigits == null) 58.0 else NUMBER_TOP + (numberDigits - 1) * NUMBER_PITCH + 13.0

    fun rowY(question: Int, numberDigits: Int?): Double = gridTop(numberDigits) + 7.0 + question * ROW_PITCH

    /** En büyük onlar rakamı; tam puan 10'dan küçükse onlar sütunu yoktur (-1). */
    fun maxTensDigit(maxHalfPoints: Int): Int = if (maxHalfPoints >= 20) maxHalfPoints / 20 else -1

    fun maxUnitsDigit(maxHalfPoints: Int): Int = if (maxHalfPoints >= 20) 9 else maxHalfPoints / 2

    /** Forma basılan (dolayısıyla okunacak olan) puan yuvarlakları. */
    fun scoreBubbles(maxHalfPoints: List<Int>, numberDigits: Int?): List<ScoreBubble> {
        require(maxHalfPoints.size in 1..MAX_QUESTIONS)
        require(maxHalfPoints.all { it in 1..Points.MAX_HALF_POINTS })
        return maxHalfPoints.flatMapIndexed { q, max ->
            val y = rowY(q, numberDigits)
            val tens = (0..maxTensDigit(max)).map { ScoreBubble(q, BubblePart.TENS, it, tensX(it), y) }
            val units = (0..maxUnitsDigit(max)).map { ScoreBubble(q, BubblePart.UNITS, it, unitsX(it), y) }
            tens + units + ScoreBubble(q, BubblePart.HALF, 5, HALF_X, y)
        }
    }

    fun numberBubbles(digits: Int): List<NumberBubble> {
        require(digits in MIN_NUMBER_DIGITS..MAX_NUMBER_DIGITS)
        return (0 until digits).flatMap { place ->
            (0..9).map { NumberBubble(place, it, numberX(it), NUMBER_TOP + place * NUMBER_PITCH) }
        }
    }
}
