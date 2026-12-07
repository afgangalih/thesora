<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('paragraphs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('chapter_name', 160);
            $table->string('sub_chapter', 160);
            $table->unsignedSmallInteger('paragraph_number')->default(1);
            $table->enum('status', ['ACC', 'Revisi'])->default('ACC');
            $table->string('revision_source', 60)->nullable();
            $table->text('revision_note')->nullable();
            $table->longText('previous_text')->nullable();
            $table->longText('original_text');
            $table->longText('current_text');
            $table->longText('suggested_draft')->nullable();
            $table->unsignedInteger('version')->default(1);
            $table->timestamps();

            $table->index(['thesis_project_id', 'chapter_name', 'sub_chapter'], 'paragraphs_project_chapter_sub_idx');
            $table->index(['thesis_project_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paragraphs');
    }
};

