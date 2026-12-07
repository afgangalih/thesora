<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\BimbinganController;
use App\Http\Controllers\ChapterController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DefenseSlideController;
use App\Http\Controllers\KanbanTaskController;
use App\Http\Controllers\MilestoneController;
use App\Http\Controllers\ParagraphController;
use App\Http\Controllers\PublicReportController;
use App\Http\Controllers\QaCardController;
use App\Http\Controllers\RedThreadController;
use App\Http\Controllers\ReferenceController;
use App\Http\Controllers\ReminderController;
use App\Http\Controllers\WordDocumentController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route('dashboard'));

// Public Read-Only Report untuk Dospem (Tanpa Login, Rate-Limited)
Route::get('/p/{share_token}', [PublicReportController::class, 'show'])
    ->middleware('throttle:30,1')
    ->name('public.report');

// Guest Auth Routes
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
    Route::get('/register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('/register', [RegisteredUserController::class, 'store'])->name('register.store');
});

Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');

// Authenticated & Verified Workspace Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::patch('/chapters/{chapter}/status', [ChapterController::class, 'updateStatus'])->name('chapters.status');

    // Workspace Chapter & Paragraph
    Route::get('/workspace', [ParagraphController::class, 'index'])->name('workspace.index');
    Route::post('/paragraphs', [ParagraphController::class, 'store'])->name('paragraphs.store');
    Route::post('/paragraphs/bulk-split', [ParagraphController::class, 'bulkSplit'])->name('paragraphs.bulk-split');
    Route::patch('/paragraphs/{paragraph}/draft', [ParagraphController::class, 'saveDraft'])->name('paragraphs.draft');
    Route::patch('/paragraphs/{paragraph}/acc', [ParagraphController::class, 'saveAndAcc'])->name('paragraphs.acc');
    Route::patch('/paragraphs/{paragraph}/mark-revision', [ParagraphController::class, 'markRevision'])->name('paragraphs.mark-revision');
    Route::delete('/paragraphs/{paragraph}', [ParagraphController::class, 'destroy'])->name('paragraphs.destroy');

    // Kanban & Reminders
    Route::resource('kanban', KanbanTaskController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::patch('/kanban/{kanban}/move', [KanbanTaskController::class, 'move'])->name('kanban.move');
    Route::resource('reminders', ReminderController::class)->only(['store', 'update', 'destroy']);

    // Word Documents
    Route::get('/documents', [WordDocumentController::class, 'index'])->name('documents.index');
    Route::post('/documents/upload', [WordDocumentController::class, 'upload'])->name('documents.upload');
    Route::delete('/documents/{document}', [WordDocumentController::class, 'destroy'])->name('documents.destroy');

    // Bimbingan & Notepad
    Route::get('/bimbingan', [BimbinganController::class, 'index'])->name('bimbingan.index');
    Route::post('/bimbingan/sessions', [BimbinganController::class, 'storeSession'])->name('bimbingan.sessions.store');
    Route::patch('/bimbingan/sessions/{session}/notepad', [BimbinganController::class, 'updateNotepad'])->name('bimbingan.sessions.notepad');
    Route::post('/bimbingan/sessions/{session}/extract', [BimbinganController::class, 'extractChecklist'])->name('bimbingan.sessions.extract');
    Route::post('/bimbingan/items', [BimbinganController::class, 'storeItem'])->name('bimbingan.items.store');
    Route::patch('/bimbingan/items/{item}/toggle', [BimbinganController::class, 'toggleItem'])->name('bimbingan.items.toggle');

    // Q&A, Literature, Red-Thread, Defense Deck, Milestones
    Route::resource('qa', QaCardController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('literature', ReferenceController::class)->only(['index', 'store', 'destroy']);
    Route::resource('red-thread', RedThreadController::class)->only(['index', 'update']);
    Route::get('/deck', [DefenseSlideController::class, 'index'])->name('deck.index');
    Route::patch('/deck/{slide}', [DefenseSlideController::class, 'update'])->name('deck.update');
    Route::get('/milestones', [MilestoneController::class, 'index'])->name('milestones.index');
    Route::patch('/milestones/{milestone}/toggle', [MilestoneController::class, 'toggle'])->name('milestones.toggle');

    // Share Settings
    Route::post('/project/share-token/regenerate', [PublicReportController::class, 'regenerateToken'])
        ->name('project.share.regenerate');
});
