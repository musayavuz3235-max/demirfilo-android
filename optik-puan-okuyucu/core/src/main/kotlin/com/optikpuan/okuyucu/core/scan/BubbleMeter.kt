package com.optikpuan.okuyucu.core.scan

import com.optikpuan.okuyucu.core.form.FormGeometry
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.roundToInt
import kotlin.math.sin

internal enum class Mark { EMPTY, FILLED, UNCLEAR, MISSING }

internal data class Offset(val x: Int, val y: Int)

/** Bir yuvarlağın ölçümü; koyuluklar 0..1. */
internal data class Measure(
    /** Basılı çemberin ortalama koyuluğu ve çemberin ne kadarının göründüğü. */
    val ring: Float,
    val ringCoverage: Float,
    /** İç kısmın koyu piksel oranı ve ortalama koyuluğu. */
    val fill: Float,
    val mean: Float,
    /** Çemberin dışındaki koyu piksel oranı: daire içine alma, çarpı, karalama. */
    val outside: Float,
)

internal class BubbleMeter(private val map: DarknessMap) {

    /** Çember üzerindeki noktaların, merkeze göre resim dizisindeki yerleri. */
    private val outline = IntArray(SEARCH_POINTS) {
        val angle = 2 * Math.PI * it / SEARCH_POINTS
        (sin(angle) * RADIUS).roundToInt() * map.width + (cos(angle) * RADIUS).roundToInt()
    }

    /**
     * Yuvarlakların tümünün birden en iyi oturduğu kaymayı bulur. Kâğıt tam düz
     * olmadığında yuvarlaklar birkaç piksel yerinden oynayabilir. Telefonda çok
     * kez çalıştığı için yalnızca tam sayı toplaması yapar.
     */
    fun align(centres: List<Pair<Double, Double>>, around: Offset, reach: Int): Offset {
        // Fazladan 2 piksel: ince aramanın kaba aramadan taşma payı.
        val margin = ceil(RADIUS).toInt() + reach + 2
        val inside = centres.all { (x, y) ->
            x + around.x - margin >= 0 && x + around.x + margin < map.width - 1 &&
                y + around.y - margin >= 0 && y + around.y + margin < map.height - 1
        }
        if (!inside) return around
        val bases = IntArray(centres.size) {
            centres[it].second.roundToInt() * map.width + centres[it].first.roundToInt()
        }
        val pixels = map.thick
        // Eşitlikte beklenen yere yakın olan seçilir (içi dolu yuvarlakta skor düzdür).
        val penalty = TIE_PENALTY * 255 * SEARCH_POINTS * centres.size

        var best = around
        var bestScore = -Double.MAX_VALUE
        fun consider(x: Int, y: Int) {
            val shift = y * map.width + x
            var total = 0
            for (base in bases) {
                for (point in outline) total += pixels[base + shift + point].toInt() and 0xFF
            }
            val score = total - penalty * hypot((x - around.x).toDouble(), (y - around.y).toDouble())
            if (score > bestScore) {
                best = Offset(x, y)
                bestScore = score
            }
        }
        for (x in around.x - reach..around.x + reach step 2) {
            for (y in around.y - reach..around.y + reach step 2) consider(x, y)
        }
        val coarse = best
        for (x in coarse.x - 1..coarse.x + 1) {
            for (y in coarse.y - 1..coarse.y + 1) consider(x, y)
        }
        return best
    }

    /** [sideOnly]: üst ve alt komşusu çok yakın olan numara yuvarlakları için. */
    fun measure(centre: Pair<Double, Double>, offset: Offset, sideOnly: Boolean): Measure {
        val own = align(listOf(centre), offset, OWN_REACH)
        val x = centre.first + own.x
        val y = centre.second + own.y
        val (ring, coverage) = ring(x, y)
        val cx = x.roundToInt()
        val cy = y.roundToInt()

        var dark = 0
        var sum = 0f
        for (point in inner) {
            val value = map.pixel(cx + point.x, cy + point.y)
            sum += value
            if (value > DARK_PIXEL) dark++
        }
        var outsideDark = 0
        var outsideTotal = 0
        for (point in annulus) {
            if (sideOnly && abs(point.y) > abs(point.x) * 0.6) continue
            outsideTotal++
            if (map.pixel(cx + point.x, cy + point.y) > DARK_PIXEL) outsideDark++
        }
        return Measure(
            ring = ring,
            ringCoverage = coverage,
            fill = dark.toFloat() / inner.size,
            mean = sum / inner.size,
            outside = outsideDark.toFloat() / outsideTotal,
        )
    }

    private fun ring(x: Double, y: Double): Pair<Float, Float> {
        var total = 0f
        var seen = 0
        for (step in 0 until RING_STEPS) {
            var value = 0f
            for (radius in ringRadii) {
                value = maxOf(value, map.at(x + cosines[step] * radius, y + sines[step] * radius))
            }
            total += value
            if (value > RING_VISIBLE) seen++
        }
        return total / RING_STEPS to seen.toFloat() / RING_STEPS
    }

    companion object {
        private const val SCALE = PageScanner.PX_PER_MM
        private const val RADIUS = FormGeometry.BUBBLE_RADIUS * SCALE

        /** Tek yuvarlağın grup kaymasına göre ek oynama payı (piksel). */
        private const val OWN_REACH = 3
        private const val SEARCH_POINTS = 64
        private const val TIE_PENALTY = 0.0005
        private const val RING_STEPS = 40
        private const val RING_VISIBLE = 0.2f
        private const val DARK_PIXEL = 0.45f

        private val ringRadii = doubleArrayOf(RADIUS - 1.2, RADIUS, RADIUS + 1.2)
        private val cosines = DoubleArray(RING_STEPS) { cos(2 * Math.PI * it / RING_STEPS) }
        private val sines = DoubleArray(RING_STEPS) { sin(2 * Math.PI * it / RING_STEPS) }

        private fun disc(from: Double, to: Double): List<Offset> {
            val reach = ceil(to).toInt()
            return (-reach..reach).flatMap { x ->
                (-reach..reach).mapNotNull { y ->
                    val distance = hypot(x.toDouble(), y.toDouble())
                    if (distance in from..to) Offset(x, y) else null
                }
            }
        }

        private val inner = disc(0.0, RADIUS * 0.70)
        private val annulus = disc(RADIUS + 0.55 * SCALE, RADIUS + 1.35 * SCALE)

        private const val RING_MIN = 0.22f
        private const val RING_COVERAGE_MIN = 0.75f
        /* "Dolu" saymak için neredeyse tamamı boyanmış olmalı; yarım, çarpı ve karalama sorulur. */
        private const val FILLED_FILL = 0.80f
        private const val FILLED_MEAN = 0.48f
        private const val EMPTY_FILL = 0.08f
        private const val EMPTY_MEAN = 0.12f
        private const val EMPTY_OUTSIDE = 0.06f
        private const val FILLED_OUTSIDE = 0.35f

        /**
         * [baseFill] ve [baseMean]: aynı rakamı taşıyan boş yuvarlaklarda basılı
         * rakamın kattığı koyuluk (yazıcıya göre değişir).
         */
        fun classify(measure: Measure, baseFill: Float, baseMean: Float): Mark = when {
            measure.ring < RING_MIN || measure.ringCoverage < RING_COVERAGE_MIN -> Mark.MISSING

            measure.fill >= FILLED_FILL && measure.mean >= FILLED_MEAN ->
                if (measure.outside > FILLED_OUTSIDE) Mark.UNCLEAR else Mark.FILLED

            measure.fill - baseFill <= EMPTY_FILL &&
                measure.mean - baseMean <= EMPTY_MEAN &&
                measure.outside <= EMPTY_OUTSIDE -> Mark.EMPTY

            else -> Mark.UNCLEAR
        }
    }
}
