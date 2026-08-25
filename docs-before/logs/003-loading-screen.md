# Section Information
- **Section Number**: 03
- **Section Name**: Loading Screen
- **Current Version**: 1.0.0

---

# Objective
Membangun pengalaman *Loading Screen* sinematik sebagai interaksi pertama bagi pengunjung di Project Aurora. Memenuhi standar emosional dengan menghindari komponen memuat (spinner) standar, dan menggantikannya dengan sistem *pipeline loading* yang modular, ekstensibel, serta menampilkan teks yang menyentuh hati secara dinamis.

---

# Summary
Telah diimplementasikan struktur *Loading Feature* menggunakan arsitektur berbasis fitur yang diisolasi di folder `features/loading`. Alih-alih membuat animasi 0 ke 100 secara statis, telah dibuat *Loading Pipeline Service* yang mampu mengelola dan menjadwalkan tugas *asynchronous* yang nyata (seperti inisialisasi tema, *audio prep*, dan *asset prep*). *Hook* dan komponen UI memisahkan secara ketat tanggung jawab (*single responsibility principle*) antara logika state, visualisasi *overlay*, latar belakang, dan animasi.

---

# Folder Changes
- Dibuat struktur baru: `features/loading/` dengan sub-folder `animations`, `components`, `constants`, `hooks`, `services`, `utils`.

---

# Files Created

## Types
- `features/loading/types.ts`: Mendefinisikan kontrak kuat untuk `LoadingTask`, `LoadingStage`, `LoadingStatus`, dll.

## Constants
- `features/loading/constants/messages.ts`: Mapping progres ke teks sinematik ("Preparing your journey...", dll).
- `features/loading/constants/config.ts`: Konfigurasi *timing* (minLoadingTime).
- `features/loading/constants/animations.ts`: Referensi durasi *Framer Motion*.

## Utilities
- `features/loading/utils/calculateProgress.ts`: Logika kalkulasi progres terpisah dari komponen.
- `features/loading/utils/formatLoadingMessage.ts`: Utilitas untuk memetakan progres (0-100) ke teks yang tepat.

## Services
- `features/loading/services/loading-pipeline.ts`: *Orchestrator singleton* (`loadingPipeline`) yang menjalankan daftar tugas (`LoadingTask`) secara berurutan sesuai tahap (*stages*).

## Hooks
- `features/loading/hooks/useLoading.ts`: *Single source of truth* untuk *state loading* (`progress`, `currentMessage`, `isReady`, `start`, `finish`).

## Animations
- `features/loading/animations/loadingVariants.ts`: *Preset variants Framer Motion* yang *reusable* (`fadeOverlayVariants`, `logoVariants`, `textFadeVariants`).

## Components
- `features/loading/components/LoadingScreen.tsx`: *Orchestrator* UI utama.
- `features/loading/components/LoadingOverlay.tsx`: *Wrapper overlay fixed*.
- `features/loading/components/LoadingBackground.tsx`: Animasi latar berkesan *ambient glow* menggunakan deteksi *Reduced Motion*.
- `features/loading/components/LoadingLogo.tsx`: Placeholder *Logo* dengan kilauan.
- `features/loading/components/LoadingMessage.tsx`: Penampil teks pesan sinematik.
- `features/loading/components/LoadingProgress.tsx`: Penampil bilah progres.

## Manifest
- `features/loading/manifest.ts` & `index.ts`: Ekspor fitur modular dan sesuai dengan kontrak `FeatureManifest`.

---

# Files Modified

## Providers
- `providers/LoadingProvider.tsx`: Dibuat *provider lightweight* sebagai manajer UI tingkat atas (`isLoading` state).
- `providers/AppProviders.tsx`: Di-update untuk membungkus `AudioProvider` dengan `LoadingProvider`.

## Core Layout & Registry
- `app/layout.tsx`: Disematkan `<LoadingScreen />` secara statis pada lapisan paling atas layout.
- `constants/sections.ts`: Mengimpor `LoadingManifest` dari modul fiturnya untuk memelihara *Single Source of Truth*.

---

# Architecture Decisions
- **Pipeline Over Timers**: Mengganti sistem memuat simulatif menjadi *pipeline promise-based*. Komponen bisa mendaftar dengan `loadingPipeline.registerTask()`.
- **Strict Separation of Concerns**: UI hanya bereaksi terhadap state, *hook* menghubungkan layanan dengan komponen, dan layanan murni *vanilla TypeScript*.
- **Feature Encapsulation**: Seluruh ekosistem spesifik pemuatan diisolasi dengan ketat dalam folder fitur `loading`, mencegah polusi logika ke komponen global.

---

# Design Decisions
- **Premium Calmness**: Meniadakan interaksi pengguna yang tidak perlu selama pemuatan. Meniadakan kilatan putih/tampilan kasar.
- **Micro-interactions**: Efek kilau asimetris (skewed gradient) pada logo, dan cahaya aurora yang memudar-mudah dengan siklus lambat (10-15s).

---

# Technical Debt
- Saat ini *task* dalam `loadingPipeline` diisi dengan *dummy timeouts* di dalam `useLoading.ts` untuk mensimulasikan waktu persiapan karena arsitektur fitur *database/asset* yang sesungguhnya (seperti prefetch gambar dari Supabase) belum ada. Fitur mendatang harus mengganti *dummy task* ini dengan janji asinkron sejati.

---

# Stabilization Pass 1

Telah dilakukan *stabilization pass* dengan penyesuaian arsitektur berikut:
- **Hydration Mismatch**: Ditambahkan penanganan sinkronisasi *render* klien dan server di dalam `LoadingBackground.tsx` menggunakan status `isMounted` dan penundaan animasi (dengan *disable rule eslint* lokal) sehingga server dan *client-first render* menghasilkan markah HTML yang identik sebelum mengambil alih secara penuh.
- **Graceful Audio Missing Assets**: `AudioProvider` diperbaiki agar `Howl` tidak mengulang log galat jaringan 404 ketika berkas pramuat belum tersedia. Menggunakan pelacak interupsi (*Set* berbasis URL) untuk hanya menampilkan peringatan log sekali. Preload `SFX` kini dieksekusi secara aman menggunakan dependensi kosong agar tidak menyebabkan *loop rendering* saat pengaturan diubah.

---

# Verification Results
- **ESLint**: LULUS (Semua peringatan signifikan dan masalah cascading state diselesaikan. Inisialisasi awal ke status 'loading' memecahkan peringatan React).
- **TypeScript**: LULUS (Tipe di-enforce menggunakan antarmuka ekstensibel dan tidak ada objek literal anonim pada manifest).
- **Build**: LULUS (Optimalisasi berjalan normal dengan Next.js / Turbopack).

---

# Future Dependencies
- **Supabase Asset Loader**: Saat gambar galeri akan ditambahkan, modul-modul ini harus mendaftar ke *loading pipeline*.
- **Audio Preloading**: Fitur musik latar nantinya akan memanfaatkan tahap `audio_prep` di dalam antrean pemuatan.

---

# Notes For Next AI
- Fitur *Loading* sudah terintegrasi ke dalam *root layout*. Anda **TIDAK PERLU** merender atau memanipulasinya lagi dari dalam halaman (page.tsx).
- Untuk menjalankan inisialisasi yang kompleks di awal (seperti validasi auth, pre-fetch data), silakan import `loadingPipeline` dari `@/features/loading/services/loading-pipeline` dan jalankan `.registerTask()`.
- Tetap pertahankan `AppProviders` sebagai wadah dari semua status logis global.

---

# Stabilization Pass 2 (Animated Background Hydration Mismatch)

Telah dilakukan *stabilization pass* lanjutan khusus untuk membasmi *hydration mismatch* yang disebabkan oleh komponen `AnimatedBackground`.

**Root Cause:**
Komponen `AnimatedBackground` secara otomatis merender susunan DOM yang berbeda-beda berdasarkan status API aksesibilitas `window.matchMedia` (melalui *hook* `useReducedMotion`). Mengingat API `window` tidak ada saat fase *Server-Side Rendering* (SSR), SSR hanya akan menghasilkan satu varian secara acak/statis (biasanya varian 3 elemen div dasar). Begitu klien mengambil alih (fase *hydration*), *hook* membaca bahwa *reduced motion* tidak aktif dan memaksakan varian 6 elemen animasi `motion.div`. Perbedaan markup inilah yang membangkitkan galat hidrasi kronis di Next.js.

**Implemented Solution:**
Mengingat komponen `AnimatedBackground` sepenuhnya bersifat hiasan dekoratif, solusi yang direkomendasikan adalah mengonversinya menjadi komponen eksklusif klien (*client-only*).
Oleh karena itu, komponen pembungkus (wrapper) `AnimatedBackgroundClient.tsx` diciptakan. Di dalam pembungkus ini, komponen hiasan dimuat melalui instruksi `next/dynamic` dengan konfigurasi `{ ssr: false }`. Strategi ini secara drastis menghapus eksekusi rendering server dari komponen dekoratif ini; sehingga server tidak me-render tag HTML terkait sama sekali, dan hal ini menghindarkan DOM dari risiko hidrasi sambil memelihara identitas visual seutuhnya pada *first client render*.

---

# Stabilization Pass 3 (Audio Architecture & 404 Prevention)

Telah dilakukan perbaikan akhir untuk arsitektur audio guna mencegah berkas *placeholder* palsu menghasilkan galat jaringan 404 yang tidak diinginkan di *console*.

**Root Cause:**
`AudioProvider` sebelumnya melakukan inisialisasi `Howler` secara agresif dengan rute berkas fiktif (mis. `/audio/bg-placeholder.mp3`), yang memaksa peramban untuk mencoba mengunduhnya segera setelah di-*mount*, sehingga memenuhi *console* dengan galat jaringan bertubi-tubi.

**Implemented Solution:**
Seluruh URL *hardcoded* dihapus dari dalam penyedia (provider). Saya memperkenalkan **Audio Manifest** terpusat (`constants/audio.ts`) sebagai satu-satunya *Source of Truth* konfigurasi aset audio.
- Jika manifes untuk trek atau efek suara (*SFX*) tertentu dibiarkan kosong, `AudioProvider` tidak akan menginstruksikan `Howl` untuk berbuat apa pun (bersikap pasif mutlak), menghemat daya komputasi dan menghindari permintaan jaringan 404.
- API Publik (`togglePlay`, `changeTrack`, dsb.) dipertahankan sama, namun secara diam-diam membatalkan eksekusi (fail gracefully) jika instansiasi Howl belum terjadi karena tidak adanya konfigurasi URL aset di manifes.
- Di masa mendatang, modul apa pun yang membutuhkan integrasi audio hanya perlu me-register rutenya di dalam `AUDIO_MANIFEST`, tanpa mengubah kode penyedia inti (*Open-Closed Principle*).
