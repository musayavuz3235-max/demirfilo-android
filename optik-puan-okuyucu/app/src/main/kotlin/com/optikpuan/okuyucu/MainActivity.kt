package com.optikpuan.okuyucu

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import com.optikpuan.okuyucu.ui.AppNav
import com.optikpuan.okuyucu.ui.theme.OptikTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val app = application as OptikApp
        setContent {
            OptikTheme {
                AppNav(app.repository, app.examRepository)
            }
        }
    }
}
