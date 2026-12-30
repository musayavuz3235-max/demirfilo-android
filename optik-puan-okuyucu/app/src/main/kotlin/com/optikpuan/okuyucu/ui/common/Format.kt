package com.optikpuan.okuyucu.ui.common

import java.time.LocalDate
import java.time.format.DateTimeFormatter

private val dateFormat = DateTimeFormatter.ofPattern("dd.MM.yyyy")

/** 1970'ten bu yana gün sayısı -> "12.01.2027". */
fun formatDate(epochDay: Long): String = LocalDate.ofEpochDay(epochDay).format(dateFormat)
