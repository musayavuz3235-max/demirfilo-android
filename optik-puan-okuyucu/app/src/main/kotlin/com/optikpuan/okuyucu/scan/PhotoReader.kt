package com.optikpuan.okuyucu.scan

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.util.Log
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.scan.Area
import com.optikpuan.okuyucu.core.scan.FormReader
import com.optikpuan.okuyucu.core.scan.NumberReading
import com.optikpuan.okuyucu.core.scan.PageProblem
import com.optikpuan.okuyucu.core.scan.PageScanner
import com.optikpuan.okuyucu.core.scan.QuestionReading
import com.optikpuan.okuyucu.core.scan.ScanResult
import com.optikpuan.okuyucu.core.scan.ScannedPage
import java.io.IOException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.opencv.android.OpenCVLoader
import org.opencv.android.Utils
import org.opencv.core.Core
import org.opencv.core.Mat
import org.opencv.core.Rect

/** Fotoğraftan çıkan sonuç; veritabanından bağımsızdır. */
sealed interface PhotoRead {
    data object Unopenable : PhotoRead
    data object EngineFailed : PhotoRead
    data class BadPage(val problem: PageProblem) : PhotoRead

    /** Karekod başka bir sınavı gösteriyor. */
    data object OtherExam : PhotoRead

    /** Form basıldıktan sonra sınavın puanları değişmiş. */
    data object OldLayout : PhotoRead

    class Row(val reading: QuestionReading, val image: Bitmap?)

    /** [number] yalnızca boş formda dolu olur. */
    class Read(
        val code: FormCode,
        val rows: List<Row>,
        val number: NumberReading?,
        val numberImage: Bitmap?,
    ) : PhotoRead
}

fun interface PhotoReader {
    suspend fun read(uri: Uri, examKey: Long, maxHalfPoints: List<Int>): PhotoRead
}

class OpenCvPhotoReader(private val context: Context) : PhotoReader {

    override suspend fun read(uri: Uri, examKey: Long, maxHalfPoints: List<Int>): PhotoRead =
        withContext(Dispatchers.Default) {
            val bitmap = load(uri) ?: return@withContext PhotoRead.Unopenable
            try {
                read(bitmap, examKey, maxHalfPoints)
            } catch (e: Exception) {
                Log.e(TAG, "Okuma başarısız", e)
                PhotoRead.EngineFailed
            } finally {
                bitmap.recycle()
            }
        }

    fun read(bitmap: Bitmap, examKey: Long, maxHalfPoints: List<Int>): PhotoRead {
        if (!OpenCVLoader.initLocal()) return PhotoRead.EngineFailed
        val photo = Mat()
        Utils.bitmapToMat(bitmap, photo)
        val result = try {
            PageScanner.scan(photo)
        } finally {
            photo.release()
        }
        return when (result) {
            is ScanResult.Failed -> PhotoRead.BadPage(result.problem)
            is ScanResult.Found -> result.page.use { page ->
                when {
                    page.code.examKey != examKey -> PhotoRead.OtherExam
                    page.code.layoutHash != FormCode.layoutHash(maxHalfPoints) -> PhotoRead.OldLayout
                    else -> readPage(page, maxHalfPoints)
                }
            }
        }
    }

    private fun readPage(page: ScannedPage, maxHalfPoints: List<Int>): PhotoRead.Read {
        val rows = FormReader.readScores(page, maxHalfPoints).mapIndexed { q, reading ->
            PhotoRead.Row(reading, crop(page, FormReader.rowAreas(q, page.code, maxHalfPoints)))
        }
        val digits = FormReader.numberDigits(page.code)
        return PhotoRead.Read(
            code = page.code,
            rows = rows,
            number = digits?.let { FormReader.readNumber(page) },
            numberImage = digits?.let { crop(page, listOf(FormReader.numberArea(it))) },
        )
    }

    /** Aynı yükseklikteki parçaları yan yana tek resim yapar. */
    private fun crop(page: ScannedPage, areas: List<Area>): Bitmap {
        val parts = areas.map { page.image.submat(Rect(it.left, it.top, it.width, it.height)) }
        val joined = Mat()
        Core.hconcat(parts, joined)
        val bitmap = Bitmap.createBitmap(joined.cols(), joined.rows(), Bitmap.Config.ARGB_8888)
        Utils.matToBitmap(joined, bitmap)
        joined.release()
        parts.forEach { it.release() }
        return bitmap
    }

    /** Bellek taşmasın diye yalnızca çok büyük (50 MP) fotoğraflar küçültülür. */
    private fun load(uri: Uri): Bitmap? = try {
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        context.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, bounds) }
        var sample = 1
        while (maxOf(bounds.outWidth, bounds.outHeight) / sample > MAX_SIDE) sample *= 2
        val options = BitmapFactory.Options().apply {
            inSampleSize = sample
            inPreferredConfig = Bitmap.Config.ARGB_8888
        }
        context.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, options) }
    } catch (e: IOException) {
        null
    } catch (e: SecurityException) {
        null
    } catch (e: OutOfMemoryError) {
        null
    }

    private companion object {
        const val TAG = "PhotoReader"
        const val MAX_SIDE = 4200
    }
}
