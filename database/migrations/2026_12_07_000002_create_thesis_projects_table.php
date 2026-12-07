<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('thesis_projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->text('title');
            $table->string('dosbing_1', 160);
            $table->string('dosbing_2', 160)->nullable();
            $table->string('target_event', 120)->default('Seminar Proposal (Sempro)');
            $table->date('target_date')->nullable();
            $table->string('gdocs_url', 500)->nullable();
            $table->string('share_token', 64)->unique();
            $table->boolean('is_share_active')->default(true);
            $table->unsignedInteger('streak_days')->default(0);
            $table->date('last_active_date')->nullable();
            $table->timestamps();

            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('thesis_projects');
    }
};

