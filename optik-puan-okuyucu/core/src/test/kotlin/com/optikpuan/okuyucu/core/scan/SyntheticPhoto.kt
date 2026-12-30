package com.optikpuan.okuyucu.core.scan

import com.optikpuan.okuyucu.core.form.FormExam
import com.optikpuan.okuyucu.core.form.FormPage
import com.optikpuan.okuyucu.core.form.FormTarget
import com.optikpuan.okuyucu.core.form.renderForm
import com.optikpuan.okuyucu.core.form.toMat
import java.util.Random
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import org.opencv.core.Core
import org.opencv.core.CvType
import org.opencv.core.Mat
import org.opencv.core.MatOfByte
import org.opencv.core.MatOfInt
import org.opencv.core.MatOfPoint
import org.opencv.core.MatOfPoint2f
import org.opencv.core.Point
import org.opencv.core.Scalar
import org.opencv.core.Size
import org.opencv.imgcodecs.Imgcodecs
import org.opencv.imgproc.Imgproc

/** İşaret türleri. Sayfa 10 piksel/mm olarak çizilir. */
enum class Style {
    BLACK_PEN, BLUE_PEN, RED_PEN, PENCIL,

    // Kesin olmayan işaretler: okuyucu bunlarda mutlaka sormalı.
    FAINT, HALF_FILLED, CROSS, TICK, CIRCLED, SCRIBBLE, DOT,

    /** Silginin bıraktığı hafif iz: sorulabilir de, yok sayılabilir de. */
    SMUDGE,
}

val SOLID_STYLES = listOf(Style.BLACK_PEN, Style.BLUE_PEN, Style.RED_PEN, Style.PENCIL)
val DOUBTFUL_STYLES =
    listOf(Style.FAINT, Style.HALF_FILLED, Style.CROSS, Style.TICK, Style.CIRCLED, Style.SCRIBBLE, Style.DOT)

private const val PPM = 10.0

private fun Random.between(from: Double, to: Double) = from + nextDouble() * (to - from)

class Sheet(exam: FormExam, target: FormTarget, private val random: Random) {
    val page: Mat

    init {
        val gray = renderForm(FormPage.build(exam, target), PPM).toMat()
        page = Mat()
        Imgproc.cvtColor(gray, page, Imgproc.COLOR_GRAY2BGR)
        gray.release()
    }

    private fun ink(style: Style): Scalar = when (style) {
        Style.BLUE_PEN -> Scalar(random.between(110.0, 170.0), random.between(40.0, 70.0), random.between(20.0, 50.0))
        Style.RED_PEN -> Scalar(random.between(40.0, 80.0), random.between(30.0, 60.0), random.between(180.0, 225.0))
        Style.PENCIL -> random.between(70.0, 115.0).let { Scalar(it, it, it) }
        else -> random.between(15.0, 50.0).let { Scalar(it, it, it) }
    }

    private fun blob(cx: Double, cy: Double, radius: Double, color: Scalar, from: Double = 0.0, turn: Double = 2 * PI) {
        val points = (0..24).map {
            val angle = from + turn * it / 24
            val r = radius * random.between(0.92, 1.1)
            Point((cx + cos(angle) * r) * PPM, (cy + sin(angle) * r) * PPM)
        }
        Imgproc.fillPoly(page, listOf(MatOfPoint(*points.toTypedArray())), color, Imgproc.LINE_AA)
    }

    private fun line(x0: Double, y0: Double, x1: Double, y1: Double, color: Scalar, width: Double) {
        Imgproc.line(
            page, Point(x0 * PPM, y0 * PPM), Point(x1 * PPM, y1 * PPM), color,
            max(1, (width * PPM).toInt()), Imgproc.LINE_AA,
        )
    }

    fun mark(x: Double, y: Double, style: Style) {
        val cx = x + random.between(-0.3, 0.3)
        val cy = y + random.between(-0.3, 0.3)
        val color = ink(style)
        when (style) {
            Style.BLACK_PEN, Style.BLUE_PEN, Style.RED_PEN, Style.PENCIL -> {
                // Halkayı tam doldurmayan küçükçe dolgular da geçerli sayılmalı.
                blob(cx, cy, random.between(2.05, 2.75), color)
                // Doldururken arada kalan açık çizgiler.
                repeat(random.nextInt(4)) {
                    val dy = random.between(-1.6, 1.6)
                    val light = Scalar(color.`val`[0] + 60, color.`val`[1] + 60, color.`val`[2] + 60)
                    line(cx - 1.2, cy + dy, cx + 1.2, cy + dy + random.between(-0.6, 0.6), light, 0.2)
                }
            }

            Style.DOT -> blob(cx, cy, random.between(0.9, 1.3), color)
            Style.FAINT -> random.between(165.0, 195.0).let { blob(cx, cy, random.between(2.1, 2.6), Scalar(it, it, it)) }
            Style.SMUDGE -> random.between(232.0, 240.0).let { blob(cx, cy, random.between(1.8, 2.4), Scalar(it, it, it)) }
            Style.HALF_FILLED -> blob(cx, cy, random.between(2.3, 2.6), color, random.between(0.0, 2 * PI), PI)
            Style.CROSS -> {
                val r = random.between(1.9, 3.0)
                line(cx - r, cy - r, cx + r, cy + r, color, random.between(0.4, 0.6))
                line(cx - r, cy + r, cx + r, cy - r, color, random.between(0.4, 0.6))
            }

            Style.TICK -> {
                val w = random.between(0.45, 0.65)
                line(cx - 1.8, cy, cx - 0.5, cy + 1.6, color, w)
                line(cx - 0.5, cy + 1.6, cx + 2.6, cy - 2.2, color, w)
            }

            Style.CIRCLED -> Imgproc.circle(
                page, Point(cx * PPM, cy * PPM), (random.between(3.25, 3.7) * PPM).toInt(), color,
                (random.between(0.45, 0.65) * PPM).toInt(), Imgproc.LINE_AA,
            )

            Style.SCRIBBLE -> {
                var px = cx - 2.0
                var py = cy
                repeat(9) {
                    val nx = cx + random.between(-2.2, 2.2)
                    val ny = cy + random.between(-2.2, 2.2)
                    line(px, py, nx, ny, color, 0.4)
                    px = nx
                    py = ny
                }
            }
        }
    }

    fun release() = page.release()
}

/** Fotoğraf çekim koşulları. */
data class Conditions(
    val rotation: Double = 0.0,
    val perspective: Double = 0.0,
    /** Sayfanın karenin ne kadarını kapladığı. */
    val coverage: Double = 0.9,
    val longSide: Int = 2800,
    val brightness: Double = 1.0,
    val gradient: Double = 1.0,
    val shadow: Double = 1.0,
    val shadowSoftness: Double = 10.0,
    val blur: Double = 0.0,
    val motion: Int = 0,
    val noise: Double = 0.0,
    val jpeg: Int = 92,
    /** Kâğıdın ortasındaki kıvrılma, mm. */
    val curl: Double = 0.0,
) {
    companion object {
        /** Masadaki kâğıda, normal ışıkta, makul bir dikkatle çekilmiş fotoğraf. */
        fun ordinary(random: Random) = Conditions(
            rotation = random.nextInt(4) * 90 + random.between(-10.0, 10.0),
            perspective = random.between(0.0, 0.05),
            coverage = random.between(0.75, 0.95),
            longSide = 2400 + random.nextInt(900),
            brightness = random.between(0.7, 1.0),
            gradient = random.between(0.75, 1.0),
            shadow = random.between(0.6, 1.0),
            shadowSoftness = random.between(3.0, 40.0),
            blur = random.between(0.0, 1.0),
            noise = random.between(0.0, 3.0),
            jpeg = 75 + random.nextInt(20),
            curl = random.between(0.0, 0.8),
        )

        /** Bilerek kötü: bunlarda okuyamamak serbest, yanlış okumak değil. */
        fun harsh(random: Random) = Conditions(
            rotation = random.between(0.0, 360.0),
            perspective = random.between(0.0, 0.14),
            coverage = random.between(0.55, 0.98),
            longSide = 1600 + random.nextInt(1700),
            brightness = random.between(0.4, 1.0),
            gradient = random.between(0.45, 1.0),
            shadow = random.between(0.3, 1.0),
            shadowSoftness = random.between(0.0, 30.0),
            blur = random.between(0.0, 3.5),
            motion = if (random.nextInt(3) == 0) 3 + random.nextInt(14) else 0,
            noise = random.between(0.0, 9.0),
            jpeg = 40 + random.nextInt(55),
            curl = if (random.nextBoolean()) random.between(0.0, 7.0) else 0.0,
        )
    }
}

/** Sayfayı verilen koşullarda bir masada fotoğraflanmış gibi yapar. */
fun photograph(sheet: Mat, c: Conditions, random: Random): Mat {
    Core.setRNGSeed(random.nextInt())
    val flat = if (c.curl > 0) curl(sheet, c.curl, random) else sheet.clone()

    val portrait = abs(cos(c.rotation * PI / 180)) > 0.707
    val short = c.longSide * 3 / 4
    val width = if (portrait) short else c.longSide
    val height = if (portrait) c.longSide else short

    val pw = flat.cols().toDouble()
    val ph = flat.rows().toDouble()
    val source = listOf(Point(0.0, 0.0), Point(pw, 0.0), Point(pw, ph), Point(0.0, ph))
    val jitter = c.perspective * pw
    val angle = c.rotation * PI / 180
    val turned = source.map {
        val x = it.x - pw / 2 + random.between(-jitter, jitter)
        val y = it.y - ph / 2 + random.between(-jitter, jitter)
        Point(x * cos(angle) - y * sin(angle), x * sin(angle) + y * cos(angle))
    }
    val minX = turned.minOf { it.x }
    val maxX = turned.maxOf { it.x }
    val minY = turned.minOf { it.y }
    val maxY = turned.maxOf { it.y }
    val scale = min(width / (maxX - minX), height / (maxY - minY)) * c.coverage
    val slackX = width - (maxX - minX) * scale
    val slackY = height - (maxY - minY) * scale
    val left = random.between(0.1, 0.9) * slackX
    val top = random.between(0.1, 0.9) * slackY
    val target = turned.map { Point((it.x - minX) * scale + left, (it.y - minY) * scale + top) }

    val desk = random.between(40.0, 200.0)
    val photo = Mat(height, width, CvType.CV_8UC3, Scalar(desk * 0.7, desk * 0.85, desk))
    repeat(40) {
        Imgproc.line(
            photo,
            Point(random.between(0.0, width.toDouble()), random.between(0.0, height.toDouble())),
            Point(random.between(0.0, width.toDouble()), random.between(0.0, height.toDouble())),
            Scalar(desk * random.between(0.4, 1.2), desk * 0.8, desk * 0.9), 1 + random.nextInt(12),
        )
    }
    val smooth = Mat()
    // Küçültürken örtüşme olmasın diye hafif ön yumuşatma.
    Imgproc.GaussianBlur(flat, smooth, Size(0.0, 0.0), max(0.3, 0.35 / scale))
    val transform = Imgproc.getPerspectiveTransform(
        MatOfPoint2f(*source.toTypedArray()),
        MatOfPoint2f(*target.toTypedArray()),
    )
    Imgproc.warpPerspective(smooth, photo, transform, photo.size(), Imgproc.INTER_LINEAR, Core.BORDER_TRANSPARENT)
    smooth.release()
    flat.release()

    light(photo, c, random)
    if (c.blur > 0.05) Imgproc.GaussianBlur(photo, photo, Size(0.0, 0.0), c.blur)
    if (c.motion > 1) {
        val kernel = Mat.zeros(c.motion, c.motion, CvType.CV_32F)
        val direction = random.between(0.0, PI)
        val half = (c.motion - 1) / 2.0
        Imgproc.line(
            kernel,
            Point(half - cos(direction) * half, half - sin(direction) * half),
            Point(half + cos(direction) * half, half + sin(direction) * half),
            Scalar(1.0),
        )
        Core.multiply(kernel, Scalar(1.0 / Core.sumElems(kernel).`val`[0]), kernel)
        Imgproc.filter2D(photo, photo, -1, kernel)
        kernel.release()
    }
    if (c.noise > 0.1) {
        val wide = Mat()
        photo.convertTo(wide, CvType.CV_16SC3)
        val noise = Mat(wide.size(), wide.type())
        Core.randn(noise, 0.0, c.noise)
        // Üç kanalın da gürültülü olması için.
        Core.add(wide, noise, wide)
        wide.convertTo(photo, CvType.CV_8UC3)
        wide.release()
        noise.release()
    }
    val buffer = MatOfByte()
    Imgcodecs.imencode(".jpg", photo, buffer, MatOfInt(Imgcodecs.IMWRITE_JPEG_QUALITY, c.jpeg))
    photo.release()
    val decoded = Imgcodecs.imdecode(buffer, Imgcodecs.IMREAD_COLOR)
    buffer.release()
    return decoded
}

/** Kâğıdın ortası kalkık veya dalgalı. */
private fun curl(sheet: Mat, amplitude: Double, random: Random): Mat {
    val waves = 1 + random.nextInt(2)
    val directionX = random.between(-1.0, 1.0)
    val directionY = random.between(-1.0, 1.0)
    val norm = hypot(directionX, directionY).coerceAtLeast(0.1)
    val width = sheet.cols()
    val height = sheet.rows()
    val across = DoubleArray(width) { sin(PI * it / (width - 1) * waves) }
    val mapX = Mat(height, width, CvType.CV_32F)
    val mapY = Mat(height, width, CvType.CV_32F)
    val rowX = FloatArray(width)
    val rowY = FloatArray(width)
    for (y in 0 until height) {
        val down = sin(PI * y / (height - 1)) * amplitude * PPM / norm
        for (x in 0 until width) {
            val bump = across[x] * down
            rowX[x] = (x + bump * directionX).toFloat()
            rowY[x] = (y + bump * directionY).toFloat()
        }
        mapX.put(y, 0, rowX)
        mapY.put(y, 0, rowY)
    }
    val result = Mat()
    Imgproc.remap(sheet, result, mapX, mapY, Imgproc.INTER_LINEAR, Core.BORDER_REPLICATE)
    mapX.release()
    mapY.release()
    return result
}

/** Ortam ışığı, sıcak lamba rengi, yönlü ışık ve sert kenarlı gölge. */
private fun light(photo: Mat, c: Conditions, random: Random) {
    val small = 64
    val gradient = Mat(small, small, CvType.CV_32F)
    val direction = random.between(0.0, 2 * PI)
    for (row in 0 until small) {
        for (column in 0 until small) {
            val along = ((column.toDouble() / small - 0.5) * cos(direction) +
                (row.toDouble() / small - 0.5) * sin(direction)) + 0.5
            val value = c.brightness * (c.gradient + (1 - c.gradient) * along.coerceIn(0.0, 1.0))
            gradient.put(row, column, floatArrayOf(value.toFloat()))
        }
    }
    val field = Mat()
    Imgproc.resize(gradient, field, photo.size(), 0.0, 0.0, Imgproc.INTER_LINEAR)
    gradient.release()

    if (c.shadow < 0.99) {
        val shade = Mat(photo.size(), CvType.CV_32F, Scalar(1.0))
        val w = photo.cols().toDouble()
        val h = photo.rows().toDouble()
        // Kareyi kesen rastgele bir yarım düzlem: telefonun veya elin gölgesi.
        val cx = random.between(0.2, 0.8) * w
        val cy = random.between(0.2, 0.8) * h
        val a = random.between(0.0, 2 * PI)
        val far = hypot(w, h)
        val points = listOf(0.0 to -1.0, 0.0 to 1.0, 1.0 to 1.0, 1.0 to -1.0).map { (out, along) ->
            Point(
                cx + cos(a) * far * out - sin(a) * far * along,
                cy + sin(a) * far * out + cos(a) * far * along,
            )
        }
        Imgproc.fillPoly(shade, listOf(MatOfPoint(*points.toTypedArray())), Scalar(c.shadow))
        if (c.shadowSoftness > 0.5) Imgproc.GaussianBlur(shade, shade, Size(0.0, 0.0), c.shadowSoftness)
        Core.multiply(field, shade, field)
        shade.release()
    }

    val warmth = random.between(0.0, 0.2)
    val channels = ArrayList<Mat>()
    Core.split(photo, channels)
    val tint = doubleArrayOf(1 - warmth, 1 - warmth / 3, 1.0)
    for (i in 0..2) {
        val wide = Mat()
        channels[i].convertTo(wide, CvType.CV_32F, tint[i])
        Core.multiply(wide, field, wide)
        wide.convertTo(channels[i], CvType.CV_8U)
        wide.release()
    }
    Core.merge(channels, photo)
    channels.forEach { it.release() }
    field.release()
}
