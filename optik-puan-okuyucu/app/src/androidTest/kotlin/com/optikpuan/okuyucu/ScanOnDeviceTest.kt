package com.optikpuan.okuyucu

import android.graphics.BitmapFactory
import android.util.Log
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import com.optikpuan.okuyucu.core.scan.AskReason
import com.optikpuan.okuyucu.core.scan.QuestionReading
import com.optikpuan.okuyucu.scan.OpenCvPhotoReader
import com.optikpuan.okuyucu.scan.PhotoRead
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

/**
 * Okuma motorunu gerçek Android'de, telefonun OpenCV kütüphanesiyle çalıştırır.
 * Fotoğraf yapaydır (core testlerindeki cihazTestiFotografi üretir).
 */
@RunWith(AndroidJUnit4::class)
class ScanOnDeviceTest {

    @Test
    fun yapayFotografBilgisayardakiGibiOkunur() {
        val instrumentation = InstrumentationRegistry.getInstrumentation()
        val bitmap = instrumentation.context.assets.open("cihaz-testi.jpg").use(BitmapFactory::decodeStream)
        val reader = OpenCvPhotoReader(instrumentation.targetContext)

        val started = System.currentTimeMillis()
        val result = reader.read(bitmap, examKey = 99, maxHalfPoints = List(10) { 20 })
        Log.i("ScanOnDeviceTest", "okuma ${System.currentTimeMillis() - started} ms")

        assertTrue("$result", result is PhotoRead.Read)
        val rows = (result as PhotoRead.Read).rows
        assertEquals(
            listOf(
                QuestionReading.Value(14),
                QuestionReading.Value(20),
                QuestionReading.Value(17),
                QuestionReading.Ask(AskReason.BLANK),
                QuestionReading.Ask(AskReason.DOUBLE),
                QuestionReading.Value(0),
                QuestionReading.Ask(AskReason.UNCLEAR),
                QuestionReading.Ask(AskReason.OVER_MAX),
                QuestionReading.Value(19),
                QuestionReading.Value(6),
            ),
            rows.map { it.reading },
        )
        assertTrue(rows.all { it.image != null })
    }
}
