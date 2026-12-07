<?php

namespace App\Http\Controllers;

use App\Http\Requests\Reminder\StoreReminderRequest;
use App\Models\Reminder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ReminderController extends Controller
{
    public function store(StoreReminderRequest $request): RedirectResponse
    {
        $project = $request->user()->activeProject()->firstOrFail();
        $reminder = $project->reminders()->create($request->validated());

        return back()->with('success', "Reminder \"{$reminder->title}\" ditambahkan ke kalender!");
    }

    public function update(Request $request, Reminder $reminder): RedirectResponse
    {
        Gate::authorize('update', $reminder);

        $reminder->update([
            'is_done' => $request->has('is_done')
                ? $request->boolean('is_done')
                : ! $reminder->is_done,
        ]);

        return back()->with('success', $reminder->is_done ? 'Reminder ditandai selesai.' : 'Reminder dibuka kembali.');
    }

    public function destroy(Reminder $reminder): RedirectResponse
    {
        Gate::authorize('delete', $reminder);

        $reminder->delete();

        return back()->with('warning', 'Reminder dihapus dari jadwal.');
    }
}

