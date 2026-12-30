package com.optikpuan.okuyucu.core.importer

import java.io.ByteArrayInputStream
import jxl.Workbook
import jxl.WorkbookSettings

/** Eski Excel (.xls, 97-2003) okuyucu. e-Okul çıktıları bu biçimde gelebilir. */
internal object XlsReader {

    fun read(bytes: ByteArray): List<Sheet> {
        val settings = WorkbookSettings().apply {
            encoding = "Cp1254"
            setSuppressWarnings(true)
        }
        val workbook = Workbook.getWorkbook(ByteArrayInputStream(bytes), settings)
        try {
            return workbook.sheets.map { sheet ->
                val rows = (0 until sheet.rows).map { r ->
                    sheet.getRow(r).map { it.contents.trim() }
                }
                Sheet(sheet.name, rows)
            }
        } finally {
            workbook.close()
        }
    }
}
