package com.optikpuan.okuyucu.ui.importer

import android.content.ContentResolver
import android.net.Uri
import androidx.annotation.StringRes
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.ListItem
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
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.core.importer.ColumnMapping
import com.optikpuan.okuyucu.core.importer.ImportPlan
import com.optikpuan.okuyucu.core.importer.ParseResult
import com.optikpuan.okuyucu.core.importer.Sheet
import com.optikpuan.okuyucu.core.importer.SkipReason
import com.optikpuan.okuyucu.core.importer.StudentImport
import com.optikpuan.okuyucu.core.importer.TableError
import com.optikpuan.okuyucu.core.importer.TableReadException
import com.optikpuan.okuyucu.core.importer.TableReader
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.ui.common.BackButton
import java.io.ByteArrayOutputStream
import java.io.IOException
import kotlinx.coroutines.CoroutineDispatcher
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

data class Preview(
    val sheetNames: List<String>,
    val sheetIndex: Int,
    val columns: List<String>,
    val mapping: ColumnMapping,
    val result: ParseResult,
    val plan: ImportPlan,
) {
    val columnsChosen get() = mapping.numberColumn != null && mapping.nameColumn != null
    val changes get() = plan.added.size + plan.renamed.size
}

sealed interface ImportState {
    data object Loading : ImportState
    data class Failed(@param:StringRes val message: Int) : ImportState
    data class Ready(val preview: Preview, val saving: Boolean = false) : ImportState
    data class Done(val added: Int, val renamed: Int) : ImportState
}

class ImportViewModel(
    private val repository: SchoolRepository,
    private val classId: Long,
    private val io: CoroutineDispatcher = Dispatchers.IO,
    private val load: () -> ByteArray,
) : ViewModel() {

    var state by mutableStateOf<ImportState>(ImportState.Loading)
        private set

    private var sheets: List<Sheet> = emptyList()

    init {
        viewModelScope.launch {
            try {
                sheets = withContext(io) { TableReader.read(load()) }
                showSheet(0)
            } catch (e: TableReadException) {
                state = ImportState.Failed(message(e.reason))
            } catch (e: IOException) {
                state = ImportState.Failed(R.string.import_error_open)
            } catch (e: SecurityException) {
                state = ImportState.Failed(R.string.import_error_open)
            }
        }
    }

    fun selectSheet(index: Int) {
        viewModelScope.launch { showSheet(index) }
    }

    fun selectColumns(mapping: ColumnMapping) {
        val current = (state as? ImportState.Ready)?.preview ?: return
        viewModelScope.launch { show(current.sheetIndex, mapping) }
    }

    fun apply() {
        val ready = state as? ImportState.Ready ?: return
        if (ready.saving || !ready.preview.columnsChosen) return
        state = ready.copy(saving = true)
        viewModelScope.launch {
            val done = repository.import(classId, ready.preview.result.students)
            state = ImportState.Done(done.added.size, done.renamed.size)
        }
    }

    private suspend fun showSheet(index: Int) {
        show(index, StudentImport.detect(sheets[index].rows))
    }

    private suspend fun show(sheetIndex: Int, mapping: ColumnMapping) {
        val rows = sheets[sheetIndex].rows
        val result = if (mapping.numberColumn != null && mapping.nameColumn != null) {
            StudentImport.parse(rows, mapping)
        } else {
            ParseResult(emptyList(), emptyList())
        }
        state = ImportState.Ready(
            Preview(
                sheetNames = sheets.map { it.name },
                sheetIndex = sheetIndex,
                columns = columnLabels(rows, mapping.headerRow),
                mapping = mapping,
                result = result,
                plan = repository.planImport(classId, result.students),
            ),
        )
    }

    /** "B · Öğrenci No" gibi; başlık yoksa sütundaki ilk değer gösterilir. */
    private fun columnLabels(rows: List<List<String>>, headerRow: Int): List<String> {
        val width = rows.maxOfOrNull { it.size } ?: 0
        return (0 until width).map { column ->
            val header = rows.getOrNull(headerRow)?.getOrNull(column)?.takeIf { it.isNotBlank() }
            val sample = header ?: rows.drop(headerRow + 1)
                .firstNotNullOfOrNull { row -> row.getOrNull(column)?.takeIf { it.isNotBlank() } }
            val letter = columnLetter(column)
            if (sample == null) letter else "$letter · ${sample.take(24)}"
        }
    }

    private fun columnLetter(index: Int): String =
        if (index < 26) ('A' + index).toString()
        else columnLetter(index / 26 - 1) + columnLetter(index % 26)

    private fun message(error: TableError) = when (error) {
        TableError.EMPTY -> R.string.import_error_empty
        TableError.UNSUPPORTED -> R.string.import_error_unsupported
        TableError.CORRUPT -> R.string.import_error_corrupt
        TableError.TOO_LARGE -> R.string.import_error_too_large
    }

    companion object {
        /** Sınırın bir bayt fazlasında durur; büyüklük hatasını TableReader verir. */
        fun readBytes(resolver: ContentResolver, uri: Uri): ByteArray {
            val stream = resolver.openInputStream(uri) ?: throw IOException("açılamadı")
            stream.use { input ->
                val out = ByteArrayOutputStream()
                val buffer = ByteArray(16 * 1024)
                while (out.size() <= TableReader.MAX_FILE_BYTES) {
                    val n = input.read(buffer)
                    if (n < 0) break
                    out.write(buffer, 0, n)
                }
                return out.toByteArray()
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ImportScreen(viewModel: ImportViewModel, onDone: () -> Unit) {
    val state = viewModel.state
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(stringResource(R.string.import_title)) },
                navigationIcon = { BackButton(onDone) },
            )
        },
        bottomBar = {
            if (state is ImportState.Ready) {
                Button(
                    onClick = viewModel::apply,
                    enabled = !state.saving && state.preview.changes > 0,
                    modifier = Modifier.navigationBarsPadding().fillMaxWidth().padding(16.dp),
                ) {
                    Text(
                        if (state.preview.columnsChosen && state.preview.changes == 0) {
                            stringResource(R.string.import_nothing)
                        } else {
                            stringResource(R.string.import_apply, state.preview.changes)
                        },
                    )
                }
            }
        },
    ) { padding ->
        Box(Modifier.fillMaxSize().padding(padding)) {
            when (state) {
                ImportState.Loading -> Column(
                    Modifier.align(Alignment.Center),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    CircularProgressIndicator()
                    Text(stringResource(R.string.import_loading), Modifier.padding(16.dp))
                }

                is ImportState.Failed -> Message(stringResource(state.message), onDone)
                is ImportState.Done -> Message(
                    stringResource(R.string.import_done, state.added, state.renamed),
                    onDone,
                )

                is ImportState.Ready -> PreviewList(state.preview, viewModel)
            }
        }
    }
}

@Composable
private fun Message(text: String, onDone: () -> Unit) {
    Column(
        Modifier.fillMaxSize().padding(32.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp, Alignment.CenterVertically),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text(text, style = MaterialTheme.typography.bodyLarge)
        Button(onClick = onDone) { Text(stringResource(R.string.ok)) }
    }
}

@Composable
private fun PreviewList(preview: Preview, viewModel: ImportViewModel) {
    val mapping = preview.mapping
    val renamed = remember(preview.plan) { preview.plan.renamed.associateBy { it.number } }
    val added = remember(preview.plan) { preview.plan.added.map { it.number }.toSet() }

    LazyColumn(Modifier.fillMaxSize()) {
        item {
            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                if (preview.sheetNames.size > 1) {
                    Text(stringResource(R.string.import_sheet))
                    Row(
                        Modifier.horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        preview.sheetNames.forEachIndexed { index, name ->
                            FilterChip(
                                selected = index == preview.sheetIndex,
                                onClick = { viewModel.selectSheet(index) },
                                label = { Text(name) },
                            )
                        }
                    }
                }
                ColumnPicker(
                    R.string.import_number_column, preview.columns, mapping.numberColumn,
                ) { viewModel.selectColumns(mapping.copy(numberColumn = it)) }
                ColumnPicker(
                    R.string.import_name_column, preview.columns, mapping.nameColumn,
                ) { viewModel.selectColumns(mapping.copy(nameColumn = it)) }
                ColumnPicker(
                    R.string.import_surname_column, preview.columns, mapping.surnameColumn,
                    optional = true,
                ) { viewModel.selectColumns(mapping.copy(surnameColumn = it)) }

                if (preview.columnsChosen) {
                    Text(
                        stringResource(
                            R.string.import_summary,
                            preview.plan.added.size,
                            preview.plan.renamed.size,
                            preview.plan.unchanged,
                        ),
                        style = MaterialTheme.typography.titleMedium,
                    )
                    Text(
                        stringResource(R.string.import_keep_note),
                        style = MaterialTheme.typography.bodySmall,
                    )
                } else {
                    Text(
                        stringResource(R.string.import_pick_columns),
                        color = MaterialTheme.colorScheme.error,
                    )
                }
            }
            HorizontalDivider()
        }

        // Atlanan satırlar listenin başında; gözden kaçmasın.
        val skipped = preview.result.skipped
        if (skipped.isNotEmpty()) {
            item {
                Text(
                    stringResource(R.string.import_skipped_title, skipped.size),
                    color = MaterialTheme.colorScheme.error,
                    style = MaterialTheme.typography.titleSmall,
                    modifier = Modifier.padding(16.dp),
                )
            }
            items(skipped) { row ->
                val reason = when (row.reason) {
                    SkipReason.NO_NUMBER -> R.string.import_skip_no_number
                    SkipReason.NO_NAME -> R.string.import_skip_no_name
                    SkipReason.DUPLICATE_NUMBER -> R.string.import_skip_duplicate
                }
                ListItem(
                    supportingContent = { Text(stringResource(reason, row.row + 1)) },
                ) { Text(row.text) }
            }
            item { HorizontalDivider() }
        }

        items(preview.result.students) { student ->
            val rename = renamed[student.number]
            ListItem(
                leadingContent = { Text(student.number.toString()) },
                supportingContent = {
                    Text(
                        when {
                            rename != null ->
                                stringResource(R.string.import_status_rename, rename.oldName)

                            student.number in added -> stringResource(R.string.import_status_new)
                            else -> stringResource(R.string.import_status_same)
                        },
                    )
                },
            ) { Text(student.fullName) }
        }
    }
}

@Composable
private fun ColumnPicker(
    @StringRes label: Int,
    columns: List<String>,
    selected: Int?,
    optional: Boolean = false,
    onSelect: (Int?) -> Unit,
) {
    var open by remember { mutableStateOf(false) }
    val none = stringResource(
        if (optional) R.string.import_column_none else R.string.import_column_unset,
    )
    Box {
        OutlinedButton(onClick = { open = true }, modifier = Modifier.fillMaxWidth()) {
            Text("${stringResource(label)}: ${selected?.let { columns.getOrNull(it) } ?: none}  ▾")
        }
        DropdownMenu(expanded = open, onDismissRequest = { open = false }) {
            if (optional) {
                DropdownMenuItem(
                    text = { Text(none) },
                    onClick = {
                        open = false
                        onSelect(null)
                    },
                )
            }
            columns.forEachIndexed { index, name ->
                DropdownMenuItem(
                    text = { Text(name) },
                    onClick = {
                        open = false
                        onSelect(index)
                    },
                )
            }
        }
    }
}
