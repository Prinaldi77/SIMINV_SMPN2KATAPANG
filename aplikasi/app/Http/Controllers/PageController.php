<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user) {
            return redirect()->route('login');
        }

        return redirect()->to($user->role === 'guru' ? '/guru/dashboard' : '/admin/dashboard');
    }

    public function adminDashboard(): Response
    {
        return Inertia::render('Admin/Dashboard');
    }

    public function adminBarang(): Response
    {
        return Inertia::render('Admin/Barang');
    }

    public function adminKir(): Response
    {
        return Inertia::render('Admin/Kir');
    }

    public function adminPeminjaman(): Response
    {
        return Inertia::render('Admin/Peminjaman');
    }

    public function adminKerusakan(): Response
    {
        return Inertia::render('Admin/Kerusakan');
    }

    public function adminUsers(): Response
    {
        return Inertia::render('Admin/Users');
    }

    public function guruDashboard(): Response
    {
        return Inertia::render('Guru/Dashboard');
    }

    public function guruAjukan(): Response
    {
        return Inertia::render('Guru/Ajukan');
    }

    public function guruPeminjaman(): Response
    {
        return Inertia::render('Guru/Peminjaman');
    }

    public function guruSuratBukti(): Response
    {
        return Inertia::render('Guru/SuratBukti');
    }
}
