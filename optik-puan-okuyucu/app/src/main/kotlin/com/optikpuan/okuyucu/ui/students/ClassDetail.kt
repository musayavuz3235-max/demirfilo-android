package com.optikpuan.okuyucu.ui.students

import android.content.ActivityNotFoundException
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ListItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalContext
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
import com.optikpuan.okuyucu.core.importer.StudentImport
import com.optikpuan.okuyucu.data.SaveResult
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.data.Student
import com.optikpuan.okuyucu.ui.common.BackButton
import com.optikpuan.okuyucu.ui.common.ConfirmDeleteDialog
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

/** Açık olan öğrenci penceresi; [id] 0 ise yeni öğrenci. */
data class StudentEditor(
    val id: Long,
    val number: String,
    val name: String,
    val duplicate: String? = null,
) {
    val valid get() = StudentImport.parseNumber(number) != null && name.isNotBlank()
}

class ClassDetailViewModel(
    private val repository: SchoolRepository,
    private val classId: Long,
) : ViewModel() {
    val schoolClass = repository.observeClass(classId)
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)
    val students = repository.observeStudents(classId)
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    var editor by mutableStateOf<StudentEditor?>(null)
        private set

    fun add() {
        editor = StudentEditor(0, "", "")
    }

    fun edit(student: Student) {
        editor = StudentEditor(student.id, student.number.toString(), student.fullName)
    }

    fun typeNumber(number: String) {
        if (number.length <= 6 && number.all { it in '0'..'9' }) {
            editor = editor?.copy(number = number, duplicate = null)
        }
    }

    fun typeName(name: String) {
        editor = editor?.copy(name = name)
    }

    fun dismiss() {
        editor = null
    }

    fun save() {
        val current = editor?.takeIf { it.valid } ?: return
        val student = Student(
            id = current.id,
            classId = classId,
            number = StudentImport.parseNumber(current.number)!!,
            fullName = current.name,
        )
        viewModelScope.launch {
            editor = when (val result = repository.saveStudent(student)) {
                SaveResult.Saved -> null
                is SaveResult.Duplicate -> current.copy(duplicate = result.existingName)
            }
        }
    }

    fun delete(student: Student) {
        viewModelScope.launch { repository.deleteStudent(student) }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ClassDetailScreen(
    viewModel: ClassDetailViewModel,
    onBack: () -> Unit,
    onImport: (android.net.Uri) -> Unit,
) {
    val schoolClass by viewModel.schoolClass.collectAsStateWithLifecycle()
    val students by viewModel.students.collectAsStateWithLifecycle()
    var deleting by remember { mutableStateOf<Student?>(null) }

    // Telefonlar CSV dosyalarına farklı türler verdiği için filtre konmuyor.
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) onImport(uri)
    }
    val context = LocalContext.current
    val pickFile: () -> Unit = {
        try {
            picker.launch(arrayOf("*/*"))
        } catch (e: ActivityNotFoundException) {
            Toast.makeText(context, R.string.no_file_picker, Toast.LENGTH_LONG).show()
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(schoolClass?.name.orEmpty()) },
                navigationIcon = { BackButton(onBack) },
                actions = {
                    IconButton(onClick = pickFile) {
                        Icon(
                            painterResource(R.drawable.ic_upload),
                            stringResource(R.string.import_button),
                        )
                    }
                },
            )
        },
        floatingActionButton = {
            ExtendedFloatingActionButton(
                onClick = viewModel::add,
                // Düğmenin yazısı erişilebilirlikten gizlenir; adı simge taşır.
                icon = { Icon(painterResource(R.drawable.ic_add), stringResource(R.string.student_add)) },
                text = { Text(stringResource(R.string.student_add)) },
            )
        },
    ) { padding ->
        val list = students ?: return@Scaffold
        if (list.isEmpty()) {
            Column(
                Modifier.fillMaxSize().padding(padding).padding(32.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp, Alignment.CenterVertically),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(stringResource(R.string.students_empty))
                Button(onClick = pickFile) { Text(stringResource(R.string.import_button)) }
                OutlinedButton(onClick = viewModel::add) {
                    Text(stringResource(R.string.student_add))
                }
            }
        } else {
            LazyColumn(
                Modifier.fillMaxSize().padding(padding),
                contentPadding = PaddingValues(bottom = 96.dp),
            ) {
                item {
                    Text(
                        stringResource(R.string.class_student_count, list.size),
                        style = MaterialTheme.typography.labelLarge,
                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                    )
                }
                items(list, key = { it.id }) { student ->
                    ListItem(
                        leadingContent = {
                            Text(
                                student.number.toString(),
                                style = MaterialTheme.typography.titleMedium,
                                modifier = Modifier.widthIn(min = 48.dp),
                            )
                        },
                        modifier = Modifier.clickable { viewModel.edit(student) },
                    ) { Text(student.fullName) }
                    HorizontalDivider()
                }
            }
        }
    }

    viewModel.editor?.let { editor ->
        StudentDialog(
            editor = editor,
            viewModel = viewModel,
            onDelete = {
                deleting = students?.firstOrNull { it.id == editor.id }
                viewModel.dismiss()
            },
        )
    }

    deleting?.let { student ->
        ConfirmDeleteDialog(
            title = stringResource(R.string.student_delete_title, student.fullName),
            message = stringResource(R.string.student_delete_message),
            onConfirm = {
                viewModel.delete(student)
                deleting = null
            },
            onDismiss = { deleting = null },
        )
    }
}

@Composable
private fun StudentDialog(
    editor: StudentEditor,
    viewModel: ClassDetailViewModel,
    onDelete: () -> Unit,
) {
    val focus = remember { FocusRequester() }
    AlertDialog(
        onDismissRequest = viewModel::dismiss,
        title = {
            Text(
                stringResource(
                    if (editor.id == 0L) R.string.student_add else R.string.student_edit_title,
                ),
            )
        },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedTextField(
                    value = editor.number,
                    onValueChange = viewModel::typeNumber,
                    label = { Text(stringResource(R.string.student_number_label)) },
                    singleLine = true,
                    isError = editor.duplicate != null,
                    supportingText = editor.duplicate?.let {
                        { Text(stringResource(R.string.student_duplicate, it)) }
                    },
                    keyboardOptions = KeyboardOptions(
                        keyboardType = KeyboardType.Number,
                        imeAction = ImeAction.Next,
                    ),
                    modifier = Modifier.fillMaxWidth().focusRequester(focus),
                )
                OutlinedTextField(
                    value = editor.name,
                    onValueChange = viewModel::typeName,
                    label = { Text(stringResource(R.string.student_name_label)) },
                    singleLine = true,
                    keyboardOptions = KeyboardOptions(
                        capitalization = KeyboardCapitalization.Words,
                        imeAction = ImeAction.Done,
                    ),
                    keyboardActions = KeyboardActions(onDone = { viewModel.save() }),
                    modifier = Modifier.fillMaxWidth(),
                )
                if (editor.id != 0L) {
                    TextButton(onClick = onDelete) {
                        Text(
                            stringResource(R.string.student_delete),
                            color = MaterialTheme.colorScheme.error,
                        )
                    }
                }
            }
            LaunchedEffect(Unit) { focus.requestFocus() }
        },
        confirmButton = {
            TextButton(onClick = viewModel::save, enabled = editor.valid) {
                Text(stringResource(R.string.save))
            }
        },
        dismissButton = {
            TextButton(onClick = viewModel::dismiss) { Text(stringResource(R.string.cancel)) }
        },
    )
}
