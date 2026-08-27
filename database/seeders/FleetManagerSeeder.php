<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Seeds fleet-manager logins. YachtSeeder assigns yachts to these accounts,
 * and Dashboard/Manager (approve/reject table) is scoped to whichever
 * manager owns the yacht being booked.
 * ⚠️ Change or remove these passwords before deploying anywhere near production.
 */
class FleetManagerSeeder extends Seeder
{
    public function run(): void
    {
        $role = Role::where('slug', 'fleet_manager')->first();

        if (! $role) {
            $this->command?->warn('FleetManagerSeeder: "fleet_manager" role not found — run RoleSeeder first.');

            return;
        }

        foreach ([
            ['name' => 'Marco Fleet', 'email' => 'manager@smartyacht.test', 'phone' => '+377 6 98 76 54'],
            ['name' => 'Nadia Skipper', 'email' => 'manager2@smartyacht.test', 'phone' => '+33 6 11 22 33'],
        ] as $manager) {
            User::firstOrCreate(
                ['email' => $manager['email']],
                [
                    'name' => $manager['name'],
                    'password' => Hash::make('password'),
                    'role_id' => $role->id,
                    'phone' => $manager['phone'],
                    'is_active' => true,
                    'email_verified_at' => now(),
                ]
            );
        }
    }
}
