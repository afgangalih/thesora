<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('red_threads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('code', 24);
            $table->text('rumusan');
            $table->text('metode');
            $table->text('kesimpulan');
            $table->boolean('is_aligned')->default(false);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['thesis_project_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('red_threads');
    }
};

