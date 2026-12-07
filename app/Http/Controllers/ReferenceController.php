<?php

namespace App\Http\Controllers;

use App\Http\Requests\Literature\StoreReferenceRequest;
use App\Models\Reference;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ReferenceController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Literature/Index', [
            'references' => $project->references()->get(),
            'currentYear' => (int) now()->year,
        ]);
    }

    public function store(StoreReferenceRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $validated = $request->validated();

        $project->references()->create([
            'title' => trim($validated['title']),
            'authors' => trim($validated['authors']),
            'journal' => trim($validated['journal'] ?? '') ?: 'Jurnal Sistem Informasi',
            'year' => (int) $validated['year'],
            'chapter' => $validated['chapter'],
            'type' => $validated['type'],
            'index_badge' => trim($validated['index_badge'] ?? '') ?: 'Terakreditasi',
            'doi' => trim($validated['doi'] ?? '') ?: null,
            'tags' => ! empty($validated['tags']) ? $validated['tags'] : ['Skripsi', $validated['chapter']],
            'summary' => trim($validated['summary'] ?? '') ?: 'Referensi pendukung penelitian.',
        ]);

        return back()->with('success', 'Jurnal / referensi baru ditambahkan ke Bank Pustaka!');
    }

    public function destroy(Reference $literature): RedirectResponse
    {
        Gate::authorize('delete', $literature);

        $literature->delete();

        return back()->with('warning', 'Referensi dihapus dari Bank Pustaka.');
    }
}

