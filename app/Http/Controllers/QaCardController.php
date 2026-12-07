<?php

namespace App\Http\Controllers;

use App\Http\Requests\Qa\StoreQaCardRequest;
use App\Models\QaCard;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class QaCardController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Qa/Index', [
            'qaCards' => $project->qaCards()->get(),
        ]);
    }

    public function store(StoreQaCardRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $project->qaCards()->create([
            ...$request->validated(),
            'mastery' => 'review',
        ]);

        return back()->with('success', 'Kartu Q&A baru ditambahkan!');
    }

    public function update(Request $request, QaCard $qa): RedirectResponse
    {
        Gate::authorize('update', $qa);

        $validated = $request->validate([
            'mastery' => ['required', Rule::in(['mastered', 'review'])],
        ]);

        $qa->update($validated);

        return back()->with(
            'success',
            $validated['mastery'] === 'mastered' ? 'Ditandai Sudah Hafal!' : 'Ditandai Perlu Diulang.',
        );
    }

    public function destroy(QaCard $qa): RedirectResponse
    {
        Gate::authorize('delete', $qa);

        $qa->delete();

        return back()->with('warning', 'Kartu Q&A dihapus.');
    }
}

