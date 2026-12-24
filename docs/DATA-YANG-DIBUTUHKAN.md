# Daftar Data yang Harus Diminta ke SMPN 2 Katapang

Gunakan daftar ini sebagai panduan saat meminta data asli ke pihak sekolah (Staff Sarpras / Tata Usaha / Kepala Sekolah) agar aplikasi **SIMINV SMPN 2 Katapang** siap dipakai secara nyata.

---

## 1. Identitas Resmi Sekolah (untuk Kop Surat KIR & Surat Bukti)

Data ini dipakai di bagian kop surat dan kolom tanda tangan dokumen cetak A4:

- [ ] **Alamat Lengkap Sekolah** (beserta kode pos)
- [ ] **Nomor Telepon Sekolah**
- [ ] **Email & Website Resmi Sekolah**
- [ ] **Nama Lengkap + Gelar & NIP Kepala Sekolah**
- [ ] **Nama Lengkap + Gelar & NIP Pengurus / Staff Sarpras**

---

## 2. Data Akun Guru, Staf, & Pimpinan

Diinput lewat menu **Data Guru & Pengguna** (`/admin/users`) agar setiap guru bisa login dan mengajukan peminjaman:

| Kolom | Wajib? | Contoh |
|---|---|---|
| Nama Lengkap & Gelar | Ya | `Budi Santoso, S.Pd` |
| Username | Ya | `budi.santoso` |
| Email | Ya | `budi@smpn2katapang.sch.id` |
| Password Awal | Ya | *(dibuatkan admin, misal `smpn2katapang`)* |
| Role | Ya | `guru` / `admin` / `kepsek` |
| Jabatan / Mata Pelajaran | Ya | `Guru Informatika` / `Staff TU` |
| NIP / NUPTK | Opsional | `199002022015021002` |
| No. Telp / WhatsApp | Opsional | `081234567891` |

---

## 3. Data Ruangan Sekolah (untuk Kartu Inventaris Ruangan / KIR)

Diinput lewat menu **Kartu Inventaris Ruangan (KIR)** (`/admin/kir` → tombol **Tambah Ruangan**):

- [ ] **Kode Ruangan** (contoh: `R-SARPRAS`, `R-LAB-IT`, `R-LAB-IPA`, `R-GURU`, `R-TU`, `R-PERPUS`)
- [ ] **Nama Ruangan** (contoh: `Ruang Guru`, `Lab Komputer`, `Lab IPA`)
- [ ] **Gedung** (contoh: `Gedung Utama`, `Gedung B`)
- [ ] **Lantai** (contoh: `Lantai 1`, `Lantai 2`)
- [ ] **Penanggung Jawab Ruangan** *(pilih dari akun guru/staf yang sudah didaftarkan)*

---

## 4. Data Kategori & Barang Inventaris

Diinput lewat menu **Data Barang** (`/admin/barang` → tombol **Tambah Kategori** & **Tambah Barang Baru**):

### A. Daftar Kategori Aset
- [ ] **Kode Kategori** (contoh: `KAT-PRJ`, `KAT-AUD`, `KAT-KOM`, `KAT-IPA`, `KAT-OLR`, `KAT-MBL`)
- [ ] **Nama Kategori** (contoh: `Proyektor & Display`, `Komputer & Laptop`, `Alat Lab IPA`, `Meubelair`)

### B. Daftar Barang Inventaris
- [ ] **Kode Barang / Kode Inventaris Sekolah** (contoh: `BRG-001` atau kode aset sekolah)
- [ ] **Nama Barang** (contoh: `Proyektor Epson EB-X500`)
- [ ] **Spesifikasi Singkat** (merk, tipe, ukuran, kapasitas)
- [ ] **Nomor Seri (SN)** *(jika ada di label fisik barang)*
- [ ] **Kategori & Ruangan Penempatan**
- [ ] **Kondisi Fisik Awal** (`Baik`, `Rusak Ringan`, atau `Rusak Berat`)
- [ ] **Tahun Pengadaan**
- [ ] **Jumlah & Satuan** (contoh: `3 Unit`, `2 Buah`, `1 Set`)
- [ ] **Foto Barang** *(opsional, format `.jpg`/`.png`/`.webp`, maksimal 2 MB)*
