<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BimbinganSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'title',
        'session_date',
        'dosen',
        'mode',
        'notepad_content',
    ];

    protected function casts(): array
    {
        return [
            'session_date' => 'date:Y-m-d',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(BimbinganItem::class)->latest('id');
    }
}

