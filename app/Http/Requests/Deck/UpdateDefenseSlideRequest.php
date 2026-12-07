<?php

namespace App\Http\Requests\Deck;

use Illuminate\Foundation\Http\FormRequest;

class UpdateDefenseSlideRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'subtitle' => ['sometimes', 'nullable', 'string', 'max:255'],
            'bullets' => ['sometimes', 'array'],
            'bullets.*' => ['string', 'max:500'],
            'speaker_notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ];
    }
}

