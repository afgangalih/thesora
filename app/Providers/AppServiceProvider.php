<?php

namespace App\Providers;

use App\Models\BimbinganItem;
use App\Models\BimbinganSession;
use App\Models\Chapter;
use App\Models\DefenseSlide;
use App\Models\KanbanTask;
use App\Models\Milestone;
use App\Models\Paragraph;
use App\Models\QaCard;
use App\Models\RedThread;
use App\Models\Reference;
use App\Models\Reminder;
use App\Models\ThesisProject;
use App\Models\WordDocument;
use App\Policies\ThesisResourcePolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        $ownedModels = [
            ThesisProject::class,
            Chapter::class,
            Paragraph::class,
            KanbanTask::class,
            Reminder::class,
            WordDocument::class,
            BimbinganSession::class,
            BimbinganItem::class,
            QaCard::class,
            Reference::class,
            RedThread::class,
            DefenseSlide::class,
            Milestone::class,
        ];

        foreach ($ownedModels as $modelClass) {
            Gate::policy($modelClass, ThesisResourcePolicy::class);
        }
    }
}
