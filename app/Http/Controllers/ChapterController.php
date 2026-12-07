<?php

namespace App\Http\Controllers;

use App\Http\Requests\Chapter\UpdateChapterStatusRequest;
use App\Models\Chapter;
use App\Services\ThesisProgressService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class ChapterController extends Controller
{
    public function __construct(
        private readonly ThesisProgressService $progressService,
    ) {}

    public function updateStatus(UpdateChapterStatusRequest $request, Chapter $chapter): RedirectResponse
    {
        Gate::authorize('update', $chapter);

        $status = $request->validated('status');
        $chapter->update(['status' => $status]);

        $this->progressService->recordActivity($chapter->thesisProject);

        return back()->with('success', "Status {$chapter->code} diperbarui ke \"{$status}\".");
    }
}

