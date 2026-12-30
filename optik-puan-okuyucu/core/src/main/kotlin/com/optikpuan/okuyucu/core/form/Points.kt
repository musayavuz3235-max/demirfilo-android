package com.optikpuan.okuyucu.core.form

/**
 * Puanlar "yarım puan" sayısı olarak tam sayı tutulur: 12,5 puan -> 25.
 * Formda en fazla onlar + birler + ",5" işaretlenebildiği için üst sınır 99,5'tir.
 */
object Points {
    const val MAX_HALF_POINTS = 199

    fun format(halfPoints: Int): String {
        val whole = halfPoints / 2
        return if (halfPoints % 2 == 0) "$whole" else "$whole,5"
    }

    /** "7", "7,5", "7.5" -> yarım puan sayısı; 0,5'in katı değilse veya sınır dışıysa null. */
    fun parse(text: String): Int? {
        val match = Regex("""(\d{1,2})(?:[.,]([05]?))?""").matchEntire(text.trim()) ?: return null
        val half = if (match.groupValues[2] == "5") 1 else 0
        val value = match.groupValues[1].toInt() * 2 + half
        return value.takeIf { it in 1..MAX_HALF_POINTS }
    }
}
