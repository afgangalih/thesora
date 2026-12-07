<?php

namespace App\Http\Requests\Kanban;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreKanbanTaskRequest extends FormRequest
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
            'chapter' => ['required', 'string', 'max:80'],
            'priority' => ['required', Rule::in(['High', 'Medium', 'Low'])],
            'column_status' => ['required', Rule::in(['todo', 'inprogress', 'review', 'done'])],
            'due_date' => ['nullable', 'date'],
            'assignee' => ['required', 'string', 'max:80'],
        ];
    }
}

