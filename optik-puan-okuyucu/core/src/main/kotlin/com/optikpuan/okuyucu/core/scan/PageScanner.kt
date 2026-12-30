package com.optikpuan.okuyucu.core.scan

import com.google.zxing.BinaryBitmap
import com.google.zxing.DecodeHintType
import com.google.zxing.PlanarYUVLuminanceSource
import com.google.zxing.ReaderException
import com.google.zxing.common.GlobalHistogramBinarizer
import com.google.zxing.common.HybridBinarizer
import com.google.zxing.qrcode.QRCodeReader
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.form.FormGeometry
import kotlin.math.hypot
import kotlin.math.roundToInt
import org.opencv.calib3d.Calib3d
import org.opencv.core.Core
import org.opencv.core.CvType
import org.opencv.core.Mat
import org.opencv.core.MatOfDouble
import org.opencv.core.MatOfPoint2f
import org.opencv.core.Point
import org.opencv.core.Rect
import org.opencv.core.Scalar
import org.opencv.core.Size
import org.opencv.imgproc.Imgproc
import org.opencv.objdetect.ArucoDetector
import org.opencv.objdetect.DetectorParameters
import org.opencv.objdetect.Objdetect

/** Bulunup düzeltilmiş form sayfası. */
class ScannedPage internal constructor(
    /** Tam karşıdan görünüme getirilmiş renkli sayfa, [PageScanner.PX_PER_MM] ölçeğinde. */
    val image: Mat,
    internal val darkness: DarknessMap,
    val code: FormCode,
) : AutoCloseable {
    override fun close() = image.release()
}

sealed interface ScanResult {
    data class Found(val page: ScannedPage) : ScanResult
    data class Failed(val problem: PageProblem) : ScanResult
}

/** Fotoğrafta formu bulur, perspektifini düzeltir ve karekodunu okur. */
object PageScanner {
    const val PX_PER_MM = 8.0

    /** Köşe noktaları bundan fazla sapıyorsa kâğıt düz değildir (mm). */
    private const val MAX_CORNER_ERROR = 1.0

    /** Fotoğrafta milimetre başına en az piksel; altı yuvarlak okumaya yetmez. */
    private const val MIN_SOURCE_PX_PER_MM = 4.5
    private const val MIN_SHARPNESS = 0.003
    private const val SIMILAR_SIZE = 0.55
    private const val MIN_PAPER_LEVEL = 70
    private const val MIN_CONTRAST = 50

    /** [photo]: 8 bit gri, BGR/RGB veya RGBA. Kanal sırası sonucu etkilemez. */
    fun scan(photo: Mat): ScanResult {
        val color = Mat()
        when (photo.channels()) {
            1 -> Imgproc.cvtColor(photo, color, Imgproc.COLOR_GRAY2BGR)
            4 -> Imgproc.cvtColor(photo, color, Imgproc.COLOR_RGBA2RGB)
            else -> photo.copyTo(color)
        }
        val gray = Mat()
        Imgproc.cvtColor(color, gray, Imgproc.COLOR_BGR2GRAY)
        try {
            val homography = when (val found = locate(gray)) {
                is Located.Failed -> return ScanResult.Failed(found.problem)
                is Located.Ok -> found.toMillimetres
            }

            val scale = Mat.eye(3, 3, CvType.CV_64F)
            scale.put(0, 0, PX_PER_MM)
            scale.put(1, 1, PX_PER_MM)
            val toPage = Mat()
            Core.gemm(scale, homography, 1.0, Mat(), 0.0, toPage)
            val size = Size(FormGeometry.PAGE_WIDTH * PX_PER_MM, FormGeometry.PAGE_HEIGHT * PX_PER_MM)
            val page = Mat()
            Imgproc.warpPerspective(
                color, page, toPage, size, Imgproc.INTER_LINEAR, Core.BORDER_CONSTANT, Scalar(255.0, 255.0, 255.0),
            )
            val pageGray = Mat()
            Imgproc.cvtColor(page, pageGray, Imgproc.COLOR_BGR2GRAY)

            val problem = quality(pageGray)
            val code = if (problem == null) readCode(pageGray) else null
            pageGray.release()
            if (code == null) {
                page.release()
                return ScanResult.Failed(problem ?: PageProblem.NO_CODE)
            }
            return ScanResult.Found(ScannedPage(page, DarknessMap.of(page), code))
        } finally {
            color.release()
            gray.release()
        }
    }

    private sealed interface Located {
        class Ok(val toMillimetres: Mat) : Located
        class Failed(val problem: PageProblem) : Located
    }

    private fun locate(gray: Mat): Located {
        val (found, reliable) = findMarkers(gray)
        // Gerçek köşe işaretleri birbirine yakın boydadır; küçücük "bulgular" yanlış alarmdır.
        val largest = found.values.flatten().maxOfOrNull(::side) ?: 0.0
        val markers = found.mapValues { (_, quads) -> quads.filter { side(it) >= largest * SIMILAR_SIZE } }
        val ids = FormGeometry.markers.map { it.id }
        if (ids.any { markers[it].isNullOrEmpty() }) return Located.Failed(PageProblem.CORNERS_MISSING)

        // Kadraja başka bir formun köşesi de girmiş olabilir: tutarlı tek dörtlü aranır.
        var choices = listOf(emptyList<Array<Point>>())
        for (id in ids) {
            choices = choices.flatMap { chosen -> markers.getValue(id).map { chosen + listOf(it) } }
            if (choices.size > 16) return Located.Failed(PageProblem.SEVERAL_FORMS)
        }

        val size = FormGeometry.MARKER_SIZE
        val target = MatOfPoint2f(
            *FormGeometry.markers.flatMap {
                listOf(
                    Point(it.left, it.top),
                    Point(it.left + size, it.top),
                    Point(it.left + size, it.top + size),
                    Point(it.left, it.top + size),
                )
            }.toTypedArray(),
        )

        val fits = choices.mapNotNull { chosen ->
            val source = MatOfPoint2f(*chosen.flatMap { it.asList() }.toTypedArray())
            val homography = Calib3d.findHomography(source, target)
            if (homography.empty()) return@mapNotNull null
            val mapped = MatOfPoint2f()
            Core.perspectiveTransform(source, mapped, homography)
            val error = mapped.toArray().zip(target.toArray()).maxOf { (a, b) -> hypot(a.x - b.x, a.y - b.y) }
            if (error > MAX_CORNER_ERROR) null else chosen to homography
        }
        if (fits.isEmpty()) {
            return Located.Failed(
                when {
                    // Bir köşe yalnızca toleranslı aramada "bulunduysa" büyük olasılıkla yanlış alarmdır.
                    !reliable -> PageProblem.CORNERS_MISSING
                    choices.size == 1 -> PageProblem.BENT
                    else -> PageProblem.SEVERAL_FORMS
                },
            )
        }
        if (fits.size > 1) return Located.Failed(PageProblem.SEVERAL_FORMS)

        val (corners, homography) = fits.single()
        val smallest = corners.minOf(::side)
        if (smallest / size < MIN_SOURCE_PX_PER_MM) return Located.Failed(PageProblem.TOO_SMALL)
        return Located.Ok(homography)
    }

    /** Bir işaretin ortalama kenar uzunluğu (piksel). */
    private fun side(quad: Array<Point>): Double =
        (0..3).sumOf { hypot(quad[it].x - quad[(it + 1) % 4].x, quad[it].y - quad[(it + 1) % 4].y) } / 4

    /** İşaret numarası -> görüntüde bulunan köşe dörtlüleri. */
    private class Markers(
        val quads: Map<Int, List<Array<Point>>>,
        /** Dört köşenin tümü toleranssız aramada bulundu. */
        val reliable: Boolean,
    ) {
        operator fun component1() = quads
        operator fun component2() = reliable
    }

    private fun findMarkers(gray: Mat): Markers {
        val found = HashMap<Int, MutableList<Array<Point>>>()
        fun complete() = (0..3).all { found[it]?.isNotEmpty() == true }
        var reliable = false

        // Büyük veya gürültülü fotoğrafta küçültülmüş kopya, kötü ışıkta ise toleranslı
        // arama sonuç verebilir. Yanlış eşleşmeler sonraki geometri denetimlerinde elenir.
        for ((factor, tolerant) in listOf(1.0 to false, 0.5 to false, 1.0 to true)) {
            val parameters = DetectorParameters()
            parameters.set_cornerRefinementMethod(Objdetect.CORNER_REFINE_SUBPIX)
            if (tolerant) {
                parameters.set_errorCorrectionRate(1.0)
                parameters.set_polygonalApproxAccuracyRate(0.06)
                parameters.set_maxErroneousBitsInBorderRate(0.5)
            }
            val detector = ArucoDetector(Objdetect.getPredefinedDictionary(Objdetect.DICT_4X4_50), parameters)
            val image = Mat()
            if (factor == 1.0) {
                gray.copyTo(image)
            } else {
                Imgproc.resize(gray, image, Size(), factor, factor, Imgproc.INTER_AREA)
            }
            val corners = ArrayList<Mat>()
            val ids = Mat()
            detector.detectMarkers(image, corners, ids)
            corners.forEachIndexed { index, quad ->
                val id = ids.get(index, 0)[0].toInt()
                if (id !in 0..3) return@forEachIndexed
                val points = Array(4) { corner ->
                    val value = quad.get(0, corner)
                    Point((value[0] + 0.5) / factor - 0.5, (value[1] + 0.5) / factor - 0.5)
                }
                val list = found.getOrPut(id) { mutableListOf() }
                val known = list.any { hypot(it[0].x - points[0].x, it[0].y - points[0].y) < 12 / factor }
                if (!known) list += points
            }
            corners.forEach { it.release() }
            ids.release()
            image.release()
            if (complete()) {
                reliable = !tolerant
                break
            }
        }
        return Markers(found, reliable)
    }

    private fun millimetres(left: Double, top: Double, width: Double, height: Double) = Rect(
        (left * PX_PER_MM).roundToInt(),
        (top * PX_PER_MM).roundToInt(),
        (width * PX_PER_MM).roundToInt(),
        (height * PX_PER_MM).roundToInt(),
    )

    /** Işık ve netlik denetimi; köşe işaretleri bilinen desen olduğu için ölçüt olur. */
    private fun quality(page: Mat): PageProblem? {
        var sharpness = Double.MAX_VALUE
        for (marker in FormGeometry.markers) {
            val area = millimetres(marker.left - 2, marker.top - 2, FormGeometry.MARKER_SIZE + 4, FormGeometry.MARKER_SIZE + 4)
            val crop = page.submat(area)
            val levels = ByteArray(area.width * area.height)
            crop.get(0, 0, levels)
            // En koyu ve en açık %5'lik sınırlar.
            val histogram = IntArray(256)
            levels.forEach { histogram[it.toInt() and 0xFF]++ }
            fun level(rank: Int): Int {
                var seen = 0
                return histogram.indexOfFirst { seen += it; seen > rank }
            }
            val black = level(levels.size / 20)
            val white = level(levels.size * 19 / 20)
            if (white < MIN_PAPER_LEVEL || white - black < MIN_CONTRAST) {
                crop.release()
                return PageProblem.DARK
            }
            // Yatay ve dikey ayrı ölçülür: elin titremesi tek yönde bulanıklaştırır.
            for ((dx, dy) in listOf(2 to 0, 0 to 2)) {
                val derivative = Mat()
                Imgproc.Sobel(crop, derivative, CvType.CV_32F, dx, dy, 3)
                val mean = MatOfDouble()
                val deviation = MatOfDouble()
                Core.meanStdDev(derivative, mean, deviation)
                val spread = deviation.toArray()[0]
                sharpness = minOf(sharpness, spread * spread / ((white - black) * (white - black)))
                derivative.release()
            }
            crop.release()
        }
        return if (sharpness < MIN_SHARPNESS) PageProblem.BLURRY else null
    }

    private fun readCode(page: Mat): FormCode? {
        val area = millimetres(
            FormGeometry.QR_LEFT - 3, FormGeometry.QR_TOP - 3,
            FormGeometry.QR_SIZE + 6, FormGeometry.QR_SIZE + 6,
        )
        val crop = page.submat(area).clone()
        try {
            for (factor in doubleArrayOf(1.0, 0.5, 1.5)) {
                val image = Mat()
                Imgproc.resize(crop, image, Size(), factor, factor, Imgproc.INTER_AREA)
                val pixels = ByteArray(image.cols() * image.rows())
                image.get(0, 0, pixels)
                val source = PlanarYUVLuminanceSource(
                    pixels, image.cols(), image.rows(), 0, 0, image.cols(), image.rows(), false,
                )
                image.release()
                for (binarizer in listOf(HybridBinarizer(source), GlobalHistogramBinarizer(source))) {
                    try {
                        val text = QRCodeReader()
                            .decode(BinaryBitmap(binarizer), mapOf(DecodeHintType.TRY_HARDER to true))
                            .text
                        return FormCode.decode(text)
                    } catch (e: ReaderException) {
                        // Sonraki yöntemi dene.
                    }
                }
            }
            return null
        } finally {
            crop.release()
        }
    }
}
