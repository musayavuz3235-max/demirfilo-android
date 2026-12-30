package com.optikpuan.okuyucu.core.form

import java.util.Locale
import java.util.zip.CRC32

/**
 * Karekodun içeriği. Ad gibi kişisel bilgi taşımaz.
 *
 * [examKey] sınava özgü rastgele bir sayıdır; uygulama yeniden kurulsa bile eski
 * bir formun başka bir sınava eşlenmesini önler. [layoutHash] form basıldığı
 * andaki soru puanlarının özetidir: sınav tanımı sonradan değiştiyse anlaşılır.
 */
sealed interface FormCode {
    val examKey: Long
    val layoutHash: Int

    data class Named(
        override val examKey: Long,
        override val layoutHash: Int,
        val studentId: Long,
        val number: Int,
    ) : FormCode

    data class Blank(
        override val examKey: Long,
        override val layoutHash: Int,
        val numberDigits: Int,
    ) : FormCode

    fun encode(): String {
        val head = "$VERSION.${hex(examKey)}.${hex(layoutHash.toLong() and 0xFFFFFFFFL)}"
        return when (this) {
            is Named -> "$head.S.$studentId.$number"
            is Blank -> "$head.B.$numberDigits"
        }
    }

    companion object {
        const val VERSION = "OPO1"

        fun layoutHash(maxHalfPoints: List<Int>): Int {
            val crc = CRC32()
            crc.update(maxHalfPoints.joinToString(",").toByteArray())
            return crc.value.toInt()
        }

        /** Tanınmayan veya bozuk içerik için null; tahmin yürütülmez. */
        fun decode(text: String): FormCode? {
            val parts = text.split('.')
            if (parts.size < 5 || parts[0] != VERSION) return null
            val examKey = parts[1].toLongOrNull(16)?.takeIf { it >= 0 } ?: return null
            val hash = parts[2].toLongOrNull(16)?.takeIf { it in 0..0xFFFFFFFFL } ?: return null
            return when {
                parts[3] == "S" && parts.size == 6 -> {
                    val id = parts[4].toLongOrNull()?.takeIf { it > 0 } ?: return null
                    val number = parts[5].toIntOrNull()?.takeIf { it > 0 } ?: return null
                    Named(examKey, hash.toInt(), id, number)
                }

                parts[3] == "B" && parts.size == 5 -> {
                    val digits = parts[4].toIntOrNull()?.takeIf {
                        it in FormGeometry.MIN_NUMBER_DIGITS..FormGeometry.MAX_NUMBER_DIGITS
                    } ?: return null
                    Blank(examKey, hash.toInt(), digits)
                }

                else -> null
            }
        }

        /** Karekodun "alfasayısal" kipine sığması için büyük harf. */
        private fun hex(value: Long) = java.lang.Long.toHexString(value).uppercase(Locale.ROOT)
    }
}
