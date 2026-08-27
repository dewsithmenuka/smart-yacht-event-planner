<?php

namespace Database\Seeders;

use App\Models\Marina;
use Illuminate\Database\Seeder;

/**
 * Seeds the marinas shown on the public Marina Search page and used as the
 * home port for every seeded yacht.
 */
class MarinaSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Port Hercule', 'city' => 'Monaco', 'latitude' => 43.7325, 'longitude' => 7.4213],
            ['name' => 'Marina Monte Carlo', 'city' => 'Monte Carlo', 'latitude' => 43.7396, 'longitude' => 7.4275],
            ['name' => 'Golfe Juan Marina', 'city' => 'Golfe-Juan', 'latitude' => 43.5667, 'longitude' => 7.0833],
            ['name' => 'Marina Bay Miami', 'city' => 'Miami', 'latitude' => 25.7743, 'longitude' => -80.1937],
        ] as $marina) {
            Marina::firstOrCreate(['name' => $marina['name']], $marina);
        }
    }
}
