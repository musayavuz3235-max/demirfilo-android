package com.optikpuan.okuyucu.ui.scan

import android.content.ActivityNotFoundException
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.annotation.StringRes
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.core.content.FileProvider
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.core.form.FormCode
import com.optikpuan.okuyucu.core.form.Points
import com.optikpuan.okuyucu.core.scan.AskReason
import com.optikpuan.okuyucu.core.scan.NumberReading
import com.optikpuan.okuyucu.core.scan.PageProblem
import com.optikpuan.okuyucu.core.scan.QuestionReading
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.data.Student
import com.optikpuan.okuyucu.scan.PhotoRead
import com.optikpuan.okuyucu.scan.PhotoReader
import com.optikpuan.okuyucu.ui.common.BackButton
import java.io.File
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

sealed interface TryState {
    data object Idle : TryState
    data object Working : TryState
    data class Problem(@StringRes val message: Int) : TryState

    /** [student]: karekoddaki veya işaretlenen numaraya karşılık gelen öğrenci. */
    class Done(
        val read: PhotoRead.Read,
        val student: Student?,
        val maxHalfPoints: List<Int>,
    ) : TryState {
        val asked = read.rows.count { it.reading is QuestionReading.Ask }

        /** Tek bir satır bile belirsizse toplam gösterilmez. */
        val total: Int? =
            if (asked > 0) null else read.rows.sumOf { (it.reading as QuestionReading.Value).halfPoints }
    }
}

class TryReadViewModel(
    private val exams: ExamRepository,
    private val school: SchoolRepository,
    private val examId: Long,
    private val reader: PhotoReader,
) : ViewModel() {
    var state by mutableStateOf<TryState>(TryState.Idle)
        private set

    fun read(uri: Uri, after: () -> Unit = {}) {
        if (state == TryState.Working) return
        state = TryState.Working
        viewModelScope.launch {
            try {
                state = evaluate(uri)
            } finally {
                after()
            }
        }
    }

    private suspend fun evaluate(uri: Uri): TryState {
        val exam = exams.exam(examId) ?: return TryState.Problem(R.string.try_read_other_exam)
        val max = exams.questions(examId).map { it.maxHalfPoints }
        return when (val result = reader.read(uri, exam.formKey, max)) {
            PhotoRead.Unopenable -> TryState.Problem(R.string.try_read_unopenable)
            PhotoRead.EngineFailed -> TryState.Problem(R.string.try_read_engine_failed)
            PhotoRead.OtherExam -> TryState.Problem(R.string.try_read_other_exam)
            PhotoRead.OldLayout -> TryState.Problem(R.string.try_read_old_layout)
            is PhotoRead.BadPage -> TryState.Problem(message(result.problem))
            is PhotoRead.Read -> {
                val students = school.observeStudents(exam.classId).first()
                val student = when (val code = result.code) {
                    // Numara da uyuşmalı; liste sonradan değiştiyse yanlış kişiye yazılmasın.
                    is FormCode.Named -> students.firstOrNull { it.id == code.studentId && it.number == code.number }
                    is FormCode.Blank -> (result.number as? NumberReading.Value)
                        ?.let { read -> students.firstOrNull { it.number == read.number } }
                }
                TryState.Done(result, student, max)
            }
        }
    }

    @StringRes
    private fun message(problem: PageProblem): Int = when (problem) {
        PageProblem.CORNERS_MISSING -> R.string.page_corners_missing
        PageProblem.SEVERAL_FORMS -> R.string.page_several_forms
        PageProblem.TOO_SMALL -> R.string.page_too_small
        PageProblem.DARK -> R.string.page_dark
        PageProblem.BLURRY -> R.string.page_blurry
        PageProblem.BENT -> R.string.page_bent
        PageProblem.NO_CODE -> R.string.page_no_code
    }
}

@StringRes
private fun message(reason: AskReason): Int = when (reason) {
    AskReason.BLANK -> R.string.ask_blank
    AskReason.TENS_BLANK -> R.string.ask_tens_blank
    AskReason.UNITS_BLANK -> R.string.ask_units_blank
    AskReason.DOUBLE -> R.string.ask_double
    AskReason.UNCLEAR -> R.string.ask_unclear
    AskReason.OVER_MAX -> R.string.ask_over_max
    AskReason.NOT_VISIBLE -> R.string.ask_not_visible
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun TryReadScreen(viewModel: TryReadViewModel, onBack: () -> Unit) {
    val context = LocalContext.current
    var deviceProblem by remember { mutableStateOf<Int?>(null) }
    val photo = remember { File(context.cacheDir, "scan/photo.jpg") }

    val camera = rememberLauncherForActivityResult(ActivityResultContracts.TakePicture()) { taken ->
        // Fotoğraf yalnızca okumak için tutulur, sonra silinir.
        if (taken) viewModel.read(Uri.fromFile(photo)) { photo.delete() } else photo.delete()
    }
    val gallery = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
        if (uri != null) viewModel.read(uri)
    }

    fun launch(@StringRes missing: Int, action: () -> Unit) {
        deviceProblem = null
        try {
            action()
        } catch (e: ActivityNotFoundException) {
            deviceProblem = missing
        }
    }

    val state = viewModel.state
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(stringResource(R.string.try_read)) },
                navigationIcon = { BackButton(onBack) },
            )
        },
    ) { padding ->
        LazyColumn(Modifier.fillMaxSize().padding(padding)) {
            item {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(stringResource(R.string.try_read_intro))
                    Button(
                        onClick = {
                            launch(R.string.try_read_no_camera) {
                                photo.parentFile?.mkdirs()
                                camera.launch(
                                    FileProvider.getUriForFile(context, "${context.packageName}.files", photo),
                                )
                            }
                        },
                        enabled = state != TryState.Working,
                        modifier = Modifier.fillMaxWidth(),
                    ) { Text(stringResource(R.string.try_read_camera)) }
                    OutlinedButton(
                        onClick = {
                            launch(R.string.no_file_picker) {
                                gallery.launch(
                                    PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly),
                                )
                            }
                        },
                        enabled = state != TryState.Working,
                        modifier = Modifier.fillMaxWidth(),
                    ) { Text(stringResource(R.string.try_read_gallery)) }

                    deviceProblem?.let { Text(stringResource(it), color = MaterialTheme.colorScheme.error) }
                    when (state) {
                        TryState.Working -> {
                            CircularProgressIndicator()
                            Text(stringResource(R.string.try_read_working))
                        }

                        is TryState.Problem -> Text(
                            stringResource(state.message),
                            color = MaterialTheme.colorScheme.error,
                            style = MaterialTheme.typography.titleMedium,
                        )

                        is TryState.Done -> Summary(state)
                        TryState.Idle -> Unit
                    }
                }
            }
            if (state is TryState.Done) {
                itemsIndexed(state.read.rows) { index, row ->
                    HorizontalDivider()
                    Column(Modifier.padding(horizontal = 16.dp, vertical = 8.dp)) {
                        when (val reading = row.reading) {
                            is QuestionReading.Value -> Text(
                                stringResource(
                                    R.string.read_row,
                                    index + 1,
                                    Points.format(reading.halfPoints),
                                    Points.format(state.maxHalfPoints[index]),
                                ),
                                style = MaterialTheme.typography.titleMedium,
                            )

                            is QuestionReading.Ask -> Text(
                                stringResource(R.string.read_row_ask, index + 1, stringResource(message(reading.reason))),
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.error,
                            )
                        }
                        row.image?.let {
                            Image(
                                it.asImageBitmap(),
                                contentDescription = null,
                                contentScale = ContentScale.FillWidth,
                                modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Summary(done: TryState.Done) {
    val student = done.student
    val number = done.read.number
    val heading = MaterialTheme.typography.titleLarge
    when {
        number == null && student != null ->
            Text(stringResource(R.string.read_student, student.number, student.fullName), style = heading)

        number == null ->
            Text(stringResource(R.string.read_unknown_student), color = MaterialTheme.colorScheme.error)

        number is NumberReading.Value && student != null ->
            Text(stringResource(R.string.read_number_match, student.number, student.fullName))

        number is NumberReading.Value -> Text(
            stringResource(R.string.read_number_no_match, number.number),
            color = MaterialTheme.colorScheme.error,
        )

        number is NumberReading.Ask -> Text(
            stringResource(R.string.read_number_ask, stringResource(message(number.reason))),
            color = MaterialTheme.colorScheme.error,
        )
    }
    done.read.numberImage?.let {
        Image(
            it.asImageBitmap(),
            contentDescription = null,
            contentScale = ContentScale.FillWidth,
            modifier = Modifier.fillMaxWidth(),
        )
    }
    val total = done.total
    Text(
        if (total != null) {
            stringResource(R.string.read_total, Points.format(total))
        } else {
            stringResource(R.string.read_total_pending, done.asked)
        },
        style = heading,
    )
}
