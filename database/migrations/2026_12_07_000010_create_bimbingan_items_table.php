<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bimbingan_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bimbingan_session_id')->constrained()->cascadeOnDelete();
            $table->foreignId('paragraph_id')->nullable()->constrained()->nullOnDelete();
            $table->text('text');
            $table->string('type', 60)->default('Revisi Teknis');
            $table->string('target_label', 120)->default('Umum');
            $table->boolean('is_done')->default(false);
            $table->boolean('synced_to_qa')->default(false);
            $table->timestamps();

            $table->index(['bimbingan_session_id', 'is_done']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bimbingan_items');
    }
};

