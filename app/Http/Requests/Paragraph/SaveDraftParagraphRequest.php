<?php

namespace App\Http\Requests\Paragraph;

use Illuminate\Foundation\Http\FormRequest;

class SaveDraftParagraphRequest extends FormRequest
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
            'current_text' => ['required', 'string', 'min:1'],
        ];
    }
}

