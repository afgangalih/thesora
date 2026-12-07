<?php

namespace App\Http\Requests\Paragraph;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class MarkRevisionParagraphRequest extends FormRequest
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
            'revision_source' => ['required', 'string', Rule::in(['Dosbing 1', 'Dosbing 2', 'Mandiri'])],
            'revision_note' => ['required', 'string', 'min:2', 'max:2000'],
        ];
    }
}

