package com.optikpuan.okuyucu

import android.app.Activity
import android.content.Intent
import android.net.Uri
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onAllNodesWithText
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.test.performTextReplacement
import com.github.takahirom.roborazzi.ExperimentalRoborazziApi
import com.github.takahirom.roborazzi.captureScreenRoboImage
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode

/** Uygulamayı gerçek ekranlarıyla (cihaz olmadan) baştan sona dolaşır. */
@OptIn(ExperimentalRoborazziApi::class)
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [36], qualifiers = "tr-rTR-w320dp-h720dp-xhdpi")
// 320 dp bilerek: Robolectric daha geniş ekranda yazı alanlı pencerelerde takılıyor.
class AppFlowTest {

    @get:Rule
    val compose = createAndroidComposeRule<MainActivity>()

    private fun waitFor(text: String) {
        compose.waitUntil(10_000) {
            compose.onAllNodesWithText(text, substring = true).fetchSemanticsNodes().isNotEmpty()
        }
    }

    /** Kayıt arka planda yapılır; pencere kapanmadan devam edilmemeli. */
    private fun waitDialogClosed() {
        compose.waitUntil(10_000) { compose.onAllNodes(isDialog()).fetchSemanticsNodes().isEmpty() }
    }

    private fun click(text: String) = compose.onNode(hasText(text) and hasClickAction()).performClick()

    private fun field(label: String) = compose.onNode(hasSetTextAction() and hasText(label))

    private fun shot(name: String) {
        compose.waitForIdle()
        captureScreenRoboImage("build/screenshots/$name.png")
    }

    private fun addClass(name: String) {
        compose.onNodeWithContentDescription("Sınıf ekle").performClick()
        field("Sınıf adı (ör. 10-A)").performTextInput(name)
        click("Kaydet")
    }

    private fun addStudent(number: String, name: String) {
        compose.onNodeWithContentDescription("Öğrenci ekle").performClick()
        field("Okul numarası").performTextInput(number)
        field("Ad soyad").performTextInput(name)
        click("Kaydet")
    }

    private fun addStudentAndClose(number: String, name: String) {
        addStudent(number, name)
        waitDialogClosed()
    }

    @Test
    fun sinifVeOgrenciEkleDuzenleSil() {
        waitFor("Henüz sınıf yok")
        shot("01_bos")

        addClass("10-A")
        waitDialogClosed()
        waitFor("0 öğrenci")

        // Aynı ad (Türkçe büyük/küçük harf farkıyla) ikinci kez eklenemez.
        addClass("10-a")
        waitFor("adında bir sınıf zaten var")
        shot("02_ayni_sinif")
        click("Vazgeç")

        click("10-A")
        waitFor("Bu sınıfta öğrenci yok")
        shot("03_bos_sinif")

        addStudentAndClose("214", "Ayşe Şimşek")
        waitFor("Ayşe Şimşek")
        addStudentAndClose("37", "İlker Çağlar")
        waitFor("2 öğrenci")

        addStudent("214", "Başka Biri")
        waitFor("Bu numara zaten kayıtlı: Ayşe Şimşek")
        shot("04_ayni_numara")
        click("Vazgeç")
        shot("05_liste")

        click("İlker Çağlar")
        field("Ad soyad").performTextReplacement("İlker Çağlayan")
        click("Kaydet")
        waitDialogClosed()
        waitFor("İlker Çağlayan")

        click("İlker Çağlayan")
        click("Öğrenciyi sil")
        waitFor("silinsin mi?")
        click("Sil")
        waitFor("1 öğrenci")

        compose.onNodeWithContentDescription("Geri").performClick()
        waitFor("1 öğrenci")
        compose.onNodeWithContentDescription("Diğer işlemler").performClick()
        click("Sınıfı sil")
        waitFor("Geri alınamaz")
        shot("06_sinif_silme")
        click("Sil")
        waitFor("Henüz sınıf yok")
    }

    @Test
    fun sinavTanimlaVeFormUret() {
        compose.onNode(hasText("Sınavlar") and hasClickAction()).performClick()
        waitFor("Henüz sınav yok")
        compose.onNodeWithContentDescription("Sınav ekle").performClick()
        waitFor("Sınav eklemeden önce")
        click("Tamam")

        compose.onNode(hasText("Sınıflar") and hasClickAction()).performClick()
        addClass("10-A")
        waitDialogClosed()
        waitFor("0 öğrenci")
        click("10-A")
        addStudentAndClose("214", "Ayşe Şimşek")
        compose.onNodeWithContentDescription("Geri").performClick()
        waitFor("1 öğrenci")

        compose.onNode(hasText("Sınavlar") and hasClickAction()).performClick()
        waitFor("Henüz sınav yok")
        compose.onNodeWithContentDescription("Sınav ekle").performClick()
        waitFor("Toplam: 100 puan")
        field("Sınav adı (ör. 1. Dönem 2. Yazılı)").performTextInput("1. Yazılı")
        repeat(8) { compose.onNodeWithContentDescription("Soru sayısını azalt").performClick() }
        waitFor("Toplam: 20 puan")
        field("Hepsine aynı puan").performTextInput("7,5")
        click("Uygula")
        waitFor("Toplam: 15 puan")
        shot("09_sinav_duzenle")

        // Geçersiz puanla kaydedilemez.
        compose.onAllNodes(hasSetTextAction() and hasText("7,5"))[1].performTextReplacement("0")
        compose.onNode(hasText("Kaydet") and hasClickAction()).assertIsNotEnabled()
        compose.onAllNodes(hasSetTextAction() and hasText("0"))[0].performTextReplacement("10")
        waitFor("Toplam: 17,5 puan")
        click("Kaydet")

        waitFor("Boş yedek form")
        waitFor("2 soru · 17,5 puan")
        shot("10_sinav_ayrinti")
        // PDF üretimi burada denenemez (Robolectric PdfDocument'i desteklemiyor).

        compose.onNodeWithContentDescription("Geri").performClick()
        waitFor("10-A · ")
        shot("12_sinav_listesi")
    }

    @Test
    fun exceldenAktar() {
        addClass("10-A")
        waitDialogClosed()
        waitFor("0 öğrenci")
        click("10-A")
        waitFor("Bu sınıfta öğrenci yok")
        // Aynı numara, eski yazımla: aktarım adı güncellemeli.
        addStudentAndClose("214", "Ayşe Simsek")
        waitFor("1 öğrenci")

        compose.onNodeWithContentDescription("Excel/CSV'den aktar").performClick()
        val uri = Uri.parse("content://test/sinif_listesi.xlsx")
        val bytes = javaClass.classLoader!!.getResourceAsStream("sinif_listesi.xlsx")!!.readBytes()
        compose.activityRule.scenario.onActivity { activity ->
            shadowOf(activity.contentResolver).registerInputStream(uri, bytes.inputStream())
            val request = shadowOf(activity).nextStartedActivityForResult
            shadowOf(activity).receiveResult(
                request.intent,
                Activity.RESULT_OK,
                Intent().setData(uri),
            )
        }

        waitFor("2 yeni · 1 güncellenecek · 0 zaten kayıtlı")
        waitFor("Güncellenecek (şimdiki: Ayşe Simsek)")
        waitFor("Aktarılmayacak satırlar (1)")
        shot("07_aktarma_onizleme")

        click("Aktar (3 öğrenci)")
        waitFor("2 öğrenci eklendi, 1 öğrenci güncellendi.")
        click("Tamam")
        waitFor("3 öğrenci")
        waitFor("AYŞE ŞİMŞEK")
        compose.onNodeWithText("IŞIL NUR ÖZTÜRK").assertExists()
        shot("08_aktarma_sonrasi")
    }
}
