<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ParagraphHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'paragraph_id',
        'version',
        'old_text',
        'new_text',
        'note',
    ];

    protected function casts(): array
    {
        return [
            'version' => 'integer',
        ];
    }

    public function paragraph(): BelongsTo
    {
        return $this->belongsTo(Paragraph::class);
    }
}

