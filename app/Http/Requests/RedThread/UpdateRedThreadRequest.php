<?php

namespace App\Http\Requests\RedThread;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRedThreadRequest extends FormRequest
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
            'rumusan' => ['sometimes', 'required', 'string', 'max:2000'],
            'metode' => ['sometimes', 'required', 'string', 'max:2000'],
            'kesimpulan' => ['sometimes', 'required', 'string', 'max:2000'],
            'is_aligned' => ['sometimes', 'boolean'],
        ];
    }
}

