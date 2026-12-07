<?php

namespace App\Http\Requests\Paragraph;

use Illuminate\Foundation\Http\FormRequest;

class BulkSplitParagraphRequest extends FormRequest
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
            'chapter_name' => ['required', 'string', 'max:160'],
            'sub_chapter' => ['required', 'string', 'max:160'],
            'raw_text' => ['required', 'string', 'min:3'],
        ];
    }
}

