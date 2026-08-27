<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Seeds the administrator login used to explore the Admin console
 * (Users, Yachts, Marinas, Settings, Audit Log, Reports).
 * ⚠️ Change or remove this password before deploying anywhere near production.
 */
class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $role = Role::where('slug', 'admin')->first();

        if (! $role) {
            $this->command?->warn('AdminSeeder: "admin" role not found — run RoleSeeder first.');

            return;
        }

        User::firstOrCreate(
            ['email' => 'admin@smartyacht.test'],
            [
                'name' => 'Ava Administrator',
                'password' => Hash::make('password'),
                'role_id' => $role->id,
                'phone' => '+377 6 12 34 56',
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
