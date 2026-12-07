<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\Chapter;
use App\Models\ThesisProject;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(RegisterRequest $request): RedirectResponse
    {
        $user = DB::transaction(function () use ($request): User {
            $user = User::create([
                'name' => $request->string('name')->trim()->toString(),
                'email' => $request->string('email')->trim()->lower()->toString(),
                'nim' => $request->filled('nim') ? $request->string('nim')->trim()->toString() : null,
                'prodi' => $request->filled('prodi') ? $request->string('prodi')->trim()->toString() : 'S1 Sistem Informasi',
                'password' => Hash::make($request->string('password')->toString()),
            ]);

            $user->forceFill(['email_verified_at' => now()])->save();

            $project = ThesisProject::create([
                'user_id' => $user->id,
                'title' => 'Judul Skripsi Anda — Klik untuk Menyesuaikan',
                'dosbing_1' => 'Dosen Pembimbing 1',
                'dosbing_2' => 'Dosen Pembimbing 2',
                'target_event' => 'Seminar Proposal (Sempro)',
                'target_date' => now()->addDays(30)->format('Y-m-d'),
                'share_token' => Str::random(32),
                'is_share_active' => true,
                'streak_days' => 1,
                'last_active_date' => now()->format('Y-m-d'),
            ]);

            $defaultChapters = [
                ['code' => 'Proposal', 'name' => 'Draf Proposal Lengkap', 'weight' => 10, 'sort_order' => 1],
                ['code' => 'Bab 1', 'name' => 'Pendahuluan & Latar Belakang', 'weight' => 20, 'sort_order' => 2],
                ['code' => 'Bab 2', 'name' => 'Tinjauan Pustaka', 'weight' => 20, 'sort_order' => 3],
                ['code' => 'Bab 3', 'name' => 'Metodologi Penelitian', 'weight' => 20, 'sort_order' => 4],
                ['code' => 'Bab 4', 'name' => 'Hasil & Pembahasan', 'weight' => 20, 'sort_order' => 5],
                ['code' => 'Bab 5', 'name' => 'Kesimpulan & Saran', 'weight' => 10, 'sort_order' => 6],
            ];

            foreach ($defaultChapters as $ch) {
                Chapter::create([
                    'thesis_project_id' => $project->id,
                    'status' => 'Not Started',
                    'dosen_label' => 'Dosbing 1 & 2',
                    ...$ch,
                ]);
            }

            return $user;
        });

        Auth::login($user);

        return redirect()->route('dashboard');
    }
}

