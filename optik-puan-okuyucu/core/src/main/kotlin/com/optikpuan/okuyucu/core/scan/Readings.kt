package com.optikpuan.okuyucu.core.scan

/*
 * Temel kural: yanlış okumak, okuyamamaktan kötüdür. Motor en ufak şüphede
 * değer üretmez; nedenini bildirir ve kullanıcıya sorulur.
 */

/** Sayfa düzeyinde okuyamama nedenleri; yeni fotoğraf gerekir. */
enum class PageProblem { CORNERS_MISSING, SEVERAL_FORMS, TOO_SMALL, DARK, BLURRY, BENT, NO_CODE }

/** Bir satırın kullanıcıya sorulma nedeni. */
enum class AskReason {
    /** Satırda hiç işaret yok. */
    BLANK,
    TENS_BLANK,
    UNITS_BLANK,

    /** Aynı basamakta birden fazla dolu yuvarlak. */
    DOUBLE,

    /** Silik, yarım, çarpılı, daire içine alınmış veya karalanmış. */
    UNCLEAR,
    OVER_MAX,

    /** Yuvarlaklar beklenen yerde görünmüyor: üstü kapalı, gölge ya da kıvrık kâğıt. */
    NOT_VISIBLE,
}

sealed interface QuestionReading {
    data class Value(val halfPoints: Int) : QuestionReading
    data class Ask(val reason: AskReason) : QuestionReading
}

/** Boş formdaki okul numarası. */
sealed interface NumberReading {
    data class Value(val number: Int) : NumberReading
    data class Ask(val reason: AskReason) : NumberReading
}
