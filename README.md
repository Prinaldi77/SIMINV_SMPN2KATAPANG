# SIMINV — Sistem Manajemen Inventaris & Sirkulasi Peminjaman Barang

Aplikasi web manajemen inventaris sarana prasarana multimedia dan sirkulasi peminjaman barang pada **SMP Negeri 2 Katapang**.

## Teknologi yang Digunakan
- **Fullstack Framework:** Laravel 13 + Inertia.js (`inertiajs/inertia-laravel` & `@inertiajs/react`)
- **Antarmuka (UI):** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite
- **Autentikasi:** Laravel Session & Sanctum (same-origin cookie/CSRF)
- **Database:** PostgreSQL 16+

## Struktur Folder
```text
Project KP ARI/
├── aplikasi/      # Aplikasi Fullstack Laravel 13 + Inertia.js (React + TypeScript)
├── docs/          # Dokumentasi teknis (Panduan Instalasi, UML, Skema SQL, Data Sekolah)
├── laporan/       # Laporan Kerja Praktek (sumber Markdown, Typst PDF, dan Pandoc DOCX)
├── proposal/      # Proposal Kerja Praktek
└── assets/        # Referensi desain antarmuka dan logo SMPN 2 Katapang
```

## Fitur Utama
- **Autentikasi & Multi-Role:** `admin` (Staff Sarpras), `guru`, dan `kepsek`.
- **Master Data Inventaris:** Manajemen kategori, ruangan, dan data barang beserta upload foto.
- **Kartu Inventaris Ruangan (KIR):** Daftar aset per ruangan siap cetak (A4).
- **Sirkulasi Peminjaman:** Pengajuan pinjam oleh guru, persetujuan/penolakan oleh admin, pengembalian barang, pemindaian barcode, dan pembaruan stok otomatis.
- **Surat Bukti Peminjaman:** Dokumen resmi dengan token verifikasi QR.
- **Laporan Kerusakan:** Pencatatan kerusakan barang, tindak lanjut vendor, dan pemulihan status aset.
- **Manajemen Pengguna:** Pengelolaan akun guru, petugas, dan kepala sekolah.

## Menjalankan Aplikasi (Ringkas)
```powershell
cd aplikasi
composer install
npm install
npm run build
php artisan serve
```
Akses aplikasi di **`http://127.0.0.1:8000`**.

## Dokumentasi
- **[Panduan Instalasi Lengkap](./docs/PANDUAN-INSTALASI.md)** — langkah instalasi dari nol di laptop Windows (PHP, Composer, Node.js, PostgreSQL, hingga troubleshooting).
- **[Data yang Dibutuhkan](./docs/DATA-YANG-DIBUTUHKAN.md)** — daftar data operasional sekolah untuk pengisian aplikasi & laporan.
- **[Desain UML](./docs/uml-design.md)** & **[Skema SQL](./docs/schema.sql)** — rancangan sistem dan struktur basis data PostgreSQL.
