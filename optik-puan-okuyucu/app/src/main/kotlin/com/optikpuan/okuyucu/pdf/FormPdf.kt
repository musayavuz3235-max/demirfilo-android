package com.optikpuan.okuyucu.pdf

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.pdf.PdfDocument
import com.optikpuan.okuyucu.core.form.DrawOp
import com.optikpuan.okuyucu.core.form.TextAlign
import java.io.OutputStream

/** core'daki çizim adımlarını yazdırılabilir A4 PDF'e döker. */
object FormPdf {
    private const val POINTS_PER_MM = 72f / 25.4f
    private const val PAGE_WIDTH_POINTS = 595
    private const val PAGE_HEIGHT_POINTS = 842

    fun write(pages: List<List<DrawOp>>, out: OutputStream) {
        val document = PdfDocument()
        try {
            pages.forEachIndexed { index, ops ->
                val info = PdfDocument.PageInfo.Builder(PAGE_WIDTH_POINTS, PAGE_HEIGHT_POINTS, index + 1).create()
                val page = document.startPage(info)
                draw(page.canvas, ops)
                document.finishPage(page)
            }
            document.writeTo(out)
        } finally {
            document.close()
        }
    }

    private fun draw(canvas: Canvas, ops: List<DrawOp>) {
        canvas.scale(POINTS_PER_MM, POINTS_PER_MM)
        val fill = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL }
        val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
        // Yazı boyu milimetre ölçeğinde çok küçük kaldığından piksel yuvarlaması kapatılır.
        val text = Paint(Paint.ANTI_ALIAS_FLAG or Paint.LINEAR_TEXT_FLAG or Paint.SUBPIXEL_TEXT_FLAG)
        val regular = Typeface.create("sans-serif", Typeface.NORMAL)
        val bold = Typeface.create("sans-serif", Typeface.BOLD)

        fun gray(value: Double): Int {
            val level = (value * 255).toInt().coerceIn(0, 255)
            return Color.rgb(level, level, level)
        }

        for (op in ops) {
            when (op) {
                is DrawOp.Box -> {
                    fill.color = gray(op.gray)
                    canvas.drawRect(
                        op.left.toFloat(),
                        op.top.toFloat(),
                        (op.left + op.width).toFloat(),
                        (op.top + op.height).toFloat(),
                        fill,
                    )
                }

                is DrawOp.Ring -> {
                    fill.color = Color.WHITE
                    canvas.drawCircle(op.x.toFloat(), op.y.toFloat(), op.radius.toFloat(), fill)
                    stroke.color = Color.BLACK
                    stroke.strokeWidth = op.stroke.toFloat()
                    canvas.drawCircle(op.x.toFloat(), op.y.toFloat(), op.radius.toFloat(), stroke)
                }

                is DrawOp.Text -> {
                    text.color = gray(op.gray)
                    text.typeface = if (op.bold) bold else regular
                    text.textSize = (op.size * DrawOp.Text.EM_PER_SIZE).toFloat()
                    val max = op.maxWidth?.toFloat()
                    val width = text.measureText(op.text)
                    if (max != null && width > max) text.textSize *= max / width
                    text.textAlign = when (op.align) {
                        TextAlign.LEFT -> Paint.Align.LEFT
                        TextAlign.CENTER -> Paint.Align.CENTER
                        TextAlign.RIGHT -> Paint.Align.RIGHT
                    }
                    canvas.drawText(op.text, op.x.toFloat(), op.y.toFloat(), text)
                }
            }
        }
    }
}
