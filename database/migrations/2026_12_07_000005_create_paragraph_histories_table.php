<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('paragraph_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('paragraph_id')->constrained()->cascadeOnDelete();
            $table->unsignedInteger('version');
            $table->longText('old_text');
            $table->longText('new_text');
            $table->text('note')->nullable();
            $table->timestamps();

            $table->index(['paragraph_id', 'version']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paragraph_histories');
    }
};

