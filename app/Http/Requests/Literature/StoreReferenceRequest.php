<?php

namespace App\Http\Requests\Literature;

use Illuminate\Foundation\Http\FormRequest;

class StoreReferenceRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:500'],
            'authors' => ['required', 'string', 'max:255'],
            'journal' => ['nullable', 'string', 'max:255'],
            'year' => ['required', 'integer', 'min:1950', 'max:'.(date('Y') + 1)],
            'chapter' => ['required', 'string', 'max:60'],
            'type' => ['required', 'string', 'max:80'],
            'index_badge' => ['nullable', 'string', 'max:80'],
            'doi' => ['nullable', 'string', 'max:255'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['string', 'max:60'],
            'summary' => ['nullable', 'string', 'max:2000'],
        ];
    }
}

