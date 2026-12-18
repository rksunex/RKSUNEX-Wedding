<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->string('email')->unique();
            $table->string('password');
            $table->boolean('owner')->default(false);
        });
        Schema::create('team', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('name');
        });
        Schema::create('weddings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignId('visitor')->nullable()->constrained('accounts')->nullOnDelete();
            $table->json('contact');
            $table->json('plan');
            $table->unsignedInteger('revision')->default(0);
            $table->unsignedBigInteger('created')->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('weddings');
        Schema::dropIfExists('team');
        Schema::dropIfExists('accounts');
    }
};
