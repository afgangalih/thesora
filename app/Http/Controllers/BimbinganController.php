<?php

namespace App\Http\Controllers;

use App\Http\Requests\Bimbingan\StoreBimbinganItemRequest;
use App\Http\Requests\Bimbingan\StoreBimbinganSessionRequest;
use App\Http\Requests\Bimbingan\UpdateNotepadRequest;
use App\Models\BimbinganItem;
use App\Models\BimbinganSession;
use App\Services\ThesisProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BimbinganController extends Controller
{
    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        $sessions = $project->bimbinganSessions()
            ->with('items')
            ->get();

        $paragraphs = $project->paragraphs()
            ->get(['id', 'chapter_name', 'sub_chapter', 'paragraph_number']);

        return Inertia::render('Bimbingan/Index', [
            'sessions' => $sessions,
            'paragraphs' => $paragraphs,
        ]);
    }

    public function storeSession(StoreBimbinganSessionRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();

        $session = $project->bimbinganSessions()->create([
            ...$request->validated(),
            'notepad_content' => '',
        ]);

        $this->progressService->recordActivity($project);

        return back()->with('success', "Sesi \"{$session->title}\" siap ditulis di Notepad!");
    }

    public function updateNotepad(UpdateNotepadRequest $request, BimbinganSession $session): RedirectResponse
    {
        Gate::authorize('update', $session);

        $session->update([
            'notepad_content' => $request->validated('notepad_content') ?? '',
        ]);

        $this->progressService->recordActivity($session->thesisProject);

        return back();
    }

    public function extractChecklist(BimbinganSession $session): RedirectResponse
    {
        Gate::authorize('update', $session);

        $project = $session->thesisProject;
        $lines = collect(preg_split('/\R+/', (string) $session->notepad_content) ?: [])
            ->map(fn (string $l) => trim($l))
            ->filter(fn (string $l) => $l !== '')
            ->values();

        if ($lines->isEmpty()) {
            return back()->with('warning', 'Notepad masih kosong.');
        }

        $qaAdded = 0;

        DB::transaction(function () use ($session, $project, $lines, &$qaAdded): void {
            foreach ($lines as $rawLine) {
                $lower = mb_strtolower($rawLine);
                $isEdu = str_starts_with($lower, '[edukasi]') || str_starts_with($lower, '[materi]');
                $clean = trim((string) preg_replace('/^\[(edukasi|materi|revisi|ide pribadi)\]\s*/i', '', $rawLine));

                if ($clean === '') {
                    continue;
                }

                $type = $isEdu
                    ? 'Materi & Edukasi'
                    : ($session->dosen === 'Pribadi' ? 'Catatan Pribadi' : 'Revisi Teknis');

                $target = 'Umum';
                if (preg_match('/bab\s*1.*2/i', $clean)) {
                    $target = 'Bab 1 - Paragraf 2';
                } elseif (preg_match('/bab\s*3/i', $clean)) {
                    $target = 'Bab 3 - Metodologi';
                }

                $session->items()->create([
                    'paragraph_id' => null,
                    'text' => $clean,
                    'type' => $type,
                    'target_label' => $target,
                    'is_done' => false,
                    'synced_to_qa' => $isEdu,
                ]);

                if ($isEdu) {
                    $project->qaCards()->create([
                        'category' => "Materi {$session->dosen}",
                        'question' => 'Poin Edukasi: '.mb_strimwidth($clean, 0, 88, '...'),
                        'answer' => $clean,
                        'mastery' => 'review',
                    ]);
                    $qaAdded++;
                }
            }
        });

        $this->progressService->recordActivity($project);

        return back()->with('success', "{$lines->count()} baris diubah menjadi Checklist ({$qaAdded} masuk Q&A)!");
    }

    public function storeItem(StoreBimbinganItemRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $validated = $request->validated();

        $session = $project->bimbinganSessions()->findOrFail($validated['bimbingan_session_id']);

        $paragraphId = null;
        if (! empty($validated['paragraph_id'])) {
            $paragraphId = $project->paragraphs()->whereKey($validated['paragraph_id'])->value('id');
        }

        $isEdu = $validated['type'] === 'Materi & Edukasi';

        $session->items()->create([
            'paragraph_id' => $paragraphId,
            'text' => trim($validated['text']),
            'type' => $validated['type'],
            'target_label' => $validated['target_label'],
            'is_done' => false,
            'synced_to_qa' => $isEdu,
        ]);

        if ($isEdu) {
            $project->qaCards()->create([
                'category' => "Materi {$session->dosen}",
                'question' => trim($validated['text']),
                'answer' => 'Catatan materi dosen saat bimbingan. Kembangkan untuk persiapan sidang.',
                'mastery' => 'review',
            ]);
        }

        return back()->with('success', 'Poin bimbingan ditambahkan.');
    }

    public function toggleItem(BimbinganItem $item): RedirectResponse
    {
        Gate::authorize('update', $item);

        $item->update(['is_done' => ! $item->is_done]);

        return back();
    }
}

