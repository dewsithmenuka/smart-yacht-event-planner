<?php

namespace Database\Seeders;

use App\Models\Amenity;
use Illuminate\Database\Seeder;

/**
 * Seeds the amenity picklist attached to yachts (Wi-Fi, Jacuzzi, etc.),
 * managed at Admin > Amenities and shown as badges on Yachts/Show.
 */
class AmenitySeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'Wi-Fi', 'Jacuzzi', 'Sound System', 'Sundeck',
            'Chef on Board', 'Water Toys', 'Air Conditioning', 'Bar',
        ] as $name) {
            Amenity::firstOrCreate(['name' => $name]);
        }
    }
}
