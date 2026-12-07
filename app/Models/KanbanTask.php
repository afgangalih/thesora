<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KanbanTask extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'title',
        'chapter',
        'priority',
        'column_status',
        'due_date',
        'assignee',
        'position',
    ];

    protected function casts(): array
    {
        return [
            'due_date' => 'date:Y-m-d',
            'position' => 'integer',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

