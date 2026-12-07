<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('qa_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('category', 120);
            $table->text('question');
            $table->longText('answer');
            $table->enum('mastery', ['mastered', 'review'])->default('review');
            $table->timestamps();

            $table->index(['thesis_project_id', 'mastery']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('qa_cards');
    }
};

