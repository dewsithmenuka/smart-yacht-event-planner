<?php

namespace Database\Seeders;

use App\Models\Amenity;
use App\Models\Marina;
use App\Models\User;
use App\Models\Yacht;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Seeds sample yachts (Search/Browse Module + Yachts/Show detail page).
 * Depends on MarinaSeeder, FleetManagerSeeder and AmenitySeeder having run first —
 * DatabaseSeeder enforces that order.
 */
class YachtSeeder extends Seeder
{
    public function run(): void
    {
        $marinas = Marina::all();
        $managers = User::whereHas('role', fn ($q) => $q->where('slug', 'fleet_manager'))->get();
        $amenities = Amenity::all();

        if ($marinas->isEmpty() || $amenities->isEmpty()) {
            $this->command?->warn('YachtSeeder: run MarinaSeeder and AmenitySeeder first.');

            return;
        }

        $yachts = [
            ['name' => 'Perfect Luxury Cruiser', 'capacity' => 12, 'length_feet' => 50, 'hourly' => 250, 'daily' => 2460,
             'desc' => 'Just fully hauled out and refurbished. Twin 600 h.p. MAN turbo diesels, 2 gen sets, 2 vacu-flush heads with showers, and a soaking tub. Sleeps 6 to 10 people.'],
            ['name' => 'Azure Horizon', 'capacity' => 10, 'length_feet' => 45, 'hourly' => 210, 'daily' => 1980,
             'desc' => 'A sleek modern flybridge yacht with a spacious sundeck, perfect for day charters and sunset events.'],
            ['name' => 'Riviera Dream', 'capacity' => 20, 'length_feet' => 70, 'hourly' => 400, 'daily' => 3600,
             'desc' => 'Ideal for corporate events and weddings — large aft deck, full crew, and an onboard chef.'],
            ['name' => 'Coral Wanderer', 'capacity' => 8, 'length_feet' => 38, 'hourly' => 160, 'daily' => 1450,
             'desc' => 'A nimble day boat with a shallow draft, great for snorkeling trips and small family gatherings.'],
            ['name' => 'Midnight Serenade', 'capacity' => 16, 'length_feet' => 60, 'hourly' => 320, 'daily' => 2980,
             'desc' => 'A moody, elegant charter with mood lighting and a sound system built for after-dark celebrations.'],
        ];

        foreach ($yachts as $i => $y) {
            $yacht = Yacht::firstOrCreate(
                ['slug' => Str::slug($y['name'])],
                [
                    'marina_id' => $marinas[$i % $marinas->count()]->id,
                    'manager_id' => $managers->isNotEmpty() ? $managers[$i % $managers->count()]->id : null,
                    'name' => $y['name'],
                    'description' => $y['desc'],
                    'capacity' => $y['capacity'],
                    'length_feet' => $y['length_feet'],
                    'hourly_price' => $y['hourly'],
                    'daily_price' => $y['daily'],
                    'average_rating' => 4.5,
                    'review_count' => 0,
                    'status' => 'active',
                ]
            );

            // Note: we deliberately do NOT seed a YachtImage row here. There's no
            // actual file on disk to point it at (this seeder doesn't copy binaries
            // into storage/app/public), so a fake path just produces a broken image
            // icon in the UI. Leaving yacht.images empty lets the frontend's
            // resources/js/lib/stockPhotos.js fallback show a real yacht photo
            // instead — upload a real cover photo via the admin Yacht form any
            // time and it will automatically take priority over the fallback.

            if ($yacht->amenities()->count() === 0) {
                $yacht->amenities()->attach($amenities->random(min(4, $amenities->count()))->pluck('id'));
            }
        }
    }
}
