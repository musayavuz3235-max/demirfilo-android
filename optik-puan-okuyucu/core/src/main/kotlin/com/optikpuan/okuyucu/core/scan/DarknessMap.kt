package com.optikpuan.okuyucu.core.scan

import org.opencv.core.Core
import org.opencv.core.CvType
import org.opencv.core.Mat
import org.opencv.core.Scalar
import org.opencv.core.Size
import org.opencv.imgproc.Imgproc

/**
 * Her pikselin, çevresindeki boş kâğıda göre ne kadar koyu olduğu (0 kâğıt,
 * 1 siyah). Gölge ve renkli ışık böylece büyük ölçüde etkisizleşir.
 */
internal class DarknessMap(
    private val data: ByteArray,
    /** Koyu çizgileri birer piksel kalınlaştırılmış kopya; çember aramak için. */
    val thick: ByteArray,
    val width: Int,
    val height: Int,
) {

    fun pixel(x: Int, y: Int): Float =
        if (x < 0 || y < 0 || x >= width || y >= height) 0f
        else (data[y * width + x].toInt() and 0xFF) / 255f

    fun at(x: Double, y: Double): Float {
        val x0 = kotlin.math.floor(x).toInt()
        val y0 = kotlin.math.floor(y).toInt()
        val fx = (x - x0).toFloat()
        val fy = (y - y0).toFloat()
        val top = pixel(x0, y0) * (1 - fx) + pixel(x0 + 1, y0) * fx
        val bottom = pixel(x0, y0 + 1) * (1 - fx) + pixel(x0 + 1, y0 + 1) * fx
        return top * (1 - fy) + bottom * fy
    }

    companion object {
        private const val SHRINK = 4.0

        /** Yuvarlaktan (5,2 mm) büyük olmalı: 17 × 4 piksel = 8,5 mm. */
        private const val PAPER_WINDOW = 17.0

        /** Kâğıt bile bundan koyuysa hiçbir şey okunamaz. */
        private const val TOO_DARK_PAPER = 45.0

        fun of(color: Mat): DarknessMap {
            // En koyu kanal: kırmızı kalem yeşil kanalda, mavi kalem kırmızı kanalda koyudur.
            val channels = ArrayList<Mat>()
            Core.split(color, channels)
            val ink = Mat()
            Core.min(channels[0], channels[1], ink)
            Core.min(ink, channels[2], ink)

            // Boş kâğıdın parlaklığı: küçültülmüş görüntüde işaretler "kapatma" ile silinir.
            val small = Mat()
            Imgproc.resize(ink, small, Size(), 1 / SHRINK, 1 / SHRINK, Imgproc.INTER_AREA)
            val window = Imgproc.getStructuringElement(Imgproc.MORPH_RECT, Size(PAPER_WINDOW, PAPER_WINDOW))
            Imgproc.morphologyEx(small, small, Imgproc.MORPH_CLOSE, window)
            val paper = Mat()
            Imgproc.resize(small, paper, ink.size(), 0.0, 0.0, Imgproc.INTER_LINEAR)

            val result = Mat()
            Core.divide(ink, paper, result, 255.0)
            Core.bitwise_not(result, result)
            val hopeless = Mat()
            Core.compare(paper, Scalar(TOO_DARK_PAPER), hopeless, Core.CMP_LT)
            result.setTo(Scalar(0.0), hopeless)
            check(result.type() == CvType.CV_8UC1)

            val data = ByteArray(result.cols() * result.rows())
            result.get(0, 0, data)
            val widened = Mat()
            Imgproc.dilate(result, widened, Imgproc.getStructuringElement(Imgproc.MORPH_RECT, Size(3.0, 3.0)))
            val thick = ByteArray(data.size)
            widened.get(0, 0, thick)
            val map = DarknessMap(data, thick, result.cols(), result.rows())
            (channels + listOf(ink, small, window, paper, result, widened, hopeless)).forEach { it.release() }
            return map
        }
    }
}
