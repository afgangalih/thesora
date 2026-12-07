<?php

namespace App\Http\Controllers;

use App\Http\Requests\Document\UploadWordDocumentRequest;
use App\Models\WordDocument;
use App\Services\DocxParserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class WordDocumentController extends Controller
{
    public function __construct(
        private readonly DocxParserService $docxParser,
    ) {}

    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        $documents = $project->wordDocuments()->get();
        $activeDocId = $request->integer('doc');
        $activeDocument = $activeDocId
            ? $documents->firstWhere('id', $activeDocId)
            : $documents->first();

        return Inertia::render('Documents/Index', [
            'activeDocument' => $activeDocument ? [
                'id' => $activeDocument->id,
                'file_name' => $activeDocument->file_name,
                'file_size_kb' => $activeDocument->file_size_kb,
                'version_label' => $activeDocument->version_label,
                'parsed_blocks' => $activeDocument->parsed_blocks ?? [],
                'created_at' => $activeDocument->created_at?->format('Y-m-d'),
            ] : null,
            'documents' => $documents->map(fn (WordDocument $doc) => [
                'id' => $doc->id,
                'file_name' => $doc->file_name,
                'file_size_kb' => $doc->file_size_kb,
                'version_label' => $doc->version_label,
                'blocks_count' => is_array($doc->parsed_blocks) ? count($doc->parsed_blocks) : 0,
                'created_at' => $doc->created_at?->format('Y-m-d'),
            ])->values(),
        ]);
    }

    public function upload(UploadWordDocumentRequest $request): RedirectResponse
    {
        $user = $request->user();
        $project = $user->activeProject()->firstOrFail();
        $file = $request->file('document');

        $blocks = $request->validated('parsed_blocks');
        if (empty($blocks)) {
            $blocks = $this->docxParser->extractBlocks($file);
        }

        if (empty($blocks)) {
            return back()->with('warning', 'Dokumen berhasil dibaca namun tidak ditemukan teks paragraf.');
        }

        $extension = strtolower($file->getClientOriginalExtension());
        $safeFileName = Str::uuid()->toString().'.'.$extension;
        $storedPath = Storage::disk('local')->putFileAs(
            "documents/{$user->id}",
            $file,
            $safeFileName,
        );

        $doc = $project->wordDocuments()->create([
            'file_name' => $file->getClientOriginalName(),
            'file_path' => $storedPath,
            'file_size_kb' => max(1, (int) round($file->getSize() / 1024)),
            'version_label' => $request->validated('version_label') ?: 'Uploaded Live',
            'parsed_blocks' => $blocks,
        ]);

        return redirect()
            ->route('documents.index', ['doc' => $doc->id])
            ->with('success', "Dokumen \"{$doc->file_name}\" berhasil diunggah & dimuat (".count($blocks).' blok teks)!');
    }

    public function destroy(WordDocument $document): RedirectResponse
    {
        Gate::authorize('delete', $document);

        if ($document->file_path && Storage::disk('local')->exists($document->file_path)) {
            Storage::disk('local')->delete($document->file_path);
        }

        $document->delete();

        return redirect()->route('documents.index')->with('warning', 'Dokumen Word dihapus dari arsip.');
    }
}

