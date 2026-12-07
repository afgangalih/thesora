<?php

namespace App\Http\Requests\Document;

use Illuminate\Foundation\Http\FormRequest;

class UploadWordDocumentRequest extends FormRequest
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
            'document' => ['required', 'file', 'mimes:docx,txt', 'max:10240'],
            'version_label' => ['nullable', 'string', 'max:80'],
            'parsed_blocks' => ['nullable', 'array'],
            'parsed_blocks.*.type' => ['required_with:parsed_blocks', 'in:heading,paragraph'],
            'parsed_blocks.*.text' => ['required_with:parsed_blocks', 'string'],
        ];
    }
}

