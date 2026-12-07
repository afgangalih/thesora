<?php

namespace App\Http\Controllers;

use App\Http\Requests\Paragraph\BulkSplitParagraphRequest;
use App\Http\Requests\Paragraph\MarkRevisionParagraphRequest;
use App\Http\Requests\Paragraph\SaveAccParagraphRequest;
use App\Http\Requests\Paragraph\SaveDraftParagraphRequest;
use App\Http\Requests\Paragraph\StoreParagraphRequest;
use App\Models\Paragraph;
use App\Services\ThesisProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ParagraphController extends Controller
{
    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Workspace/Index', [
            'paragraphs' => $project->paragraphs()->with('histories')->get(),
            'initialParagraphId' => $request->integer('paragraph') ?: null,
        ]);
    }

    public function store(StoreParagraphRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $validated = $request->validated();

        $nextNumber = ($project->paragraphs()
            ->where('chapter_name', $validated['chapter_name'])
            ->where('sub_chapter', $validated['sub_chapter'])
            ->max('paragraph_number') ?? 0) + 1;

        $text = trim($validated['current_text']);

        $paragraph = $project->paragraphs()->create([
            'chapter_name' => $validated['chapter_name'],
            'sub_chapter' => $validated['sub_chapter'],
            'paragraph_number' => $nextNumber,
            'status' => 'ACC',
            'original_text' => $text,
            'current_text' => $text,
            'version' => 1,
        ]);

        $this->progressService->recordActivity($project);

        return redirect()
            ->route('workspace.index', ['paragraph' => $paragraph->id])
            ->with('success', "Paragraf #P{$nextNumber} ditambahkan. Silakan edit di panel kanan.");
    }

    public function bulkSplit(BulkSplitParagraphRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $validated = $request->validated();

        $blocks = collect(preg_split('/\R+/', $validated['raw_text']) ?: [])
            ->map(fn (string $line) => trim($line))
            ->filter(fn (string $line) => $line !== '')
            ->values();

        if ($blocks->isEmpty()) {
            return back()->with('warning', 'Tempel minimal satu paragraf teks terlebih dahulu.');
        }

        $nextNumber = ($project->paragraphs()
            ->where('chapter_name', $validated['chapter_name'])
            ->where('sub_chapter', $validated['sub_chapter'])
            ->max('paragraph_number') ?? 0) + 1;

        $firstId = null;
        foreach ($blocks as $text) {
            $created = $project->paragraphs()->create([
                'chapter_name' => $validated['chapter_name'],
                'sub_chapter' => $validated['sub_chapter'],
                'paragraph_number' => $nextNumber++,
                'status' => 'ACC',
                'original_text' => $text,
                'current_text' => $text,
                'version' => 1,
            ]);
            $firstId ??= $created->id;
        }

        $this->progressService->recordActivity($project);

        return redirect()
            ->route('workspace.index', ['paragraph' => $firstId])
            ->with('success', "{$blocks->count()} paragraf berhasil dipecah ke {$validated['sub_chapter']}!");
    }

    public function saveDraft(SaveDraftParagraphRequest $request, Paragraph $paragraph): RedirectResponse
    {
        Gate::authorize('update', $paragraph);

        $cleanedText = trim($request->validated('current_text'));
        $nextStatus = $paragraph->status === 'ACC' && $cleanedText !== $paragraph->original_text
            ? 'Revisi'
            : $paragraph->status;

        $paragraph->update([
            'current_text' => $cleanedText,
            'status' => $nextStatus,
            'revision_source' => $paragraph->revision_source ?: ($nextStatus === 'Revisi' ? 'Mandiri' : null),
        ]);

        $this->progressService->recordActivity($paragraph->thesisProject);

        return back()->with('success', "Draft #P{$paragraph->paragraph_number} disimpan! Perubahan kata tetap ditandai di dokumen.");
    }

    public function saveAndAcc(SaveAccParagraphRequest $request, Paragraph $paragraph): RedirectResponse
    {
        Gate::authorize('update', $paragraph);

        $cleanedNew = trim($request->validated('current_text'));
        $note = $request->validated('note') ?: ($paragraph->revision_note ?: 'Perbaikan Mandiri');
        $nextVersion = $paragraph->version + 1;

        $baseBefore = $paragraph->status === 'Revisi'
            ? $paragraph->original_text
            : ($paragraph->previous_text ?: $paragraph->original_text);

        DB::transaction(function () use ($paragraph, $baseBefore, $cleanedNew, $nextVersion, $note): void {
            $paragraph->histories()->create([
                'version' => $paragraph->version,
                'old_text' => $baseBefore,
                'new_text' => $cleanedNew,
                'note' => $note,
            ]);

            $paragraph->update([
                'previous_text' => $baseBefore,
                'original_text' => $cleanedNew,
                'current_text' => $cleanedNew,
                'status' => 'ACC',
                'version' => $nextVersion,
            ]);

            // Otomatis tandai checklist bimbingan tertaut sebagai selesai
            $paragraph->bimbinganItems()->where('is_done', false)->update([
                'is_done' => true,
            ]);
        });

        $this->progressService->recordActivity($paragraph->thesisProject);

        return back()->with('success', "Paragraf #P{$paragraph->paragraph_number} disimpan (v{$nextVersion}) & riwayat diff tercatat!");
    }

    public function markRevision(MarkRevisionParagraphRequest $request, Paragraph $paragraph): RedirectResponse
    {
        Gate::authorize('update', $paragraph);

        $validated = $request->validated();

        $paragraph->update([
            'status' => 'Revisi',
            'revision_source' => $validated['revision_source'],
            'revision_note' => trim($validated['revision_note']),
            'original_text' => $paragraph->current_text,
        ]);

        return back()->with('success', "Paragraf #P{$paragraph->paragraph_number} ditandai sebagai Revisi aktif.");
    }

    public function destroy(Paragraph $paragraph): RedirectResponse
    {
        Gate::authorize('delete', $paragraph);

        $paragraph->delete();

        return back()->with('warning', 'Paragraf dihapus dari dokumen.');
    }
}
