<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

class ThesisProject extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'dosbing_1',
        'dosbing_2',
        'target_event',
        'target_date',
        'gdocs_url',
        'share_token',
        'is_share_active',
        'streak_days',
        'last_active_date',
    ];

    protected function casts(): array
    {
        return [
            'target_date' => 'date:Y-m-d',
            'last_active_date' => 'date:Y-m-d',
            'is_share_active' => 'boolean',
            'streak_days' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (ThesisProject $project): void {
            if (empty($project->share_token)) {
                $project->share_token = Str::random(32);
            }
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function chapters(): HasMany
    {
        return $this->hasMany(Chapter::class)->orderBy('sort_order');
    }

    public function paragraphs(): HasMany
    {
        return $this->hasMany(Paragraph::class)->orderBy('chapter_name')->orderBy('sub_chapter')->orderBy('paragraph_number');
    }

    public function kanbanTasks(): HasMany
    {
        return $this->hasMany(KanbanTask::class)->orderBy('position')->orderByDesc('id');
    }

    public function reminders(): HasMany
    {
        return $this->hasMany(Reminder::class)->orderBy('event_date')->orderBy('event_time');
    }

    public function wordDocuments(): HasMany
    {
        return $this->hasMany(WordDocument::class)->latest();
    }

    public function latestWordDocument(): HasOne
    {
        return $this->hasOne(WordDocument::class)->latestOfMany();
    }

    public function bimbinganSessions(): HasMany
    {
        return $this->hasMany(BimbinganSession::class)->orderByDesc('session_date')->orderByDesc('id');
    }

    public function bimbinganItems(): HasManyThrough
    {
        return $this->hasManyThrough(BimbinganItem::class, BimbinganSession::class);
    }

    public function qaCards(): HasMany
    {
        return $this->hasMany(QaCard::class)->latest();
    }

    public function references(): HasMany
    {
        return $this->hasMany(Reference::class)->orderByDesc('year')->orderByDesc('id');
    }

    public function redThreads(): HasMany
    {
        return $this->hasMany(RedThread::class)->orderBy('sort_order');
    }

    public function defenseSlides(): HasMany
    {
        return $this->hasMany(DefenseSlide::class)->orderBy('slide_number');
    }

    public function milestones(): HasMany
    {
        return $this->hasMany(Milestone::class)->orderBy('sort_order');
    }
}

