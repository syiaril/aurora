# Section Information
- **Section Number**: 02
- **Section Name**: Global Theme, Layout & Navigation
- **Current Version**: 1.0.0

---

# Objective
Membangun fondasi tata letak (*layout*) dan pengalaman pengguna global yang meliputi navigasi dinamis, sistem tema, *audio state*, dan *wrapper* halaman. Implementasi ini harus modular, *reusable*, dan *mobile-first* agar bagian (*sections*) selanjutnya hanya perlu diimpor tanpa konfigurasi tambahan pada tingkat global.

---

# Summary
Telah diimplementasikan struktur *Registry* berbasis manifest (*Feature Manifest*) di mana semua fitur yang direncanakan didaftarkan dalam `constants/sections.ts`. Sistem *Floating Navigation* membaca registry ini dan meng-render menu secara dinamis, yang bisa menghilang (*auto-hide*) ketika di-*scroll* ke bawah. Background interaktif GPU-accelerated (`AnimatedBackground`) juga ditambahkan tanpa memengaruhi performa (*Lighthouse optimized* dan *reduced motion safe*). *Audio Provider* telah disempurnakan dengan persistensi `localStorage`. 

---

# Files Created

- **`constants/theme.ts`**: Menyimpan semua *design tokens* (*colors, spacing, shadows, blur, zIndex, breakpoints*) untuk mencegah nilai *hardcode* di seluruh aplikasi.
- **`types/navigation.ts`**: Mendefinisikan tipe data untuk `FeatureManifest`, `NavigationItem`, dan `FeatureFlags` yang menjadi pondasi kuat (TypeScript) untuk integrasi seluruh *sections*.
- **`constants/sections.ts`**: Memuat `SECTION_REGISTRY` sebagai *Single Source of Truth* untuk urutan fitur, visibilitas, metadata animasi, dan dukungan *lazy load* atau *deep link*.
- **`constants/settings.ts`**: Menyimpan konfigurasi aplikasi global (*feature flags*) dan *audio defaults*.
- **`hooks/useScrollDirection.ts`**: *Hook* untuk mendeteksi arah *scroll* (atas/bawah) dengan sinkronisasi *state* yang lazim digunakan untuk logika *auto-hide* pada navigasi.
- **`hooks/useScrollProgress.ts`**: *Hook* untuk mendapatkan nilai *progress scroll* (0-1).
- **`hooks/useIntersectionObserver.ts`**: *Hook* pendeteksi interaksi *viewport* berbasis performa (digunakan untuk *scroll-spy* navigasi).
- **`hooks/useMediaQuery.ts`**: *Hook* dinamis untuk membaca ukuran layar yang sinkron dengan *breakpoints* yang di-*set* di tema.
- **`components/background/AnimatedBackground.tsx`**: Komponen GPU-accelerated yang menampilkan *gradient* melayang secara perlahan (tersembunyi/statis ketika *Reduced Motion* aktif).
- **`components/layout/Wrappers.tsx`**: Modul yang mengekspor `AppLayout`, `PageLayout`, `SectionLayout`, `ContentContainer`, `MobileContainer`, dan `DesktopContainer`.
- **`components/layout/SectionTransition.tsx`**: *Wrapper motion* (*Framer Motion*) agar setiap *section* yang masuk ke layar memiliki transisi lembut yang konsisten.
- **`components/navigation/FloatingNav.tsx`**: Komponen *Glassmorphism* navigasi. Mengambang di atas (*desktop*) dan bawah (*mobile*), memiliki *scroll-spy* otomatis, dan menyembunyikan diri saat layar di-*scroll* ke bawah.

---

# Files Modified

- **`providers/AudioProvider.tsx`**: Ditambahkan fitur `localStorage` untuk memori preferensi *volume/mute*, sistem anti-autoplay di load awal, dan *engine* mutiple-track untuk efek suara (*SFX*) dan pergantian musik (*BGM*).
- **`app/layout.tsx`**: Mengganti `AmbientBackground` standar dengan `AnimatedBackground` yang baru dibuat, menambahkan `FloatingNav`, dan membungkus *children* dengan `AppLayout`.
- **`app/page.tsx`**: Mengimplementasikan `PageLayout`, `SectionLayout`, dan `SectionTransition`. Ditambahkan bagian *dummy* (untuk menguji *scroll* navigasi sementara).

---

# Components

- **`FloatingNav`**: Tanggung jawab *scroll-spy navigation*. Dapat digunakan kembali meskipun bagian (*section*) baru ditambah.
- **`AnimatedBackground`**: Tanggung jawab estetika visual layar belakang global.
- **`SectionTransition`**: Membungkus logika animasi ketika *section* muncul di layar. Sangat *reusable*.
- **`AppLayout`, `PageLayout`, `SectionLayout`**, dkk.: *Wrappers* agar *developer* selanjutnya tidak perlu mengatur *max-width* atau sinkronisasi tinggi *section*.

---

# Architecture Decisions

- **Configuration-Driven Navigation**: Tidak ada *link HTML hardcode* di `FloatingNav`. Ia meng-ekstrak rute dari `SECTION_REGISTRY`. Hal ini memudahkan ekspansi (*Deep linking*, sistem *unlock* seperti ruangan rahasia) ke depannya.
- **Lazy State Hooks**: Penggunaan `useState(() => window.scrollY)` pada *hooks* `useScrollDirection` dan `useMediaQuery` digunakan untuk menghindari *Re-render cascade* (React *setState in effect warning*) dan mengoptimasi performa hidrasi komponen klien.
- **GPU Animations**: Transisi gradien hanya memodifikasi parameter *opacity*, *x*, *y*, dan *scale*, guna memastikan 60FPS di *mobile browser*.

---

# Verification Results

- **ESLint**: LULUS (Semua error *casing effect state* telah diperbaiki)
- **TypeScript**: LULUS (`npx tsc --noEmit` bersih, tidak ada *any* atau relasi tipe statis yang bocor)
- **Build**: LULUS (`npm run build` sukses, `Turbopack` berjalan normal dalam <7 detik)

---

# Integration

Bagian (Section) ini berintegrasi erat dengan *Theme system* secara otomatis di seluruh komponen. `Section Registry` memungkinkan bagian yang akan dibuat selanjutnya (Misal: **Timeline**, **Intro**) langsung otomatis terbaca dan diakomodir oleh `FloatingNav` asalkan diregistrasi di *Manifest*.

---

# Future Dependencies

Pengembang berikutnya (*Next AI*) bisa menggunakan `SectionLayout` dan `SectionTransition` untuk membungkus konten ceritanya. Setiap fitur baru yang perlu ditambahkan secara sederhana cukup diimpor ke dalam array `SECTION_REGISTRY`. Semua sistem visual/animasi akan menyerap hal itu.

---

# Notes For Next AI

- Harap **TIDAK mengubah** properti ID `SECTION_REGISTRY` secara sembarangan, karena navigasi (`FloatingNav`) menggunakan ID tersebut sebagai `#hash-target` dan *scroll observer*.
- Harap selalu import `cn` utility dari `@/utils` (bukan dari direktori spesifik di dalamnya) sesuai pembaruan terbaru.
- Komponen penceritaan harus dibungkus dengan `<SectionLayout id="your-id">` agar masuk akal pada respons *mobile-first*.
