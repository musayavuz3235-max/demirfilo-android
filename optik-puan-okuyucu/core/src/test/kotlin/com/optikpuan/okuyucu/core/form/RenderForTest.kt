package com.optikpuan.okuyucu.core.form

import java.awt.Color
import java.awt.Font
import java.awt.RenderingHints
import java.awt.geom.Ellipse2D
import java.awt.geom.Rectangle2D
import java.awt.image.BufferedImage
import org.opencv.core.CvType
import org.opencv.core.Mat

/** Formu testlerde gri tonlu resme çizer (telefondaki PDF çiziminin karşılığı). */
fun renderForm(ops: List<DrawOp>, pixelsPerMm: Double = 8.0): BufferedImage {
    val image = BufferedImage(
        (FormGeometry.PAGE_WIDTH * pixelsPerMm).toInt(),
        (FormGeometry.PAGE_HEIGHT * pixelsPerMm).toInt(),
        BufferedImage.TYPE_BYTE_GRAY,
    )
    val g = image.createGraphics()
    g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON)
    g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON)
    g.color = Color.WHITE
    g.fillRect(0, 0, image.width, image.height)
    g.scale(pixelsPerMm, pixelsPerMm)

    fun gray(value: Double) = Color(value.toFloat(), value.toFloat(), value.toFloat())
    for (op in ops) {
        when (op) {
            is DrawOp.Box -> {
                g.color = gray(op.gray)
                g.fill(Rectangle2D.Double(op.left, op.top, op.width, op.height))
            }

            is DrawOp.Ring -> {
                val circle = Ellipse2D.Double(op.x - op.radius, op.y - op.radius, op.radius * 2, op.radius * 2)
                g.color = Color.WHITE
                g.fill(circle)
                g.color = Color.BLACK
                g.stroke = java.awt.BasicStroke(op.stroke.toFloat())
                g.draw(circle)
            }

            is DrawOp.Text -> {
                g.color = gray(op.gray)
                val style = if (op.bold) Font.BOLD else Font.PLAIN
                var font = Font("SansSerif", style, 100).deriveFont((op.size * DrawOp.Text.EM_PER_SIZE).toFloat())
                var width = font.getStringBounds(op.text, g.fontRenderContext).width
                val max = op.maxWidth
                if (max != null && width > max) {
                    font = font.deriveFont((font.size2D * max / width).toFloat())
                    width = max
                }
                g.font = font
                val x = when (op.align) {
                    TextAlign.LEFT -> op.x
                    TextAlign.CENTER -> op.x - width / 2
                    TextAlign.RIGHT -> op.x - width
                }
                g.drawString(op.text, x.toFloat(), op.y.toFloat())
            }
        }
    }
    g.dispose()
    return image
}

fun BufferedImage.toMat(): Mat {
    val pixels = ByteArray(width * height)
    raster.getDataElements(0, 0, width, height, pixels)
    return Mat(height, width, CvType.CV_8UC1).also { it.put(0, 0, pixels) }
}
