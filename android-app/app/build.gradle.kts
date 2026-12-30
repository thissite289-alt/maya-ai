plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
    id("com.google.devtools.ksp") // Room compiler
}

android {
    namespace = "com.maya"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.maya"
        minSdk = 26          // Android 8.0+ — প্রায় সব ফোনে চলবে
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }
    buildFeatures { compose = true }
    // Fix: Java 1.8 vs Kotlin 17 mismatch (KSP error) — দুটোই 17 করা হলো
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.activity:activity-compose:1.9.2")
    implementation(platform("androidx.compose:compose-bom:2024.09.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
    implementation("com.squareup.okhttp3:okhttp:4.12.0")  // Groq ফ্রি API এর জন্য
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.4")  // lifecycleScope-এর জন্য (explicit)
    implementation("androidx.security:security-crypto:1.1.0-alpha06")  // Groq key encrypted save (A9)
    // Phase 3: অফলাইন AI (MediaPipe LLM/Gemma) — model ফাইল ফোনে রাখতে হয়
    implementation("com.google.mediapipe:tasks-genai:0.10.14")
    // Phase 3: ML Kit OCR (স্ক্রিনের ছবি থেকে লেখা পড়া)
    implementation("com.google.mlkit:text-recognition:16.0.0")
    // Phase 5: WorkManager schedule
    implementation("androidx.work:work-runtime-ktx:2.9.1")
    // Phase 6: Room DB memory
    implementation("androidx.room:room-runtime:2.6.1")
    implementation("androidx.room:room-ktx:2.6.1")
    ksp("androidx.room:room-compiler:2.6.1")
}
