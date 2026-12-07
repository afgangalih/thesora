<?php

namespace App\Http\Requests\Qa;

use Illuminate\Foundation\Http\FormRequest;

class StoreQaCardRequest extends FormRequest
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
            'category' => ['required', 'string', 'max:120'],
            'question' => ['required', 'string', 'min:3', 'max:2000'],
            'answer' => ['required', 'string', 'min:3', 'max:5000'],
        ];
    }
}

