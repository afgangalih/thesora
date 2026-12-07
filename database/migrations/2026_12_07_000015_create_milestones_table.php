<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('milestones', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('phase', 80);
            $table->string('title', 255);
            $table->date('target_date')->nullable();
            $table->boolean('is_done')->default(false);
            $table->timestamp('completed_at')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['thesis_project_id', 'phase', 'sort_order'], 'milestones_project_phase_sort_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('milestones');
    }
};

