<?php

namespace App\Http\Requests\Bimbingan;

use Illuminate\Foundation\Http\FormRequest;

class UpdateNotepadRequest extends FormRequest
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
            'notepad_content' => ['nullable', 'string'],
        ];
    }
}

