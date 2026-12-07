<?php

namespace App\Http\Middleware;

use App\Services\ThesisProgressService;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $project = $user?->activeProject()->with([
            'chapters' => fn ($q) => $q->select('id', 'thesis_project_id', 'code', 'name', 'status', 'weight', 'sort_order'),
            'bimbinganItems' => fn ($q) => $q->where('is_done', true)->latest('bimbingan_items.id')->limit(5),
        ])->first();

        $badges = $project
            ? $this->progressService->getSidebarBadges($project)
            : [
                'revisions' => 0,
                'kanbanPending' => 0,
                'bimbinganPending' => 0,
                'remindersPending' => 0,
            ];

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'first_name' => $user->first_name,
                    'email' => $user->email,
                    'nim' => $user->nim,
                    'prodi' => $user->prodi,
                ] : null,
            ],
            'activeProject' => $project ? [
                'id' => $project->id,
                'title' => $project->title,
                'dosbing_1' => $project->dosbing_1,
                'dosbing_2' => $project->dosbing_2,
                'target_event' => $project->target_event,
                'target_date' => $project->target_date?->format('Y-m-d'),
                'days_left' => $this->progressService->calculateDaysLeft($project),
                'streak_days' => $project->streak_days,
                'gdocs_url' => $project->gdocs_url,
                'share_token' => $project->share_token,
                'is_share_active' => $project->is_share_active,
                'public_report_url' => route('public.report', ['share_token' => $project->share_token]),
                'overall_progress' => $this->progressService->calculateOverallProgress($project, $project->chapters),
                'chapters' => $project->chapters->map(fn ($ch) => [
                    'id' => $ch->id,
                    'code' => $ch->code,
                    'name' => $ch->name,
                    'status' => $ch->status,
                    'weight' => $ch->weight,
                ])->values(),
                'completed_bimbingan' => $project->bimbinganItems->map(fn ($item) => [
                    'id' => $item->id,
                    'text' => $item->text,
                ])->values(),
            ] : null,
            'sidebarBadges' => $badges,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'warning' => fn () => $request->session()->get('warning'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}

