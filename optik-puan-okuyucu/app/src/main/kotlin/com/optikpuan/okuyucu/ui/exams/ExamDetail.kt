package com.optikpuan.okuyucu.ui.exams

import android.content.ActivityNotFoundException
import android.util.Log
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ListItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.core.form.FormExam
import com.optikpuan.okuyucu.core.form.FormPage
import com.optikpuan.okuyucu.core.form.FormTarget
import com.optikpuan.okuyucu.core.form.Points
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.data.Student
import com.optikpuan.okuyucu.pdf.FormPdf
import com.optikpuan.okuyucu.pdf.PdfActions
import com.optikpuan.okuyucu.ui.common.BackButton
import com.optikpuan.okuyucu.ui.common.ConfirmDeleteDialog
import com.optikpuan.okuyucu.ui.common.OverflowMenu
import com.optikpuan.okuyucu.ui.common.formatDate
import java.io.File
import kotlin.coroutines.cancellation.CancellationException
import kotlinx.coroutines.CoroutineDispatcher
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

data class ExamInfo(
    val exam: FormExam,
    val students: List<Student>,
)

/** Üretilmiş, yazdırılmayı bekleyen PDF. */
data class ReadyForm(val file: File, val pageCount: Int)

@OptIn(ExperimentalCoroutinesApi::class)
class ExamDetailViewModel(
    private val exams: ExamRepository,
    school: SchoolRepository,
    val examId: Long,
    private val formsDir: File,
    private val worker: CoroutineDispatcher = Dispatchers.Default,
) : ViewModel() {

    val info = exams.observeExam(examId).flatMapLatest { exam ->
        if (exam == null) {
            flowOf(null)
        } else {
            combine(
                exams.observeQuestions(examId),
                school.observeClass(exam.classId),
                school.observeStudents(exam.classId),
            ) { questions, schoolClass, students ->
                if (questions.isEmpty()) {
                    null
                } else {
                    ExamInfo(
                        FormExam(
                            key = exam.formKey,
                            name = exam.name,
                            dateText = formatDate(exam.dateEpochDay),
                            className = schoolClass?.name.orEmpty(),
                            maxHalfPoints = questions.map { it.maxHalfPoints },
                        ),
                        students,
                    )
                }
            }
        }
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    var busy by mutableStateOf(false)
        private set
    var ready by mutableStateOf<ReadyForm?>(null)
        private set
    var failed by mutableStateOf(false)
        private set

    fun printClass() {
        val current = info.value ?: return
        generate(
            current,
            current.students.map { FormTarget.Student(it.id, it.number, it.fullName) },
            "${current.exam.name} - ${current.exam.className}",
        )
    }

    fun printStudent(student: Student) {
        val current = info.value ?: return
        generate(
            current,
            listOf(FormTarget.Student(student.id, student.number, student.fullName)),
            "${current.exam.name} - ${student.number} ${student.fullName}",
        )
    }

    fun printBlank(label: String) {
        val current = info.value ?: return
        val digits = FormPage.numberDigitsFor(current.students.maxOfOrNull { it.number } ?: 0)
        generate(current, listOf(FormTarget.Blank(digits)), "${current.exam.name} - $label")
    }

    fun dismiss() {
        ready = null
        failed = false
    }

    fun delete(onDeleted: () -> Unit) {
        viewModelScope.launch {
            exams.deleteExam(examId)
            onDeleted()
        }
    }

    private fun generate(info: ExamInfo, targets: List<FormTarget>, title: String) {
        if (busy || targets.isEmpty()) return
        busy = true
        failed = false
        viewModelScope.launch {
            try {
                ready = withContext(worker) {
                    formsDir.mkdirs()
                    // Eski çıktılar öğrenci adı içerir; yalnızca sonuncusu tutulur.
                    formsDir.listFiles()?.forEach { it.delete() }
                    val file = File(formsDir, fileName(title))
                    val pages = targets.map { FormPage.build(info.exam, it) }
                    file.outputStream().use { FormPdf.write(pages, it) }
                    ReadyForm(file, pages.size)
                }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                // Disk dolu, yazı tipi sorunu vb.: çökmek yerine ekranda bildirilir.
                Log.e("FormPdf", "Form oluşturulamadı", e)
                failed = true
            } finally {
                busy = false
            }
        }
    }

    private fun fileName(title: String): String =
        title.replace(Regex("""[\\/:*?"<>|\p{Cntrl}]"""), "-").take(60).trim() + ".pdf"
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ExamDetailScreen(
    viewModel: ExamDetailViewModel,
    onBack: () -> Unit,
    onEdit: () -> Unit,
    onTryRead: () -> Unit,
) {
    val info by viewModel.info.collectAsStateWithLifecycle()
    var deleting by remember { mutableStateOf(false) }
    val snackbar = remember { SnackbarHostState() }
    val blankLabel = stringResource(R.string.forms_blank_name)

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(info?.exam?.name.orEmpty()) },
                navigationIcon = { BackButton(onBack) },
                actions = {
                    IconButton(onClick = onEdit) {
                        Icon(painterResource(R.drawable.ic_edit), stringResource(R.string.edit))
                    }
                    OverflowMenu(stringResource(R.string.exam_delete) to { deleting = true })
                },
            )
        },
        snackbarHost = { SnackbarHost(snackbar) },
    ) { padding ->
        val current = info ?: return@Scaffold
        LazyColumn(Modifier.fillMaxSize().padding(padding)) {
            item {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        stringResource(
                            R.string.exam_summary,
                            current.exam.className,
                            current.exam.dateText,
                            current.exam.maxHalfPoints.size,
                            Points.format(current.exam.maxHalfPoints.sum()),
                        ),
                        style = MaterialTheme.typography.titleMedium,
                    )
                    OutlinedButton(onClick = onTryRead, modifier = Modifier.fillMaxWidth()) {
                        Text(stringResource(R.string.try_read))
                    }
                    Text(
                        stringResource(R.string.forms_title),
                        style = MaterialTheme.typography.titleSmall,
                        modifier = Modifier.padding(top = 8.dp),
                    )
                    Button(
                        onClick = viewModel::printClass,
                        enabled = !viewModel.busy && current.students.isNotEmpty(),
                        modifier = Modifier.fillMaxWidth(),
                    ) { Text(stringResource(R.string.forms_all, current.students.size)) }
                    OutlinedButton(
                        onClick = { viewModel.printBlank(blankLabel) },
                        enabled = !viewModel.busy,
                        modifier = Modifier.fillMaxWidth(),
                    ) { Text(stringResource(R.string.forms_blank)) }
                    if (viewModel.busy) {
                        CircularProgressIndicator()
                        Text(stringResource(R.string.forms_preparing))
                    }
                    if (viewModel.failed) {
                        Text(stringResource(R.string.forms_failed), color = MaterialTheme.colorScheme.error)
                    }
                    Text(
                        stringResource(
                            if (current.students.isEmpty()) R.string.forms_no_students
                            else R.string.forms_reprint_note,
                        ),
                        style = MaterialTheme.typography.bodySmall,
                    )
                }
                HorizontalDivider()
                if (current.students.isNotEmpty()) {
                    Text(
                        stringResource(R.string.forms_single_title),
                        style = MaterialTheme.typography.titleSmall,
                        modifier = Modifier.padding(16.dp),
                    )
                }
            }
            items(current.students, key = { it.id }) { student ->
                ListItem(
                    leadingContent = { Text(student.number.toString()) },
                    modifier = Modifier.clickable(enabled = !viewModel.busy) {
                        viewModel.printStudent(student)
                    },
                ) { Text(student.fullName) }
                HorizontalDivider()
            }
        }
    }

    viewModel.ready?.let { ReadyDialog(it, snackbar, viewModel::dismiss) }

    if (deleting) {
        ConfirmDeleteDialog(
            title = stringResource(R.string.exam_delete_title, info?.exam?.name.orEmpty()),
            message = stringResource(R.string.exam_delete_message),
            onConfirm = {
                deleting = false
                viewModel.delete(onBack)
            },
            onDismiss = { deleting = false },
        )
    }
}

@Composable
private fun ReadyDialog(form: ReadyForm, snackbar: SnackbarHostState, onDismiss: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var message by remember { mutableStateOf<Int?>(null) }
    val saved = stringResource(R.string.forms_saved)
    val saveFailed = stringResource(R.string.forms_save_failed)
    val shareTitle = stringResource(R.string.forms_share)

    val saver = rememberLauncherForActivityResult(
        ActivityResultContracts.CreateDocument("application/pdf"),
    ) { uri ->
        if (uri != null) {
            val ok = PdfActions.copy(context, form.file, uri)
            scope.launch { snackbar.showSnackbar(if (ok) saved else saveFailed) }
            if (ok) onDismiss()
        }
    }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(stringResource(R.string.forms_ready_title)) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(stringResource(R.string.forms_ready_pages, form.file.name, form.pageCount))
                Button(
                    onClick = {
                        if (!PdfActions.print(context, form.file, form.pageCount)) {
                            message = R.string.forms_print_unavailable
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                ) { Text(stringResource(R.string.forms_print)) }
                OutlinedButton(
                    onClick = { PdfActions.share(context, form.file, shareTitle) },
                    modifier = Modifier.fillMaxWidth(),
                ) { Text(stringResource(R.string.forms_share)) }
                OutlinedButton(
                    onClick = {
                        try {
                            saver.launch(form.file.name)
                        } catch (e: ActivityNotFoundException) {
                            message = R.string.no_file_picker
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                ) { Text(stringResource(R.string.forms_save)) }
                message?.let { Text(stringResource(it), color = MaterialTheme.colorScheme.error) }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) { Text(stringResource(R.string.close)) }
        },
    )
}
