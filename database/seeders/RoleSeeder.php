<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Roles are also created inside the migration itself so foreign keys never dangle,
        // but this seeder makes `php artisan db:seed --class=RoleSeeder` idempotent on its own.
        foreach ([
            ['name' => 'Customer', 'slug' => 'customer'],
            ['name' => 'Fleet Manager', 'slug' => 'fleet_manager'],
            ['name' => 'Administrator', 'slug' => 'admin'],
        ] as $role) {
            Role::firstOrCreate(['slug' => $role['slug']], $role);
        }
    }
}
