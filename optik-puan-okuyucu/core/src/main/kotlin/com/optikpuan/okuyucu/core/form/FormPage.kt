package com.optikpuan.okuyucu.core.form

import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel
import com.google.zxing.qrcode.encoder.Encoder

/** Formun üstünde yazan sınav bilgileri. */
data class FormExam(
    val key: Long,
    val name: String,
    val dateText: String,
    val className: String,
    val maxHalfPoints: List<Int>,
)

/** Kimin için basıldığı. */
sealed interface FormTarget {
    data class Student(val id: Long, val number: Int, val name: String) : FormTarget

    /** Yedek form: numara yuvarlakla işaretlenir. */
    data class Blank(val numberDigits: Int) : FormTarget
}

object FormPage {

    /**
     * ArUco 4x4_50 sözlüğünün 0-3 numaralı işaretleri (1 = siyah hücre).
     * Testler OpenCV'nin bunları tanıdığını doğrular.
     */
    private val markerBits = listOf(
        listOf("0100", "1010", "1100", "1101"),
        listOf("1111", "0000", "0110", "0101"),
        listOf("1100", "1100", "1101", "0010"),
        listOf("0110", "0110", "1011", "1001"),
    )

    private val numberPlaceNames =
        listOf("Birler", "Onlar", "Yüzler", "Binler", "On binler", "Yüz binler")

    /** Boş formda kaç numara satırı gerektiği. */
    fun numberDigitsFor(largestNumber: Int): Int = largestNumber.toString().length
        .coerceIn(FormGeometry.MIN_NUMBER_DIGITS, FormGeometry.MAX_NUMBER_DIGITS)

    fun build(exam: FormExam, target: FormTarget): List<DrawOp> {
        val ops = mutableListOf<DrawOp>()
        val digits = (target as? FormTarget.Blank)?.numberDigits
        val hash = FormCode.layoutHash(exam.maxHalfPoints)

        markers(ops)
        val code = when (target) {
            is FormTarget.Student -> FormCode.Named(exam.key, hash, target.id, target.number)
            is FormTarget.Blank -> FormCode.Blank(exam.key, hash, target.numberDigits)
        }
        qr(ops, code.encode())

        val examLine = "${exam.name}  ·  ${exam.dateText}  ·  ${exam.className}"
        ops += DrawOp.Text(24.0, 13.5, "PUAN FORMU", 4.6, bold = true)
        ops += DrawOp.Text(24.0, 20.0, examLine, 3.2, maxWidth = 126.0)
        when (target) {
            is FormTarget.Student -> {
                ops += DrawOp.Text(24.0, 33.0, target.name, 7.0, bold = true, maxWidth = 126.0)
                ops += DrawOp.Text(24.0, 42.0, "No: ${target.number}", 4.6)
            }

            is FormTarget.Blank -> numberGrid(ops, target.numberDigits)
        }

        scoreGrid(ops, exam.maxHalfPoints, digits)
        footer(ops, exam.maxHalfPoints)
        return ops
    }

    private fun markers(ops: MutableList<DrawOp>) {
        val cell = FormGeometry.MARKER_SIZE / 6
        for (marker in FormGeometry.markers) {
            ops += DrawOp.Box(marker.left, marker.top, FormGeometry.MARKER_SIZE, FormGeometry.MARKER_SIZE)
            markerBits[marker.id].forEachIndexed { row, bits ->
                bits.forEachIndexed { column, bit ->
                    if (bit == '0') {
                        ops += DrawOp.Box(
                            marker.left + (column + 1) * cell,
                            marker.top + (row + 1) * cell,
                            cell,
                            cell,
                            gray = 1.0,
                        )
                    }
                }
            }
        }
    }

    private fun qr(ops: MutableList<DrawOp>, content: String) {
        val matrix = Encoder.encode(content, ErrorCorrectionLevel.M).matrix
        val module = FormGeometry.QR_SIZE / matrix.width
        for (row in 0 until matrix.height) {
            var column = 0
            while (column < matrix.width) {
                if (matrix.get(column, row).toInt() != 1) {
                    column++
                    continue
                }
                // Yan yana siyah modüller tek parça çizilir; aralarında çizgi kalmaz.
                var end = column + 1
                while (end < matrix.width && matrix.get(end, row).toInt() == 1) end++
                ops += DrawOp.Box(
                    FormGeometry.QR_LEFT + column * module,
                    FormGeometry.QR_TOP + row * module,
                    (end - column) * module,
                    module + 0.02,
                )
                column = end
            }
        }
    }

    private fun numberGrid(ops: MutableList<DrawOp>, digits: Int) {
        ops += DrawOp.Text(24.0, 27.0, "Ad Soyad: ...................................................", 3.6, maxWidth = 126.0)
        ops += DrawOp.Text(118.0, 37.0, "Okul numarası:", 2.9, bold = true)
        ops += DrawOp.Text(118.0, 41.5, "Her satıra bir rakam.", 2.6)
        ops += DrawOp.Text(118.0, 45.5, "Sağa dayalı işaretle.", 2.6)
        for (bubble in FormGeometry.numberBubbles(digits)) {
            ring(ops, bubble.x, bubble.y, bubble.digit.toString())
        }
        for (place in 0 until digits) {
            val y = FormGeometry.NUMBER_TOP + place * FormGeometry.NUMBER_PITCH
            ops += DrawOp.Text(41.0, y + 1.0, numberPlaceNames[digits - 1 - place], 2.6, align = TextAlign.RIGHT)
        }
    }

    private fun scoreGrid(ops: MutableList<DrawOp>, maxHalfPoints: List<Int>, digits: Int?) {
        val top = FormGeometry.gridTop(digits)
        fun header(x: Double, y: Double, text: String, size: Double) {
            ops += DrawOp.Text(x, y, text, size, bold = true, align = TextAlign.CENTER)
        }

        header(FormGeometry.QUESTION_X, top, "Soru", 2.8)
        header(FormGeometry.MAX_POINTS_X, top, "Tam puan", 2.4)
        val tens = maxHalfPoints.maxOf { FormGeometry.maxTensDigit(it) }
        if (tens >= 0) {
            header((FormGeometry.tensX(0) + FormGeometry.tensX(tens)) / 2, top - 4.0, "ONLAR", 3.2)
            for (d in 0..tens) header(FormGeometry.tensX(d), top, "$d", 2.8)
        }
        header((FormGeometry.unitsX(0) + FormGeometry.unitsX(9)) / 2, top - 4.0, "BİRLER", 3.2)
        for (d in 0..9) header(FormGeometry.unitsX(d), top, "$d", 2.8)
        header(FormGeometry.HALF_X, top - 4.0, "Yarım", 2.8)
        header(FormGeometry.HALF_X, top, ",5", 2.8)

        for (bubble in FormGeometry.scoreBubbles(maxHalfPoints, digits)) {
            val label = if (bubble.part == BubblePart.HALF) ",5" else "${bubble.digit}"
            ring(ops, bubble.x, bubble.y, label)
        }

        maxHalfPoints.forEachIndexed { q, max ->
            val y = FormGeometry.rowY(q, digits)
            ops += DrawOp.Text(FormGeometry.QUESTION_X, y + 1.4, "${q + 1}", 3.9, bold = true, align = TextAlign.CENTER)
            ops += DrawOp.Text(FormGeometry.MAX_POINTS_X, y + 1.2, Points.format(max), 3.2, align = TextAlign.CENTER, gray = 0.3)
            // Beş soruda bir ayraç, satır karıştırmamak için.
            if ((q + 1) % 5 == 0 && q + 1 < maxHalfPoints.size) {
                ops += DrawOp.Box(11.0, y + FormGeometry.ROW_PITCH / 2 - 0.1, 188.0, 0.2, gray = 0.7)
            }
        }
    }

    /** İçinde soluk rakam bulunan boş yuvarlak. */
    private fun ring(ops: MutableList<DrawOp>, x: Double, y: Double, label: String) {
        ops += DrawOp.Ring(x, y, FormGeometry.BUBBLE_RADIUS, 0.25)
        ops += DrawOp.Text(x, y + 0.95, label, 2.65, align = TextAlign.CENTER, gray = 0.65)
    }

    private fun footer(ops: MutableList<DrawOp>, maxHalfPoints: List<Int>) {
        fun line(y: Double, text: String) {
            ops += DrawOp.Text(105.0, y, text, 2.65, align = TextAlign.CENTER, maxWidth = 162.0)
        }
        line(282.0, "Yuvarlağın içini koyu kalemle tamamen doldurun. Her soruyu işaretleyin (boş cevap = 0).")
        if (maxHalfPoints.any { FormGeometry.maxTensDigit(it) >= 0 }) {
            line(286.5, "Onlar sütunu olan soruda 10'dan küçük puan için onlardan 0'ı da doldurun. 7,5 → 0, 7 ve ,5")
        } else {
            line(286.5, "Örnek: 4,5 puan → Birler 4 ve Yarım ,5")
        }
    }
}
