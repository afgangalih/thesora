<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('references', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('title', 500);
            $table->string('authors', 255);
            $table->string('journal', 255);
            $table->unsignedSmallInteger('year');
            $table->string('chapter', 60)->default('Bab 2');
            $table->string('type', 80)->default('Jurnal Nasional');
            $table->string('index_badge', 80)->nullable();
            $table->string('doi', 255)->nullable();
            $table->json('tags');
            $table->text('summary')->nullable();
            $table->timestamps();

            $table->index(['thesis_project_id', 'year']);
            $table->index(['thesis_project_id', 'chapter']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('references');
    }
};

