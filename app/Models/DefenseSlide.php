<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DefenseSlide extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'slide_number',
        'title',
        'subtitle',
        'bullets',
        'speaker_notes',
    ];

    protected function casts(): array
    {
        return [
            'slide_number' => 'integer',
            'bullets' => 'array',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

