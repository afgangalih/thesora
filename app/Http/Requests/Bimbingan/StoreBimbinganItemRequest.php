<?php

namespace App\Http\Requests\Bimbingan;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBimbinganItemRequest extends FormRequest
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
            'bimbingan_session_id' => ['required', 'integer', 'exists:bimbingan_sessions,id'],
            'paragraph_id' => ['nullable', 'integer', 'exists:paragraphs,id'],
            'text' => ['required', 'string', 'min:2', 'max:2000'],
            'type' => ['required', 'string', Rule::in(['Revisi Teknis', 'Materi & Edukasi', 'Catatan Pribadi'])],
            'target_label' => ['required', 'string', 'max:120'],
        ];
    }
}

