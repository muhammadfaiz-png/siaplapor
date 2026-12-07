---
name: civic-tech-design-system
description: Design system and UI/UX vibe coding guidelines for government, civic-tech, public service, and multi-role dashboard web applications (adapted from SIAP Lapor Kota Bandar Lampung). Use when building landing pages, authentication screens, citizen complaint portals, admin command centers, or field officer operational dashboards using Tailwind CSS.
---

# Civic-Tech & Municipal Portal Design System (Vibe Coding Skill)

Gunakan panduan ini setiap kali membangun atau memperbarui antarmuka aplikasi layanan publik, sistem informasi pemerintahan, atau dasbor operasional multi-peran (*multi-role RBAC*) berbasis **HTML + Tailwind CSS**.

---

## 1. Filosofi Desain & Estetika ("Civic Trust & Operational Clarity")

- **Nuansa Visual:** Bersih, otoritatif, transparan, dan modern (*Institutional Civic-Tech*). Mengutamakan keterbacaan tinggi, hierarki informasi yang tegas, dan rasa aman bagi pengguna.
- **Permukaan Tanpa Garis Kasar (*Borderless Elevation*):** Hindari penggunaan garis pembatas (`border`) yang berat pada kartu atau layout utama. Gunakan perbedaan kontras warna permukaan (`surface-container-lowest` di atas `surface` / `background`) serta bayangan halus (`shadow-sm`, `shadow-[0_1px_8px_rgba(0,0,0,0.04)]`) untuk memisahkan elemen.
- **Kepadatan Informasi Terstruktur:** Gunakan tata letak grid 12 kolom (`grid-cols-12`) dan pola *Bento Grid* untuk menyajikan metrik KPI, filter cepat, dan tabel data tanpa terasa sesak.

---

## 2. Konfigurasi Warna (Material 3 Semantic Tokens)

Sertakan konfigurasi palet warna berikut di dalam `tailwind.config`:

### Palet Utama
| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| `primary` | `#00254a` | Navy otoritatif (judul utama, tombol primer, banner hero/header) |
| `primary-container` | `#173b65` | Aksen kontainer primer, item navigasi sidebar aktif |
| `on-primary` | `#ffffff` | Teks/ikon di atas `primary` dan `primary-container` |
| `primary-fixed` | `#d4e3ff` | Latar badge status selesai / sorotan lembut |
| `secondary` | `#0051d5` | Biru elektrik untuk CTA interaktif, tautan, indikator progres aktif |
| `secondary-container` | `#316bf3` | Lencana status berjalan (*Diproses*), aksen indikator *live* |
| `secondary-fixed` | `#dbe1ff` | Latar ikon lingkaran, badge informasi ringan |
| `tertiary-fixed` | `#ffdf99` | Sorotan aksen hangat (CTA sekunder hero, status *Menunggu Verifikasi*) |
| `tertiary-container` | `#4b3700` | Teks kontras tinggi untuk elemen peringatan ringan |
| `error` | `#ba1a1a` | Status darurat/prioritas tinggi, penolakan, tombol keluar |
| `error-container` | `#ffdad6` | Banner peringatan darurat & badge penolakan |

### Hierarki Permukaan (*Surface Tones*)
| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| `background` / `surface` | `#f8f9ff` | Kanvas latar belakang utama halaman |
| `surface-container-lowest` | `#ffffff` | Kartu utama (*elevated cards*), tabel, modal, sidebar, navbar |
| `surface-container-low` | `#eff4ff` | Header tabel, kotak sub-info di dalam kartu, input form |
| `surface-container` | `#e5eeff` | Pill filter, container tab, latar elemen netral |
| `surface-container-high` | `#dce9ff` | Hover state tombol sekunder, track progress bar |
| `surface-container-highest` | `#d3e4fe` | Garis penghubung stepper, pemisah halus |
| `on-surface` | `#0b1c30` | Teks isi utama (*high-contrast dark navy*) |
| `on-surface-variant` | `#43474f` | Teks deskripsi sekunder, label metadata |
| `outline` | `#73777f` | Teks placeholder, ikon non-aktif, keterangan waktu |

---

## 3. Tipografi & Skala Ukuran (`Inter` + `Material Symbols Outlined`)

Gunakan font **Inter** sebagai font utama dan **Material Symbols Outlined** untuk seluruh ikonografi.

- **Display (`display-lg`):** `48px` / line-height `56px` / `font-bold` / tracking `-0.02em` — *Angka statistik besar pada kartu KPI.*
- **Headline Large (`headline-lg`):** `32px` / line-height `40px` / `font-semibold` — *Judul utama halaman (Hero & Page Header).*
- **Headline Medium (`headline-md`):** `24px` / line-height `32px` / `font-semibold` — *Judul seksi utama & kartu form.*
- **Headline Small (`headline-sm`):** `20px` / line-height `28px` / `font-semibold` — *Sub-judul kartu & nomor tiket.*
- **Title Medium (`title-md`):** `16px` / line-height `24px` / `font-semibold` — *Judul kartu kecil, item navigasi aktif, judul baris tabel.*
- **Body Medium (`body-md`):** `14px` / line-height `22px` / `font-normal` — *Teks paragraf standar & isian input.*
- **Body Small (`body-sm`):** `13px` / line-height `18px` / `font-normal` — *Sel tabel, deskripsi ringkas kartu.*
- **Label Medium (`label-md`):** `14px` / line-height `20px` / `font-medium` — *Label input form, teks tombol.*
- **Label Small (`label-sm`):** `12px` / line-height `16px` / `font-semibold` — *Badge status (*pill*), header kolom tabel.*
- **Caption (`caption`):** `11px` / line-height `14px` / `font-medium` / tracking `0.03em` — *Timestamp, koordinat GPS, metadata kecil.*
- **Monospace (`font-mono`):** Wajib digunakan untuk **Nomor Tiket** (`#BL-202505-0042`), **NIK/NIP**, **Koordinat GPS**, dan **Timestamp**.

---

## 4. Sistem Spasi & Radius Sudut

- **Radius Sudut:**
  - `rounded-lg` (`0.5rem`): Input form, tombol aksi, item navigasi sidebar, kotak sub-konten.
  - `rounded-xl` (`0.75rem`): Kartu utama, tabel wrapper, banner peringatan, panel split-layout.
  - `rounded-full`: Badge status (*pill*), avatar pengguna, indikator status *live* (`animate-ping`).
- **Skala Spasi Kustom:**
  - `space-xs` (`0.25rem`), `space-sm` (`0.5rem`), `space-md` (`1rem`), `space-lg` (`1.5rem`), `space-xl` (`2rem`), `space-2xl` (`3rem`).

---

## 5. Pola Arsitektur Tata Letak (4 Pola Utama)

Pilih arsitektur halaman sesuai dengan peran pengguna (*RBAC*):

1. **Halaman Publik / Landing Page (`web_standard`):**
   - Top Navbar fixed (`h-16 bg-surface/90 backdrop-blur-xl`) dengan logo, tautan navigasi, dan tombol *Masuk/Daftar*.
   - Hero Split 12 kolom (`7 cols` proposisi nilai & CTA + `5 cols` widget interaktif *Lacak Tiket* dengan aksen gradien atas `from-primary via-secondary to-tertiary-fixed-dim`).
   - Banner statistik gelap (`bg-primary text-on-primary`) dengan 5 kartu metrik transparan (`bg-primary-container/60 backdrop-blur`).
   - Bento Grid 4 kolom untuk kategori layanan & 4 langkah alur kerja (*stepper*).
2. **Halaman Autentikasi & Registrasi (`web_blank`):**
   - Kontainer tengah (`max-w-6xl` / `max-w-7xl`) terbagi dua kolom (`5 cols` panel branding instansi berlatar `bg-primary` / `bg-primary-container` dengan kutipan & kontak darurat + `7 cols` formulir putih bersih).
   - Gunakan *Role Switcher Tab* (`Masyarakat` vs `Aparatur / Petugas`) untuk login multi-akses dalam satu halaman.
3. **Dasbor Admin & Portal Warga (`web_dashboard`):**
   - **Sidebar Kiri Fixed:** Lebar `w-64` (Portal Warga/OPD) atau `w-72` (Admin Pusat) berlatar `bg-surface-container-lowest`, menu aktif menggunakan `bg-primary-container text-on-primary rounded-lg`, dilengkapi indikator status server/layanan di bagian bawah.
   - **Top Header Fixed:** Tinggi `h-16 bg-surface/90 backdrop-blur-xl`, berisi kolom pencarian global, indikator zona waktu (`WIB: UTC+7`), ikon notifikasi dengan titik merah/biru, dan profil pengguna.
   - **Konten Utama:** Area `pl-64` / `pl-72` dan `pt-16` dengan grid kartu metrik KPI di bagian atas, diikuti bar filter cepat, dan tabel data responsif (`overflow-x-auto`).
4. **Antarmuka Petugas Lapangan / Mobile-First (`web_standard`):**
   - Header atas ringkas tanpa sidebar agar layar luas untuk peta dan unggah foto lapangan.
   - Kartu tugas berbasis status (*Task Cards*) yang memuat badge prioritas, progress bar persentase, pratinjau peta statis GPS, dan tombol aksi cepat (*Lihat Detail*, *Buka Google Maps*, *Update Penanganan*).

---

## 6. Komponen UI Wajib & Konvensi Status

### Badge Status Siklus Hidup Tiket (Konsisten di Seluruh Halaman)
- **Diajukan / Menunggu Verifikasi:** `bg-tertiary-fixed text-on-tertiary-fixed` (atau `bg-amber-100 text-amber-800`)
- **Menunggu Penanganan (Disposisi OPD):** `bg-surface-variant text-primary` (atau `bg-purple-100 text-purple-800`)
- **Sedang Diproses (Lapangan):** `bg-secondary-fixed text-on-secondary-fixed` atau `bg-secondary-container text-on-secondary-container`
- **Selesai Ditangani:** `bg-primary-fixed text-on-primary-fixed` (atau `bg-emerald-100 text-emerald-800`)
- **Ditolak / Prioritas Darurat:** `bg-error-container text-on-error-container`

### Komponen Khusus Civic-Tech
- **Auto-Routing Pill:** Kotak informasi dinamis (`bg-surface-container-low`) di bawah dropdown kategori yang menampilkan instansi tujuan disposisi secara otomatis (*"Disposisi Otomatis: Dinas PUPR"*).
- **Geotagging Map Frame:** Pratinjau peta ber-sudut `rounded-xl` dengan *HUD Overlay* di pojok kiri bawah yang menampilkan koordinat `Lat, Long` dalam font monospace serta tingkat akurasi GPS.
- **Forensic Photo Evidence Card:** Kartu lampiran foto rasio `aspect-video` dengan gradien gelap di bagian bawah (`from-primary/80 via-transparent`) yang menampilkan waktu pengambilan (`WIB`) dan validasi koordinat GPS.
- **Audit Trail Timeline:** Garis vertikal (`before:w-[2px] before:bg-surface-container-high`) dengan node ikon bulat ber-cincin (`ring-4 ring-surface-container-lowest`) yang mencatat kronologi tindakan dari pelapor, admin pusat, admin OPD, hingga petugas lapangan.

---

## 7. Aturan Teknis & Interaktivitas

- **Base CSS Reset:** Selalu sertakan `overscroll-behavior: none`, `margin: 0; padding: 0`, dan sembunyikan scrollbar default (`::-webkit-scrollbar{display:none;}`) untuk tampilan aplikasi yang mulus.
- **Interaktivitas Ringan (Vanilla JS):** Lengkapi prototipe dengan fungsi JS mandiri untuk:
  - Pencarian dan penyaringan baris tabel secara *real-time* (`input` & `change` event).
  - Pengalihan tab peran/kategori (`switchRole`, `switchMainTab`).
  - Penghitung karakter otomatis pada `textarea` (`0 / 1000 karakter`) dan indikator kekuatan kata sandi (*Password Strength Meter*).
  - Umpan balik visual instan (*Toast Notification* atau perubahan state tombol saat submit).