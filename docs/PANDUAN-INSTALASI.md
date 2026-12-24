# Panduan Instalasi & Penggunaan SIMINV (Laptop Baru / Windows)

Panduan ini disusun dari nol untuk laptop Windows yang belum terpasang software pengembangan apa pun. SIMINV menggunakan arsitektur **Fullstack Laravel 13 + Inertia.js (React 19 + TypeScript)** sehingga hanya memerlukan satu aplikasi di folder `aplikasi/`.

---

## 1. Software yang Harus Di-download & Di-install

Download dan install aplikasi berikut:

1. **Git** (untuk mengunduh kode dari GitHub)
   - Download: https://git-scm.com/downloads/win
   - Install dengan pilihan default (*Next* terus sampai selesai).

2. **Node.js (Versi LTS / v20 atau v22)** (untuk build & dev server Vite + React)
   - Download: https://nodejs.org/ (pilih yang bertanda **LTS**)
   - Install dengan pilihan default.

3. **PHP (Versi 8.3 / 8.4 / 8.5)** (untuk menjalankan Laravel 13)
   - Download dari https://windows.php.net/download/ (pilih versi **VS17 x64 Non Thread Safe / Zip**).
   - Ekstrak folder PHP ke `C:\php` (atau `C:\Program Files\php-...`).
   - Tambahkan path folder PHP tersebut ke **Environment Variables → Path** Windows agar perintah `php` bisa dijalankan di terminal.

4. **Composer** (package manager untuk Laravel)
   - Download: https://getcomposer.org/download/ (`Composer-Setup.exe`)
   - Jalankan installer dan arahkan ke file `php.exe` yang sudah diekstrak tadi.

5. **PostgreSQL 16+ (termasuk pgAdmin 4)** (untuk Database)
   - Download: https://www.postgresql.org/download/windows/
   - Saat instalasi, buat dan **catat password** untuk user `postgres` (biarkan port default `5432`).
   - Pastikan **pgAdmin 4** ikut tercentang saat instalasi.

6. **Visual Studio Code** (Opsional, untuk mengedit kode/file `.env`)
   - Download: https://code.visualstudio.com/

---

## 2. Pengaturan Wajib Setelah Install

### A. Aktifkan Ekstensi PHP (`zip`, `pdo_pgsql`, `pgsql`, `fileinfo`)
Jika tidak diaktifkan, `composer install` dan koneksi PostgreSQL akan error.
1. Buka folder instalasi PHP kamu (misal `C:\php`), salin `php.ini-development` lalu ubah namanya menjadi `php.ini` (jika belum ada `php.ini`).
2. Buka `php.ini` dengan Notepad/VS Code (jika di `C:\Program Files`, buka editor sebagai **Administrator**).
3. Cari baris berikut dan **hapus tanda titik koma (`;`)** di depannya:
   ```ini
   extension=curl
   extension=fileinfo
   extension=mbstring
   extension=openssl
   extension=pdo_pgsql
   extension=pgsql
   extension=zip
   ```
4. Simpan `php.ini`, lalu buka PowerShell baru dan cek:
   ```powershell
   php -m | Select-String -Pattern "zip|pgsql|fileinfo"
   ```
   Pastikan `fileinfo`, `pdo_pgsql`, `pgsql`, dan `zip` muncul.

### B. Buat Database di PostgreSQL (via pgAdmin 4)
1. Buka aplikasi **pgAdmin 4**, masukkan password master yang dibuat saat install.
2. Klik **Servers → PostgreSQL → Databases** (klik kanan) → **Create → Database...**
3. Isi nama database persis:
   ```
   db_inventaris_smpn2
   ```
4. Klik **Save**.

---

## 3. Download Project dari GitHub

Buka PowerShell / Terminal di folder tempat kamu ingin menyimpan project (misal `D:\Projects`), lalu jalankan:

```powershell
git clone https://github.com/Prinaldi77/SIMINV_SMPN2KATAPANG.git
cd SIMINV_SMPN2KATAPANG
```
*(Sesuaikan nama folder hasil clone jika berbeda.)*

---

## 4. Setup Aplikasi Fullstack (Laravel 13 + Inertia React)

Masuk ke folder `aplikasi` dan jalankan perintah berikut satu per satu:

```powershell
cd aplikasi
composer install
npm install
copy .env.example .env
php artisan key:generate
```

Setelah itu, buka file `aplikasi/.env` dan ubah bagian database menjadi seperti ini (ganti `password_postgres_kamu` sesuai password PostgreSQL saat install):

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=db_inventaris_smpn2
DB_USERNAME=postgres
DB_PASSWORD=password_postgres_kamu
```
*(Catatan: jika password mengandung karakter spesial atau spasi, apit dengan tanda kutip, misal `DB_PASSWORD="pass#123"`.)*

Simpan `aplikasi/.env`, lalu jalankan migrasi database, seeder data awal, link storage gambar, dan build aset frontend:

```powershell
php artisan storage:link
php artisan migrate --seed
npm run build
```

---

## 5. Cara Menjalankan Aplikasi

### Mode Pakai Langsung (1 Terminal)
Jika sudah menjalankan `npm run build`, cukup jalankan satu perintah di dalam folder `aplikasi`:

```powershell
cd aplikasi
php artisan serve
```

Buka browser dan akses **`http://127.0.0.1:8000`**.

### Mode Pengembangan (Hot Reload React)
Jika sedang mengedit komponen React/CSS di `aplikasi/resources/js/`, buka **2 terminal** di dalam folder `aplikasi`:
- **Terminal 1:** `php artisan serve`
- **Terminal 2:** `npm run dev`

Tetap akses aplikasi di **`http://127.0.0.1:8000`** (Vite akan menyuntikkan perubahan secara otomatis).

---

## 6. Akun Login Awal (Default)

Setelah menjalankan `php artisan migrate --seed`, tersedia 3 akun uji coba dengan password yang sama: **`password123`**

| Role | Username | Email |
|---|---|---|
| **Admin (Sarpras)** | `admin` | `admin@smpn2katapang.sch.id` |
| **Guru** | `guru1` | `budi@smpn2katapang.sch.id` |
| **Kepala Sekolah** | `kepsek` | `kepsek@smpn2katapang.sch.id` |

*(Disarankan untuk segera mengganti password dan menambah data guru/barang asli melalui menu **Data Guru & Pengguna** dan **Data Barang** setelah login sebagai Admin.)*

---

## 7. Mengatasi Masalah Umum (Troubleshooting)

- **Error `could not find driver` saat `migrate`:** Ekstensi `pdo_pgsql` dan `pgsql` di `php.ini` belum aktif (ulangi Bagian 2A, lalu buka terminal baru).
- **Error `The zip extension and unzip/7z commands are both missing`:** Ekstensi `zip` di `php.ini` belum aktif (ulangi Bagian 2A).
- **Error `password authentication failed for user "postgres"`:** Password di `aplikasi/.env` tidak cocok dengan password PostgreSQL. Perbaiki `DB_PASSWORD` lalu jalankan `php artisan config:clear`.
- **Error `Vite manifest not found`:** Jalankan `npm run build` di dalam folder `aplikasi` (atau jalankan `npm run dev` saat mode pengembangan).
- **Gambar barang yang di-upload tidak tampil:** Pastikan sudah menjalankan `php artisan storage:link` di dalam folder `aplikasi`.
