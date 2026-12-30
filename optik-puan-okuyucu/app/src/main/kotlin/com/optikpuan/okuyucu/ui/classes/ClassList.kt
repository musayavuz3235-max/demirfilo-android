package com.optikpuan.okuyucu.ui.classes

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.ListItem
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
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.data.ClassSummary
import com.optikpuan.okuyucu.data.SaveResult
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.ui.common.ConfirmDeleteDialog
import com.optikpuan.okuyucu.ui.common.EmptyMessage
import com.optikpuan.okuyucu.ui.common.OverflowMenu
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

/** Açık olan ad penceresi; [id] 0 ise yeni sınıf. */
data class ClassEditor(val id: Long, val name: String, val duplicate: String? = null)

class ClassListViewModel(private val repository: SchoolRepository) : ViewModel() {
    val classes = repository.observeClasses()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)

    var editor by mutableStateOf<ClassEditor?>(null)
        private set

    fun edit(id: Long = 0, name: String = "") {
        editor = ClassEditor(id, name)
    }

    fun type(name: String) {
        editor = editor?.copy(name = name, duplicate = null)
    }

    fun dismiss() {
        editor = null
    }

    fun save() {
        val current = editor?.takeIf { it.name.isNotBlank() } ?: return
        viewModelScope.launch {
            editor = when (val result = repository.saveClass(current.id, current.name)) {
                SaveResult.Saved -> null
                is SaveResult.Duplicate -> current.copy(duplicate = result.existingName)
            }
        }
    }

    fun delete(id: Long) {
        viewModelScope.launch { repository.deleteClass(id) }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ClassListScreen(
    viewModel: ClassListViewModel,
    onOpen: (Long) -> Unit,
    bottomBar: @Composable () -> Unit,
) {
    val classes by viewModel.classes.collectAsStateWithLifecycle()
    var deleting by remember { mutableStateOf<ClassSummary?>(null) }

    Scaffold(
        topBar = { TopAppBar(title = { Text(stringResource(R.string.classes_title)) }) },
        bottomBar = bottomBar,
        floatingActionButton = {
            ExtendedFloatingActionButton(
                onClick = { viewModel.edit() },
                // Düğmenin yazısı erişilebilirlikten gizlenir; adı simge taşır.
                icon = { Icon(painterResource(R.drawable.ic_add), stringResource(R.string.class_add)) },
                text = { Text(stringResource(R.string.class_add)) },
            )
        },
    ) { padding ->
        val list = classes ?: return@Scaffold
        if (list.isEmpty()) {
            EmptyMessage(stringResource(R.string.classes_empty), Modifier.padding(padding))
        } else {
            LazyColumn(
                Modifier.fillMaxSize().padding(padding),
                contentPadding = PaddingValues(bottom = 96.dp),
            ) {
                items(list, key = { it.id }) { item ->
                    ListItem(
                        supportingContent = {
                            Text(stringResource(R.string.class_student_count, item.studentCount))
                        },
                        trailingContent = {
                            OverflowMenu(
                                stringResource(R.string.class_rename) to {
                                    viewModel.edit(item.id, item.name)
                                },
                                stringResource(R.string.class_delete) to { deleting = item },
                            )
                        },
                        modifier = Modifier.clickable { onOpen(item.id) },
                    ) { Text(item.name) }
                    HorizontalDivider()
                }
            }
        }
    }

    viewModel.editor?.let { ClassDialog(it, viewModel) }

    deleting?.let { item ->
        ConfirmDeleteDialog(
            title = stringResource(R.string.class_delete_title, item.name),
            message = stringResource(R.string.class_delete_message, item.studentCount),
            onConfirm = {
                viewModel.delete(item.id)
                deleting = null
            },
            onDismiss = { deleting = null },
        )
    }
}

@Composable
private fun ClassDialog(editor: ClassEditor, viewModel: ClassListViewModel) {
    val focus = remember { FocusRequester() }
    AlertDialog(
        onDismissRequest = viewModel::dismiss,
        title = {
            Text(
                stringResource(
                    if (editor.id == 0L) R.string.class_new_title else R.string.class_rename,
                ),
            )
        },
        text = {
            OutlinedTextField(
                value = editor.name,
                onValueChange = viewModel::type,
                label = { Text(stringResource(R.string.class_name_label)) },
                singleLine = true,
                isError = editor.duplicate != null,
                supportingText = editor.duplicate?.let {
                    { Text(stringResource(R.string.class_duplicate, it)) }
                },
                keyboardOptions = KeyboardOptions(
                    capitalization = KeyboardCapitalization.Characters,
                    imeAction = ImeAction.Done,
                ),
                keyboardActions = KeyboardActions(onDone = { viewModel.save() }),
                modifier = Modifier.fillMaxWidth().focusRequester(focus),
            )
            LaunchedEffect(Unit) { focus.requestFocus() }
        },
        confirmButton = {
            TextButton(onClick = viewModel::save, enabled = editor.name.isNotBlank()) {
                Text(stringResource(R.string.save))
            }
        },
        dismissButton = {
            TextButton(onClick = viewModel::dismiss) { Text(stringResource(R.string.cancel)) }
        },
    )
}
