# DOKUMEN PERANCANGAN SISTEM (UML & ERD)
## APLIKASI MANAJEMEN INVENTARIS DAN SIRKULASI PEMINJAMAN BARANG BERBASIS WEB PADA SMPN 2 KATAPANG
**Penyusun**: Ari Ardiansyah (NIM: 23110137)  
**Program Studi**: Teknik Informatika / S1 — STMIK Mardira Indonesia  

---

## 1. Use Case Diagram

Diagram Use Case memodelkan interaksi fungsional antara 3 aktor utama (**Admin Sarpras/TU**, **Guru/Peminjam**, dan **Kepala Sekolah**) dengan sistem:

```mermaid
flowchart LR
    subgraph Actors["Aktor Sistem"]
        Admin["Admin (Sarpras / TU)"]
        Guru["Guru (Peminjam)"]
        Kepsek["Kepala Sekolah"]
    end

    subgraph SystemBoundary["Sistem Informasi Inventaris SMPN 2 Katapang"]
        UC1(["Login & Autentikasi Multi-Peran"])
        UC2(["Kelola Master Data Barang Multimedia"])
        UC3(["Kelola Master Ruangan & Penempatan KIR"])
        UC4(["Lihat Katalog Ketersediaan Barang"])
        UC5(["Ajukan Formulir Pinjam & Pakta Integritas"])
        UC6(["Verifikasi & Setujui Permohonan Pinjam"])
        UC7(["Proses Serah Terima Fisik & Pengembalian"])
        UC8(["Catat Laporan Kerusakan / BAP Servis"])
        UC9(["Cetak Surat Bukti Peminjaman (QR Token)"])
        UC10(["Cetak Kartu Inventaris Ruangan (KIR A4)"])
        UC11(["Lihat Dashboard Eksekutif & Laporan"])
    end

    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC4
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
    Admin --> UC10

    Guru --> UC1
    Guru --> UC4
    Guru --> UC5
    Guru --> UC9

    Kepsek --> UC1
    Kepsek --> UC4
    Kepsek --> UC10
    Kepsek --> UC11
```

---

## 2. Activity Diagram: Sirkulasi Pengajuan dan Peminjaman Barang

```mermaid
stateDiagram-v2
    [*] --> LoginSistem
    LoginSistem --> CekKatalog : Guru memeriksa stok alat
    CekKatalog --> IsiFormulirPinjam : Pilih barang & tentukan jadwal
    IsiFormulirPinjam --> SetujuiPaktaIntegritas : Checklist persetujuan SOP
    SetujuiPaktaIntegritas --> KirimPermohonan : Submit pengajuan
    
    state AdminArea {
        NotifikasiMasuk --> VerifikasiKetersediaan : Admin mengecek fisik
        VerifikasiKetersediaan --> KeputusanVerifikasi
        KeputusanVerifikasi --> TolakPengajuan : Barang rusak / jadwal bentrok
        KeputusanVerifikasi --> SetujuiPermohonan : Jadwal cocok & fisik siap
    }

    KirimPermohonan --> NotifikasiMasuk
    TolakPengajuan --> NotifikasiGuruDitolak : Tampilkan alasan penolakan
    SetujuiPermohonan --> SerahTerimaBarang : Guru datang ke ruang Sarpras
    SerahTerimaBarang --> TerbitkanSuratBukti : Cetak Surat Bukti ber-QR
    TerbitkanSuratBukti --> PantauTenggatWaktu : Sistem hitung mundur deadline
    
    PantauTenggatWaktu --> PengembalianBarang : Guru menyerahkan kembali
    PengembalianBarang --> CekKondisiFisik : Petugas inspeksi barang & kabel
    
    state CekKondisi {
        KondisiBaik --> UpdateStatusTersedia : Stok kembali normal
        KondisiRusak --> TerbitkanBAPKerusakan : Catat insiden kerusakan
        TerbitkanBAPKerusakan --> UpdateStatusServis : Status Dalam Perbaikan
    }

    CekKondisiFisik --> CekKondisi
    UpdateStatusTersedia --> SelesaiTransaksi
    UpdateStatusServis --> SelesaiTransaksi
    SelesaiTransaksi --> [*]
```

---

## 3. Sequence Diagram: Alur Pengajuan dan Verifikasi Peminjaman

```mermaid
sequenceDiagram
    autonumber
    actor Guru as Guru (Peminjam)
    participant UI as Antarmuka Web (Blade/View)
    participant Controller as PeminjamanController
    participant Model as Peminjaman & Detail Model
    participant DB as PostgreSQL Database
    actor Admin as Admin (Sarpras)

    Guru->>UI: Akses halaman form peminjaman
    UI->>Controller: getAvailableItems()
    Controller->>DB: SELECT * FROM barang WHERE status = 'Tersedia'
    DB-->>Controller: Return daftar barang
    Controller-->>UI: Render form & daftar barang
    Guru->>UI: Pilih barang, input tanggal, setujui pakta integritas
    Guru->>UI: Klik "Kirim Pengajuan Peminjaman"
    UI->>Controller: store(requestData)
    Controller->>Model: create(peminjamanData)
    Model->>DB: INSERT INTO peminjaman & detail_peminjaman
    DB-->>Model: Success (Return ID & Token QR)
    Controller-->>UI: Notifikasi berhasil diajukan (Status: Menunggu)
    
    Note over Admin, UI: Admin menerima permohonan baru
    Admin->>UI: Buka daftar sirkulasi peminjaman
    UI->>Controller: getPendingLoans()
    Controller->>DB: SELECT * FROM peminjaman WHERE status = 'Menunggu Persetujuan'
    DB-->>Controller: Return data transaksi
    Controller-->>UI: Tampilkan transaksi PMJ-2026-xxx
    Admin->>UI: Klik "Setujui Permohonan" (Serah terima fisik)
    UI->>Controller: approveLoan(loanId)
    Controller->>DB: UPDATE peminjaman SET status = 'Dipinjam'
    Controller->>DB: UPDATE barang SET status = 'Dipinjam'
    DB-->>Controller: Commit transaction
    Controller-->>UI: Notifikasi transaksi aktif & Cetak Surat Bukti
```

---

## 4. Entity Relationship Diagram (ERD) Konseptual

```mermaid
erDiagram
    users ||--o{ peminjaman : "mengajukan_atau_menyetujui"
    users ||--o{ ruangan : "penanggung_jawab_ruang"
    users ||--o{ riwayat_kerusakan : "melaporkan_kerusakan"
    kategori_barang ||--o{ barang : "mengelompokkan"
    ruangan ||--o{ barang : "lokasi_penempatan"
    peminjaman ||--|{ detail_peminjaman : "memiliki_rincian"
    barang ||--o{ detail_peminjaman : "dipinjam_dalam"
    barang ||--o{ riwayat_kerusakan : "mengalami_kerusakan"

    users {
        bigserial id PK
        varchar name
        varchar username UK
        varchar nip UK
        varchar email UK
        varchar password
        enum role "admin, guru, kepsek"
        varchar jabatan
        varchar no_telp
        timestamptz created_at
    }

    kategori_barang {
        serial id PK
        varchar kode_kategori UK
        varchar nama_kategori
        text deskripsi
    }

    ruangan {
        serial id PK
        varchar kode_ruangan UK
        varchar nama_ruangan
        varchar gedung
        varchar lantai
        bigint penanggung_jawab_id FK
    }

    barang {
        bigserial id PK
        varchar kode_barang UK
        varchar nama_barang
        text spesifikasi
        varchar nomor_seri
        int kategori_id FK
        int ruangan_id FK
        enum kondisi "Baik, Rusak Ringan, Rusak Berat"
        enum status_ketersediaan "Tersedia, Dipinjam, Dalam Perbaikan"
        int tahun_pengadaan
        int jumlah
        varchar satuan
    }

    peminjaman {
        bigserial id PK
        varchar kode_transaksi UK
        bigint user_id FK
        bigint petugas_id FK
        timestamptz tanggal_pinjam
        timestamptz tenggat_kembali
        varchar tujuan_keperluan
        varchar ruangan_tujuan
        enum status "Menunggu, Disetujui, Dipinjam, Terlambat, Dikembalikan"
        varchar token_verifikasi UK
    }

    detail_peminjaman {
        bigserial id PK
        bigint peminjaman_id FK
        bigint barang_id FK
        int jumlah_pinjam
        varchar kondisi_awal
        varchar kondisi_kembali
    }

    riwayat_kerusakan {
        bigserial id PK
        bigint barang_id FK
        bigint peminjaman_id FK
        bigint pelapor_id FK
        text deskripsi_kerusakan
        enum tingkat_kerusakan "Ringan, Berat"
        enum status_tindakan "Verifikasi, Vendor, Selesai"
    }
```

