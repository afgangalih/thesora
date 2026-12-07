<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('defense_slides', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('slide_number');
            $table->string('title', 255);
            $table->string('subtitle', 255)->nullable();
            $table->json('bullets');
            $table->longText('speaker_notes')->nullable();
            $table->timestamps();

            $table->unique(['thesis_project_id', 'slide_number']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('defense_slides');
    }
};

