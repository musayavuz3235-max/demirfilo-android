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
    // OpenCV'nin Java arayüzü iki pakette de aynı: telefonda Android sürümü
    // (app modülü), testlerde masaüstü sürümü yüklenir.
    compileOnly(libs.opencv.desktop)
    testImplementation(libs.opencv.desktop)
    testImplementation(libs.zxing.javase)
}

tasks.test {
    maxHeapSize = "2g"
    testLogging { showStandardStreams = true }
    // Uzun sinama: ./gradlew :core:test -PokumaDeneme=2000
    providers.gradleProperty("okumaDeneme").orNull?.let { systemProperty("okuma.deneme", it) }
}
