<?php

namespace App\Services;

use App\Models\Chapter;
use App\Models\ThesisProject;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class ThesisProgressService
{
    /**
     * Hitung persentase progres skripsi berbobot (0-100) dari daftar bab.
     *
     * @param  Collection<int, Chapter>|null  $chapters
     */
    public function calculateOverallProgress(ThesisProject $project, ?Collection $chapters = null): int
    {
        $chapters = $chapters ?? $project->chapters()->get(['status', 'weight']);

        if ($chapters->isEmpty()) {
            return 0;
        }

        $totalWeight = (int) $chapters->sum('weight');
        if ($totalWeight <= 0) {
            return 0;
        }

        $weightedScore = $chapters->reduce(function (float $carry, Chapter $chapter): float {
            $score = Chapter::STATUS_SCORE_MAP[$chapter->status] ?? 0;

            return $carry + ($score * $chapter->weight);
        }, 0.0);

        return (int) round($weightedScore / $totalWeight);
    }

    /**
     * Hitung sisa hari menuju target_date (minimal 0 jika sudah lewat).
     */
    public function calculateDaysLeft(ThesisProject $project): int
    {
        if (! $project->target_date) {
            return 0;
        }

        $today = Carbon::today();
        $target = Carbon::parse($project->target_date)->startOfDay();

        return (int) max(0, $today->diffInDays($target, false));
    }

    /**
     * Hitung persentase kesiapan berkas untuk fase pertama (1. Pra-Sempro).
     */
    public function calculatePhaseProgress(ThesisProject $project, string $phase = '1. Pra-Sempro'): int
    {
        $total = $project->milestones()->where('phase', $phase)->count();
        if ($total === 0) {
            return 0;
        }

        $done = $project->milestones()->where('phase', $phase)->where('is_done', true)->count();

        return (int) round(($done / $total) * 100);
    }

    /**
     * Perbarui writing streak harian ketika mahasiswa melakukan aktivitas penulisan/bimbingan.
     */
    public function recordActivity(ThesisProject $project): void
    {
        $today = Carbon::today();
        $lastActive = $project->last_active_date ? Carbon::parse($project->last_active_date)->startOfDay() : null;

        if ($lastActive && $lastActive->isSameDay($today)) {
            return;
        }

        if ($lastActive && $lastActive->isSameDay($today->copy()->subDay())) {
            $project->streak_days = $project->streak_days + 1;
        } else {
            $project->streak_days = max(1, $project->streak_days === 0 ? 1 : 1);
        }

        $project->last_active_date = $today;
        $project->save();
    }

    /**
     * Hitung badge counter sidebar & header secara dinamis dari database.
     *
     * @return array<string, int>
     */
    public function getSidebarBadges(ThesisProject $project): array
    {
        return [
            'revisions' => $project->paragraphs()->where('status', 'Revisi')->count(),
            'kanbanPending' => $project->kanbanTasks()->where('column_status', '!=', 'done')->count(),
            'bimbinganPending' => $project->bimbinganItems()->where('is_done', false)->count(),
            'remindersPending' => $project->reminders()->where('is_done', false)->count(),
        ];
    }
}

