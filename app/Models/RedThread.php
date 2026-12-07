<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RedThread extends Model
{
    use HasFactory;

    protected $fillable = [
        'thesis_project_id',
        'code',
        'rumusan',
        'metode',
        'kesimpulan',
        'is_aligned',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_aligned' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function thesisProject(): BelongsTo
    {
        return $this->belongsTo(ThesisProject::class);
    }
}

