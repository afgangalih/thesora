<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reference extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'title',
        'authors',
        'journal',
        'year',
        'chapter',
        'type',
        'index_badge',
        'doi',
        'tags',
        'summary',
    ];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'tags' => 'array',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

