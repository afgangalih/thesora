<?php

namespace App\Http\Controllers;

use App\Models\ThesisProject;
use App\Services\ThesisProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PublicReportController extends Controller
{
    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function show(string $share_token): Response
    {
        $project = ThesisProject::query()
            ->where('share_token', $share_token)
            ->where('is_share_active', true)
            ->with([
                'user:id,name,nim,prodi',
                'chapters',
                'bimbinganItems' => fn ($q) => $q->where('is_done', true)->latest('bimbingan_items.id')->limit(10),
            ])
            ->firstOrFail();

        return Inertia::render('Public/ShareReport', [
            'student' => [
                'name' => $project->user->name,
                'nim' => $project->user->nim,
                'prodi' => $project->user->prodi,
            ],
            'project' => [
                'title' => $project->title,
                'dosbing_1' => $project->dosbing_1,
                'dosbing_2' => $project->dosbing_2,
                'target_event' => $project->target_event,
                'target_date' => $project->target_date?->format('Y-m-d'),
                'days_left' => $this->progressService->calculateDaysLeft($project),
                'gdocs_url' => $project->gdocs_url,
                'overall_progress' => $this->progressService->calculateOverallProgress($project, $project->chapters),
            ],
            'chapters' => $project->chapters->map(fn ($ch) => [
                'id' => $ch->id,
                'code' => $ch->code,
                'name' => $ch->name,
                'status' => $ch->status,
                'weight' => $ch->weight,
                'dosen_label' => $ch->dosen_label,
                'updated_at' => $ch->updated_at?->format('Y-m-d'),
            ])->values(),
            'completedRevisions' => $project->bimbinganItems->map(fn ($item) => [
                'id' => $item->id,
                'text' => $item->text,
                'target_label' => $item->target_label,
                'updated_at' => $item->updated_at?->format('Y-m-d'),
            ])->values(),
        ]);
    }

    public function regenerateToken(Request $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $project->update([
            'share_token' => Str::random(32),
            'is_share_active' => true,
        ]);

        return back()->with('success', 'Token tautan laporan publik berhasil diperbarui!');
    }
}

