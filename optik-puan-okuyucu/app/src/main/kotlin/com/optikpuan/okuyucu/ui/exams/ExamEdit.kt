package com.optikpuan.okuyucu.ui.exams

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.core.form.FormGeometry
import com.optikpuan.okuyucu.core.form.Points
import com.optikpuan.okuyucu.data.ClassSummary
import com.optikpuan.okuyucu.data.ExamDraft
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.ExamSaveResult
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.ui.common.BackButton
import com.optikpuan.okuyucu.ui.common.formatDate
import java.time.LocalDate
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

/** Ekrandaki girdiler. [points] her zaman 20 elemanlıdır; ilk [count] tanesi geçerlidir. */
data class ExamInput(
    val name: String = "",
    val dateEpochDay: Long,
    val classId: Long? = null,
    val count: Int = 10,
    val points: List<String> = List(FormGeometry.MAX_QUESTIONS) { "10" },
) {
    val values: List<Int?> get() = points.take(count).map(Points::parse)
    val total: Int get() = values.sumOf { it ?: 0 }
    val valid: Boolean get() = name.isNotBlank() && classId != null && values.all { it != null }
}

class ExamEditViewModel(
    private val exams: ExamRepository,
    school: SchoolRepository,
    val examId: Long,
) : ViewModel() {
    val classes = school.observeClasses()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    var input by mutableStateOf<ExamInput?>(null)
        private set
    var classLocked by mutableStateOf(false)
        private set
    var saving by mutableStateOf(false)
        private set
    private var initial: ExamInput? = null

    val changed get() = input != initial

    init {
        viewModelScope.launch {
            val exam = if (examId == 0L) null else exams.exam(examId)
            val loaded = if (exam == null) {
                ExamInput(
                    dateEpochDay = LocalDate.now().toEpochDay(),
                    classId = school.observeClasses().first().singleOrNull()?.id,
                )
            } else {
                val questions = exams.questions(examId)
                val points = questions.map { Points.format(it.maxHalfPoints) }
                ExamInput(
                    name = exam.name,
                    dateEpochDay = exam.dateEpochDay,
                    classId = exam.classId,
                    count = questions.size.coerceAtLeast(1),
                    points = List(FormGeometry.MAX_QUESTIONS) { points.getOrElse(it) { "10" } },
                )
            }
            initial = loaded
            input = loaded
        }
    }

    fun change(update: ExamInput.() -> ExamInput) {
        input = input?.update()
        classLocked = false
    }

    fun setPoints(index: Int, text: String) {
        if (isPartialPoints(text)) {
            change { copy(points = points.toMutableList().also { it[index] = text }) }
        }
    }

    fun setAll(text: String) = change { copy(points = List(points.size) { text }) }

    fun save(onSaved: (Long) -> Unit) {
        val current = input?.takeIf { it.valid } ?: return
        if (saving) return
        saving = true
        viewModelScope.launch {
            val result = exams.save(
                ExamDraft(
                    id = examId,
                    classId = current.classId!!,
                    name = current.name,
                    dateEpochDay = current.dateEpochDay,
                    maxHalfPoints = current.values.map { it!! },
                ),
            )
            when (result) {
                is ExamSaveResult.Saved -> onSaved(result.id)
                ExamSaveResult.ClassLocked -> {
                    classLocked = true
                    saving = false
                }
            }
        }
    }
}

/** Yazılırken kabul edilen ara haller: "", "7", "7,", "7,5". */
fun isPartialPoints(text: String): Boolean = Regex("""\d{0,2}([.,]5?0?)?""").matches(text) && text.length <= 4

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ExamEditScreen(
    viewModel: ExamEditViewModel,
    onBack: () -> Unit,
    onSaved: (Long) -> Unit,
) {
    val classes by viewModel.classes.collectAsStateWithLifecycle()
    var confirmDiscard by remember { mutableStateOf(false) }
    val leave = { if (viewModel.changed) confirmDiscard = true else onBack() }
    BackHandler(enabled = viewModel.changed) { confirmDiscard = true }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        stringResource(
                            if (viewModel.examId == 0L) R.string.exam_new_title else R.string.exam_edit_title,
                        ),
                    )
                },
                navigationIcon = { BackButton(leave) },
            )
        },
        bottomBar = {
            val input = viewModel.input ?: return@Scaffold
            Surface(tonalElevation = 3.dp) {
                Row(
                    Modifier.navigationBarsPadding().imePadding().fillMaxWidth().padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        stringResource(R.string.exam_total, Points.format(input.total)),
                        style = MaterialTheme.typography.titleMedium,
                        modifier = Modifier.weight(1f),
                    )
                    Button(
                        onClick = { viewModel.save(onSaved) },
                        enabled = input.valid && !viewModel.saving,
                    ) { Text(stringResource(R.string.save)) }
                }
            }
        },
    ) { padding ->
        val input = viewModel.input ?: return@Scaffold
        LazyColumn(Modifier.fillMaxSize().padding(padding)) {
            item {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedTextField(
                        value = input.name,
                        onValueChange = { viewModel.change { copy(name = it) } },
                        label = { Text(stringResource(R.string.exam_name_label)) },
                        singleLine = true,
                        keyboardOptions = KeyboardOptions(
                            capitalization = KeyboardCapitalization.Sentences,
                            imeAction = ImeAction.Done,
                        ),
                        modifier = Modifier.fillMaxWidth(),
                    )
                    DateField(input.dateEpochDay) { viewModel.change { copy(dateEpochDay = it) } }
                    ClassField(classes.orEmpty(), input.classId) { viewModel.change { copy(classId = it) } }
                    if (viewModel.classLocked) {
                        Text(
                            stringResource(R.string.exam_class_locked),
                            color = MaterialTheme.colorScheme.error,
                        )
                    }
                    CountStepper(input.count) { viewModel.change { copy(count = it) } }
                    SameForAll(viewModel::setAll)
                    Text(
                        stringResource(R.string.exam_points_hint),
                        style = MaterialTheme.typography.bodySmall,
                    )
                }
                HorizontalDivider()
            }
            items(input.count) { index ->
                val text = input.points[index]
                Row(
                    Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        stringResource(R.string.exam_question_points, index + 1),
                        modifier = Modifier.weight(1f),
                    )
                    OutlinedTextField(
                        value = text,
                        onValueChange = { viewModel.setPoints(index, it) },
                        singleLine = true,
                        isError = Points.parse(text) == null,
                        keyboardOptions = KeyboardOptions(
                            keyboardType = KeyboardType.Decimal,
                            imeAction = if (index == input.count - 1) ImeAction.Done else ImeAction.Next,
                        ),
                        modifier = Modifier.width(96.dp),
                    )
                }
            }
        }
    }

    if (confirmDiscard) {
        AlertDialog(
            onDismissRequest = { confirmDiscard = false },
            title = { Text(stringResource(R.string.exam_discard_title)) },
            text = { Text(stringResource(R.string.exam_discard_message)) },
            confirmButton = {
                TextButton(
                    onClick = {
                        confirmDiscard = false
                        onBack()
                    },
                ) { Text(stringResource(R.string.exam_discard)) }
            },
            dismissButton = {
                TextButton(onClick = { confirmDiscard = false }) {
                    Text(stringResource(R.string.cancel))
                }
            },
        )
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DateField(epochDay: Long, onPick: (Long) -> Unit) {
    var open by rememberSaveable { mutableStateOf(false) }
    OutlinedButton(onClick = { open = true }, modifier = Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.exam_date, formatDate(epochDay)))
    }
    if (open) {
        val millisPerDay = 24 * 60 * 60 * 1000L
        val state = rememberDatePickerState(initialSelectedDateMillis = epochDay * millisPerDay)
        DatePickerDialog(
            onDismissRequest = { open = false },
            confirmButton = {
                TextButton(
                    onClick = {
                        state.selectedDateMillis?.let { onPick(Math.floorDiv(it, millisPerDay)) }
                        open = false
                    },
                ) { Text(stringResource(R.string.ok)) }
            },
            dismissButton = {
                TextButton(onClick = { open = false }) { Text(stringResource(R.string.cancel)) }
            },
        ) {
            DatePicker(state)
        }
    }
}

@Composable
private fun ClassField(classes: List<ClassSummary>, selected: Long?, onPick: (Long) -> Unit) {
    var open by remember { mutableStateOf(false) }
    val name = classes.firstOrNull { it.id == selected }?.name
        ?: stringResource(R.string.exam_class_unset)
    Box {
        OutlinedButton(onClick = { open = true }, modifier = Modifier.fillMaxWidth()) {
            Text(stringResource(R.string.exam_class, name) + "  ▾")
        }
        DropdownMenu(expanded = open, onDismissRequest = { open = false }) {
            classes.forEach { item ->
                DropdownMenuItem(
                    text = { Text(item.name) },
                    onClick = {
                        open = false
                        onPick(item.id)
                    },
                )
            }
        }
    }
}

@Composable
private fun CountStepper(count: Int, onChange: (Int) -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(stringResource(R.string.exam_question_count), Modifier.weight(1f))
        IconButton(onClick = { onChange(count - 1) }, enabled = count > 1) {
            Icon(painterResource(R.drawable.ic_remove), stringResource(R.string.exam_count_less))
        }
        Text("$count", style = MaterialTheme.typography.titleLarge)
        IconButton(onClick = { onChange(count + 1) }, enabled = count < FormGeometry.MAX_QUESTIONS) {
            Icon(painterResource(R.drawable.ic_add), stringResource(R.string.exam_count_more))
        }
    }
}

@Composable
private fun SameForAll(onApply: (String) -> Unit) {
    var text by rememberSaveable { mutableStateOf("") }
    Row(verticalAlignment = Alignment.CenterVertically) {
        OutlinedTextField(
            value = text,
            onValueChange = { if (isPartialPoints(it)) text = it },
            label = { Text(stringResource(R.string.exam_same_points)) },
            singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal, imeAction = ImeAction.Done),
            modifier = Modifier.weight(1f).padding(end = 12.dp),
        )
        OutlinedButton(onClick = { onApply(text) }, enabled = Points.parse(text) != null) {
            Text(stringResource(R.string.exam_apply))
        }
    }
}
