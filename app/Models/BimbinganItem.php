<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BimbinganItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'bimbingan_session_id',
        'paragraph_id',
        'text',
        'type',
        'target_label',
        'is_done',
        'synced_to_qa',
    ];

    protected function casts(): array
    {
        return [
            'is_done' => 'boolean',
            'synced_to_qa' => 'boolean',
        ];
    }

    public function session(): BelongsTo
    {
        return $this->belongsTo(BimbinganSession::class, 'bimbingan_session_id');
    }

    public function paragraph(): BelongsTo
    {
        return $this->belongsTo(Paragraph::class);
    }
}

