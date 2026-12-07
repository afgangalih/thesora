<?php

namespace App\Http\Controllers;

use App\Models\Milestone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class MilestoneController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Milestones/Index', [
            'milestones' => $project->milestones()->get(),
        ]);
    }

    public function toggle(Milestone $milestone): RedirectResponse
    {
        Gate::authorize('update', $milestone);

        $nextDone = ! $milestone->is_done;
        $milestone->update([
            'is_done' => $nextDone,
            'completed_at' => $nextDone ? now() : null,
        ]);

        return back()->with(
            'success',
            $nextDone ? "Berkas \"{$milestone->title}\" ditandai selesai!" : 'Status berkas dibuka kembali.',
        );
    }
}

