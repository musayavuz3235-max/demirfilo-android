package com.optikpuan.okuyucu.core.form

enum class TextAlign { LEFT, CENTER, RIGHT }

/**
 * Sayfanın çizim adımları; ölçüler milimetre, gri tonu 0 = siyah, 1 = beyaz.
 * Telefonda PDF'e, testlerde resme aynı adımlar çizilir.
 */
sealed interface DrawOp {
    /**
     * [y] yazının taban çizgisi, [size] yaklaşık büyük harf yüksekliğidir.
     * [maxWidth] aşılırsa yazı küçültülür.
     */
    data class Text(
        val x: Double,
        val y: Double,
        val text: String,
        val size: Double,
        val bold: Boolean = false,
        val align: TextAlign = TextAlign.LEFT,
        val gray: Double = 0.0,
        val maxWidth: Double? = null,
    ) : DrawOp {
        companion object {
            /** [size] -> yazı tipi boyu. */
            const val EM_PER_SIZE = 1.35
        }
    }

    /** İçi beyaz, çevresi siyah yuvarlak. */
    data class Ring(val x: Double, val y: Double, val radius: Double, val stroke: Double) : DrawOp

    /** Dolu dikdörtgen. */
    data class Box(
        val left: Double,
        val top: Double,
        val width: Double,
        val height: Double,
        val gray: Double = 0.0,
    ) : DrawOp
}
