<?php

use App\Http\Controllers\PageController;
use App\Http\Controllers\WebAuthController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'home'])->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', [WebAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [WebAuthController::class, 'login'])->name('login.store');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [WebAuthController::class, 'logout'])->name('logout');

    // Katalog barang dapat diakses semua peran (admin/kepsek kelola, guru lihat ketersediaan)
    Route::get('/admin/barang', [PageController::class, 'adminBarang'])->name('admin.barang');

    // Surat bukti peminjaman dapat diakses guru maupun admin/kepsek
    Route::get('/guru/surat-bukti', [PageController::class, 'guruSuratBukti'])->name('guru.surat-bukti');

    // Area Administrator & Kepala Sekolah
    Route::middleware('role:admin,kepsek')->prefix('admin')->group(function () {
        Route::redirect('/', '/admin/dashboard');
        Route::get('/dashboard', [PageController::class, 'adminDashboard'])->name('admin.dashboard');
        Route::get('/kir', [PageController::class, 'adminKir'])->name('admin.kir');
        Route::get('/peminjaman', [PageController::class, 'adminPeminjaman'])->name('admin.peminjaman');
        Route::get('/kerusakan', [PageController::class, 'adminKerusakan'])->name('admin.kerusakan');
        Route::get('/users', [PageController::class, 'adminUsers'])->name('admin.users');
    });

    // Area Guru / Peminjam
    Route::middleware('role:guru')->prefix('guru')->group(function () {
        Route::redirect('/', '/guru/dashboard');
        Route::get('/dashboard', [PageController::class, 'guruDashboard'])->name('guru.dashboard');
        Route::get('/ajukan', [PageController::class, 'guruAjukan'])->name('guru.ajukan');
        Route::get('/peminjaman', [PageController::class, 'guruPeminjaman'])->name('guru.peminjaman');
    });
});
