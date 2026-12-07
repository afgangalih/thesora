<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kanban_tasks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('thesis_project_id')->constrained()->cascadeOnDelete();
            $table->string('title', 255);
            $table->string('chapter', 80)->default('Bab 1');
            $table->enum('priority', ['High', 'Medium', 'Low'])->default('Medium');
            $table->enum('column_status', ['todo', 'inprogress', 'review', 'done'])->default('todo');
            $table->date('due_date')->nullable();
            $table->string('assignee', 80)->default('Mandiri');
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();

            $table->index(['thesis_project_id', 'column_status', 'position'], 'kanban_project_col_pos_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kanban_tasks');
    }
};

