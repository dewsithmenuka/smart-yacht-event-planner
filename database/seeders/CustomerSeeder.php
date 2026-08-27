<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Seeds customer logins used to exercise search, booking, payments,
 * reviews, favorites and the Memory Vault as an end user.
 * ⚠️ Change or remove these passwords before deploying anywhere near production.
 */
class CustomerSeeder extends Seeder
{
    public function run(): void
    {
        $role = Role::where('slug', 'customer')->first();

        if (! $role) {
            $this->command?->warn('CustomerSeeder: "customer" role not found — run RoleSeeder first.');

            return;
        }

        foreach ([
            ['name' => 'Chloe Customer', 'email' => 'customer@smartyacht.test', 'phone' => '+1 305 555 0110'],
            ['name' => 'Daniel Reyes', 'email' => 'customer2@smartyacht.test', 'phone' => '+1 305 555 0142'],
            ['name' => 'Priya Nair', 'email' => 'customer3@smartyacht.test', 'phone' => '+44 7700 900123'],
        ] as $customer) {
            User::firstOrCreate(
                ['email' => $customer['email']],
                [
                    'name' => $customer['name'],
                    'password' => Hash::make('password'),
                    'role_id' => $role->id,
                    'phone' => $customer['phone'],
                    'is_active' => true,
                    'email_verified_at' => now(),
                ]
            );
        }
    }
}
