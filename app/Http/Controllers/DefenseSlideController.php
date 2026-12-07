<?php

namespace App\Http\Controllers;

use App\Http\Requests\Deck\UpdateDefenseSlideRequest;
use App\Models\DefenseSlide;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class DefenseSlideController extends Controller
{
    public function index(Request $request): Response
    {
        $project = $request->user()->activeProject()->firstOrFail();

        return Inertia::render('Deck/Index', [
            'slides' => $project->defenseSlides()->get(),
        ]);
    }

    public function update(UpdateDefenseSlideRequest $request, DefenseSlide $slide): RedirectResponse
    {
        Gate::authorize('update', $slide);

        $slide->update($request->validated());

        return back()->with('success', "Speaker notes Slide {$slide->slide_number} tersimpan!");
    }
}

