<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('weather_caches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('marina_id')->constrained()->cascadeOnDelete();
            $table->decimal('temperature_c', 5, 2)->nullable();
            $table->decimal('wind_speed_kph', 5, 2)->nullable();
            $table->unsignedTinyInteger('humidity_pct')->nullable();
            $table->unsignedTinyInteger('rain_chance_pct')->nullable();
            $table->string('icon')->nullable(); // sunny, cloudy, rainy, stormy...
            $table->timestamp('fetched_at');
            $table->timestamps();

            $table->unique('marina_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('weather_caches');
    }
};
