<?php

namespace App\Http\Controllers;

use App\Http\Requests\RedThread\UpdateRedThreadRequest;
use App\Models\RedThread;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class RedThreadController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('RedThread/Index', [
            'redThreads' => $project->redThreads()->get(),
        ]);
    }

    public function update(UpdateRedThreadRequest $request, RedThread $red_thread): RedirectResponse
    {
        Gate::authorize('update', $red_thread);

        $red_thread->update($request->validated());

        return back()->with('success', "Matriks {$red_thread->code} diperbarui!");
    }
}

