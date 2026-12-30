import org.jetbrains.kotlin.gradle.dsl.JvmTarget

// Android'e bağlı olmayan mantık: bilgisayarda da test edilebilir.
plugins {
    alias(libs.plugins.kotlin.jvm)
}

java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}

kotlin {
    compilerOptions { jvmTarget.set(JvmTarget.JVM_17) }
}

dependencies {
    implementation(libs.jxl) { exclude(group = "log4j") }
    implementation(libs.zxing.core)
    testImplementation(libs.junit)
    testImplementation(libs.opencv.desktop)
    testImplementation(libs.zxing.javase)
}
