<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('word_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('file_name', 255);
            $table->string('file_path', 500)->nullable();
            $table->unsignedInteger('file_size_kb')->default(0);
            $table->string('version_label', 80)->default('v1.0');
            $table->json('parsed_blocks');
            $table->timestamps();

            $table->index('thesis_project_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('word_documents');
    }
};

