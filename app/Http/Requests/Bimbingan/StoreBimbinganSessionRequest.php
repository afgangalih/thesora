<?php

namespace App\Http\Requests\Bimbingan;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBimbinganSessionRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:255'],
            'session_date' => ['required', 'date'],
            'dosen' => ['required', Rule::in(['Dosbing 1', 'Dosbing 2', 'Pribadi'])],
            'mode' => ['required', 'string', 'max:160'],
        ];
    }
}

