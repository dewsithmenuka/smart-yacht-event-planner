<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Order matters — each seeder below depends on the ones before it
     * (roles before users, users + marinas + amenities before yachts, etc.).
     * Every seeder is individually re-runnable via
     * `php artisan db:seed --class=XSeeder` thanks to firstOrCreate() guards.
     */
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,
            AdminSeeder::class,
            FleetManagerSeeder::class,
            CustomerSeeder::class,
            MarinaSeeder::class,
            AmenitySeeder::class,
            YachtSeeder::class,
            EventSeeder::class,
            BookingSeeder::class,   // optional — comment out to seed an empty bookings table
            PaymentSeeder::class,   // optional — depends on BookingSeeder
        ]);
    }
}
