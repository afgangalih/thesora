<?php

namespace App\Http\Requests\Kanban;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class MoveKanbanTaskRequest extends FormRequest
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
            'column_status' => ['required', Rule::in(['todo', 'inprogress', 'review', 'done'])],
        ];
    }
}

