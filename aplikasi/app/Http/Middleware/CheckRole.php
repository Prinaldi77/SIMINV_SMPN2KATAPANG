<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (! $user || ! in_array($user->role, $roles, true)) {
            if ($request->is('api/*') || ($request->expectsJson() && ! $request->header('X-Inertia'))) {
                return response()->json([
                    'message' => 'Akses ditolak. Role tidak memiliki izin.',
                ], 403);
            }

            if ($user) {
                return redirect()->to($user->role === 'guru' ? '/guru/dashboard' : '/admin/dashboard');
            }

            return redirect()->route('login');
        }

        return $next($request);
    }
}
