<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QaCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'category',
        'question',
        'answer',
        'mastery',
    ];

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

