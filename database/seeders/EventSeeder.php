<?php

namespace Database\Seeders;

use App\Models\Event;
use App\Models\Marina;
use App\Models\User;
use App\Models\Yacht;
use Illuminate\Database\Seeder;

/**
 * Seeds curated events (Events/Index & Events/Show) — distinct from a
 * customer's individual Booking. Depends on AdminSeeder, MarinaSeeder and
 * YachtSeeder having run first — DatabaseSeeder enforces that order.
 */
class EventSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::whereHas('role', fn ($q) => $q->where('slug', 'admin'))->first();
        $yachts = Yacht::with('marina')->get();

        if (! $admin || $yachts->isEmpty()) {
            $this->command?->warn('EventSeeder: run AdminSeeder and YachtSeeder first.');

            return;
        }

        $events = [
            ['title' => 'Monaco Sunset Mixer', 'days' => 14, 'status' => 'published', 'capacity' => 40,
             'desc' => 'An evening networking cruise around the harbour with drinks and live music.'],
            ['title' => 'Riviera New Year Countdown', 'days' => 45, 'status' => 'published', 'capacity' => 80,
             'desc' => 'A large-capacity charter event with fireworks views and a full-service bar.'],
            ['title' => 'Corporate Regatta Day', 'days' => 21, 'status' => 'draft', 'capacity' => 30,
             'desc' => 'Team-building sailing day for corporate clients — still finalizing the schedule.'],
            ['title' => 'Golfe-Juan Jazz Cruise', 'days' => -7, 'status' => 'completed', 'capacity' => 25,
             'desc' => 'A relaxed evening jazz cruise that has already taken place.'],
        ];

        foreach ($events as $i => $e) {
            $yacht = $yachts[$i % $yachts->count()];

            Event::firstOrCreate(
                ['title' => $e['title']],
                [
                    'created_by' => $admin->id,
                    'marina_id' => $yacht->marina_id,
                    'yacht_id' => $yacht->id,
                    'description' => $e['desc'],
                    'event_date' => now()->addDays($e['days'])->toDateString(),
                    'start_time' => '18:00',
                    'end_time' => '22:00',
                    'capacity' => $e['capacity'],
                    'status' => $e['status'],
                ]
            );
        }
    }
}
