<?php

namespace App\Http\Controllers;

use App\Http\Requests\Kanban\MoveKanbanTaskRequest;
use App\Http\Requests\Kanban\StoreKanbanTaskRequest;
use App\Models\KanbanTask;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class KanbanTaskController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Kanban/Index', [
            'tasks' => $project->kanbanTasks()->get(),
        ]);
    }

    public function store(StoreKanbanTaskRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $data = $request->validated();

        $nextPosition = ($project->kanbanTasks()
            ->where('column_status', $data['column_status'])
            ->max('position') ?? 0) + 1;

        $task = $project->kanbanTasks()->create([
            ...$data,
            'position' => $nextPosition,
        ]);

        return back()->with('success', "Task \"{$task->title}\" ditambahkan ke Kanban!");
    }

    public function update(StoreKanbanTaskRequest $request, KanbanTask $kanban): RedirectResponse
    {
        Gate::authorize('update', $kanban);

        $kanban->update($request->validated());

        return back()->with('success', 'Task Kanban berhasil diperbarui.');
    }

    public function move(MoveKanbanTaskRequest $request, KanbanTask $kanban): RedirectResponse
    {
        Gate::authorize('update', $kanban);

        $column = $request->validated('column_status');
        $kanban->update(['column_status' => $column]);

        return back()->with('success', 'Task dipindahkan ke '.strtoupper($column).'!');
    }

    public function destroy(KanbanTask $kanban): RedirectResponse
    {
        Gate::authorize('delete', $kanban);

        $kanban->delete();

        return back()->with('warning', 'Task dihapus dari papan Kanban.');
    }
}

