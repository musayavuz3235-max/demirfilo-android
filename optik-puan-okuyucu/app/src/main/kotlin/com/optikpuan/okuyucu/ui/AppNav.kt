package com.optikpuan.okuyucu.ui

import android.net.Uri
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.dropUnlessResumed
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.optikpuan.okuyucu.data.SchoolRepository
import com.optikpuan.okuyucu.ui.classes.ClassListScreen
import com.optikpuan.okuyucu.ui.classes.ClassListViewModel
import com.optikpuan.okuyucu.ui.importer.ImportScreen
import com.optikpuan.okuyucu.ui.importer.ImportViewModel
import com.optikpuan.okuyucu.ui.students.ClassDetailScreen
import com.optikpuan.okuyucu.ui.students.ClassDetailViewModel

@Composable
fun AppNav(repository: SchoolRepository) {
    val nav = rememberNavController()
    val classArgument = navArgument("classId") { type = NavType.LongType }

    NavHost(nav, startDestination = "classes") {
        composable("classes") {
            val vm = viewModel<ClassListViewModel>(
                factory = viewModelFactory { initializer { ClassListViewModel(repository) } },
            )
            ClassListScreen(vm, onOpen = { nav.navigate("class/$it") })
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
    }
}
