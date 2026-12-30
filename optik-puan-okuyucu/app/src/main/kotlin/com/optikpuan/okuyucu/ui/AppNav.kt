package com.optikpuan.okuyucu.ui

import android.net.Uri
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.lifecycle.compose.dropUnlessResumed
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import androidx.navigation.NavController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.optikpuan.okuyucu.R
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.scan.OpenCvPhotoReader
import com.optikpuan.okuyucu.ui.classes.ClassListScreen
import com.optikpuan.okuyucu.ui.classes.ClassListViewModel
import com.optikpuan.okuyucu.ui.exams.ExamDetailScreen
import com.optikpuan.okuyucu.ui.exams.ExamDetailViewModel
import com.optikpuan.okuyucu.ui.exams.ExamEditScreen
import com.optikpuan.okuyucu.ui.exams.ExamEditViewModel
import com.optikpuan.okuyucu.ui.exams.ExamListScreen
import com.optikpuan.okuyucu.ui.exams.ExamListViewModel
import com.optikpuan.okuyucu.ui.importer.ImportScreen
import com.optikpuan.okuyucu.ui.importer.ImportViewModel
import com.optikpuan.okuyucu.ui.scan.TryReadScreen
import com.optikpuan.okuyucu.ui.scan.TryReadViewModel
import com.optikpuan.okuyucu.ui.students.ClassDetailScreen
import com.optikpuan.okuyucu.ui.students.ClassDetailViewModel
import java.io.File

@Composable
fun AppNav(repository: SchoolRepository, exams: ExamRepository) {
    val nav = rememberNavController()
    val classArgument = navArgument("classId") { type = NavType.LongType }
    val examArgument = navArgument("examId") { type = NavType.LongType }

    NavHost(nav, startDestination = "classes") {
        composable("classes") {
            val vm = viewModel<ClassListViewModel>(
                factory = viewModelFactory { initializer { ClassListViewModel(repository) } },
            )
            ClassListScreen(
                vm,
                onOpen = { nav.navigate("class/$it") },
                bottomBar = { BottomBar(nav, "classes") },
            )
        }
        composable("class/{classId}", listOf(classArgument)) { entry ->
            val classId = entry.arguments!!.getLong("classId")
            val vm = viewModel<ClassDetailViewModel>(
                factory = viewModelFactory { initializer { ClassDetailViewModel(repository, classId) } },
            )
            ClassDetailScreen(
                vm,
                onBack = dropUnlessResumed { nav.popBackStack() },
                onImport = { uri -> nav.navigate("import/$classId?uri=${Uri.encode(uri.toString())}") },
            )
        }
        composable(
            "import/{classId}?uri={uri}",
            listOf(classArgument, navArgument("uri") { type = NavType.StringType }),
        ) { entry ->
            val classId = entry.arguments!!.getLong("classId")
            val uri = Uri.parse(entry.arguments!!.getString("uri")!!)
            val resolver = LocalContext.current.applicationContext.contentResolver
            val vm = viewModel<ImportViewModel>(
                factory = viewModelFactory {
                    initializer {
                        ImportViewModel(repository, classId) { ImportViewModel.readBytes(resolver, uri) }
                    }
                },
            )
            ImportScreen(vm, onDone = dropUnlessResumed { nav.popBackStack() })
        }
        composable("exams") {
            val vm = viewModel<ExamListViewModel>(
                factory = viewModelFactory { initializer { ExamListViewModel(exams, repository) } },
            )
            ExamListScreen(
                vm,
                onOpen = { nav.navigate("exam/$it") },
                onAdd = { nav.navigate("edit-exam/0") },
                bottomBar = { BottomBar(nav, "exams") },
            )
        }
        composable("edit-exam/{examId}", listOf(examArgument)) { entry ->
            val examId = entry.arguments!!.getLong("examId")
            val vm = viewModel<ExamEditViewModel>(
                factory = viewModelFactory { initializer { ExamEditViewModel(exams, repository, examId) } },
            )
            ExamEditScreen(
                vm,
                onBack = { nav.popBackStack() },
                onSaved = { saved ->
                    nav.popBackStack()
                    // Yeni sınavda doğrudan form basma ekranına geçilir.
                    if (examId == 0L) nav.navigate("exam/$saved")
                },
            )
        }
        composable("exam/{examId}", listOf(examArgument)) { entry ->
            val examId = entry.arguments!!.getLong("examId")
            val formsDir = File(LocalContext.current.cacheDir, "forms")
            val vm = viewModel<ExamDetailViewModel>(
                factory = viewModelFactory {
                    initializer { ExamDetailViewModel(exams, repository, examId, formsDir) }
                },
            )
            ExamDetailScreen(
                vm,
                onBack = dropUnlessResumed { nav.popBackStack() },
                onEdit = dropUnlessResumed { nav.navigate("edit-exam/$examId") },
                onTryRead = dropUnlessResumed { nav.navigate("try-read/$examId") },
            )
        }
        composable("try-read/{examId}", listOf(examArgument)) { entry ->
            val examId = entry.arguments!!.getLong("examId")
            val context = LocalContext.current.applicationContext
            val vm = viewModel<TryReadViewModel>(
                factory = viewModelFactory {
                    initializer { TryReadViewModel(exams, repository, examId, OpenCvPhotoReader(context)) }
                },
            )
            TryReadScreen(vm, onBack = dropUnlessResumed { nav.popBackStack() })
        }
    }
}

@Composable
private fun BottomBar(nav: NavController, current: String) {
    NavigationBar {
        listOf(
            Triple("classes", R.string.classes_title, R.drawable.ic_classes),
            Triple("exams", R.string.exams_title, R.drawable.ic_exams),
        ).forEach { (route, label, icon) ->
            NavigationBarItem(
                selected = route == current,
                onClick = {
                    if (route != current) {
                        nav.navigate(route) {
                            popUpTo("classes") { saveState = true }
                            launchSingleTop = true
                            restoreState = true
                        }
                    }
                },
                icon = { Icon(painterResource(icon), null) },
                label = { Text(stringResource(label)) },
            )
        }
    }
}
