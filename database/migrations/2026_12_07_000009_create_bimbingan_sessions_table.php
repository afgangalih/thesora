<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bimbingan_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('title', 255);
            $table->date('session_date');
            $table->enum('dosen', ['Dosbing 1', 'Dosbing 2', 'Pribadi'])->default('Dosbing 1');
            $table->string('mode', 160)->default('Offline');
            $table->longText('notepad_content')->nullable();
            $table->timestamps();

            $table->index(['thesis_project_id', 'session_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bimbingan_sessions');
    }
};

