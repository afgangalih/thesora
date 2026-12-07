<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reminders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('title', 255);
            $table->date('event_date');
            $table->string('event_time', 10)->default('09:00');
            $table->string('category', 60)->default('Bimbingan');
            $table->string('dosen', 80)->default('Dosbing 1');
            $table->boolean('is_done')->default(false);
            $table->timestamps();

            $table->index(['thesis_project_id', 'event_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reminders');
    }
};

