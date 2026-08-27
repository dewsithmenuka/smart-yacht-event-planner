<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name');        // Guest, Customer, Fleet Manager, Administrator
            $table->string('slug')->unique(); // customer, fleet_manager, admin
            $table->timestamps();
        });

        DB::table('roles')->insert([
            ['name' => 'Customer', 'slug' => 'customer', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Fleet Manager', 'slug' => 'fleet_manager', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Administrator', 'slug' => 'admin', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('roles');
    }
};
