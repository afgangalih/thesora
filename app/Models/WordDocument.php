<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WordDocument extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'file_name',
        'file_path',
        'file_size_kb',
        'version_label',
        'parsed_blocks',
    ];

    protected function casts(): array
    {
        return [
            'file_size_kb' => 'integer',
            'parsed_blocks' => 'array',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

