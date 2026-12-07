<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Paragraph extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'chapter_name',
        'sub_chapter',
        'paragraph_number',
        'status',
        'revision_source',
        'revision_note',
        'previous_text',
        'original_text',
        'current_text',
        'suggested_draft',
        'version',
    ];

    protected function casts(): array
    {
        return [
            'paragraph_number' => 'integer',
            'version' => 'integer',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }

    public function histories(): HasMany
    {
        return $this->hasMany(ParagraphHistory::class)->orderByDesc('version')->orderByDesc('id');
    }

    public function bimbinganItems(): HasMany
    {
        return $this->hasMany(BimbinganItem::class);
    }
}

