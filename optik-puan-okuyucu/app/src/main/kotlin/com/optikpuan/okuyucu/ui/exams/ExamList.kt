package com.optikpuan.okuyucu.ui.exams

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.ListItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.core.form.Points
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.ui.common.EmptyMessage
import com.optikpuan.okuyucu.ui.common.formatDate
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn

class ExamListViewModel(exams: ExamRepository, school: SchoolRepository) : ViewModel() {
    val exams = exams.observeExams()
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)
    val hasClass = school.observeClasses().map { it.isNotEmpty() }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), null)
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ExamListScreen(
    viewModel: ExamListViewModel,
    onOpen: (Long) -> Unit,
    onAdd: () -> Unit,
    bottomBar: @Composable () -> Unit,
) {
    val exams by viewModel.exams.collectAsStateWithLifecycle()
    val hasClass by viewModel.hasClass.collectAsStateWithLifecycle()
    var needClass by remember { mutableStateOf(false) }

    Scaffold(
        topBar = { TopAppBar(title = { Text(stringResource(R.string.exams_title)) }) },
        bottomBar = bottomBar,
        floatingActionButton = {
            ExtendedFloatingActionButton(
                onClick = { if (hasClass == true) onAdd() else needClass = true },
                // Düğmenin yazısı erişilebilirlikten gizlenir; adı simge taşır.
                icon = { Icon(painterResource(R.drawable.ic_add), stringResource(R.string.exam_add)) },
                text = { Text(stringResource(R.string.exam_add)) },
            )
        },
    ) { padding ->
        val list = exams ?: return@Scaffold
        if (list.isEmpty()) {
            EmptyMessage(stringResource(R.string.exams_empty), Modifier.padding(padding))
        } else {
            LazyColumn(
                Modifier.fillMaxSize().padding(padding),
                contentPadding = PaddingValues(bottom = 96.dp),
            ) {
                items(list, key = { it.id }) { exam ->
                    ListItem(
                        supportingContent = {
                            Text(
                                stringResource(
                                    R.string.exam_summary,
                                    exam.className,
                                    formatDate(exam.dateEpochDay),
                                    exam.questionCount,
                                    Points.format(exam.totalHalfPoints),
                                ),
                            )
                        },
                        modifier = Modifier.clickable { onOpen(exam.id) },
                    ) { Text(exam.name) }
                    HorizontalDivider()
                }
            }
        }
    }

    if (needClass) {
        AlertDialog(
            onDismissRequest = { needClass = false },
            text = { Text(stringResource(R.string.exams_need_class)) },
            confirmButton = {
                TextButton(onClick = { needClass = false }) { Text(stringResource(R.string.ok)) }
            },
        )
    }
}
