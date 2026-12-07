<?php

namespace App\Http\Controllers;

use App\Services\ThesisProgressService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        $chapters = $project->chapters()->get();
        $revisionParagraphs = $project->paragraphs()
            ->where('status', 'Revisi')
            ->get();
        $kanbanTasks = $project->kanbanTasks()->get();
        $reminders = $project->reminders()->get();
        $latestWordDoc = $project->latestWordDocument()->first();

        return Inertia::render('Dashboard', [
            'overallProgress' => $this->progressService->calculateOverallProgress($project, $chapters),
            'praSemproProgress' => $this->progressService->calculatePhaseProgress($project, '1. Pra-Sempro'),
            'chapters' => $chapters,
            'revisionParagraphs' => $revisionParagraphs,
            'kanbanTasks' => $kanbanTasks,
            'reminders' => $reminders,
            'latestWordDoc' => $latestWordDoc ? [
                'id' => $latestWordDoc->id,
                'file_name' => $latestWordDoc->file_name,
                'file_size_kb' => $latestWordDoc->file_size_kb,
                'version_label' => $latestWordDoc->version_label,
                'created_at' => $latestWordDoc->created_at?->format('Y-m-d'),
            ] : null,
        ]);
    }
}

