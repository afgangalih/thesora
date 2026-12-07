<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Chapter extends Model
{
    use HasFactory;

    public const STATUS_SCORE_MAP = [
        'Not Started' => 0,
        'Drafting' => 50,
        'Revisi' => 75,
        'Review Dosen' => 85,
        'ACC' => 100,
    ];

    protected $fillable = [
        'thesis_project_id',
        'code',
        'name',
        'status',
        'weight',
        'dosen_label',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'weight' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

