package com.optikpuan.okuyucu

import android.app.Application
import com.optikpuan.okuyucu.data.AppDatabase
import com.optikpuan.okuyucu.data.ExamRepository
import com.optikpuan.okuyucu.data.SchoolRepository

class OptikApp : Application() {
    val database by lazy { AppDatabase.create(this) }
    val repository by lazy { SchoolRepository(database) }
    val examRepository by lazy { ExamRepository(database) }
}
