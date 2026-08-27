<?php

namespace App\Console\Commands;

use App\Models\Marina;
use App\Services\WeatherService;
use Illuminate\Console\Command;

class RefreshMarinaWeather extends Command
{
    protected $signature = 'weather:refresh';
    protected $description = 'Refresh the cached weather for every marina (run on a schedule).';

    public function handle(WeatherService $weather): int
    {
        Marina::all()->each(function (Marina $marina) use ($weather) {
            $weather->forMarina($marina);
            $this->line("Refreshed weather for {$marina->name}");
        });

        return self::SUCCESS;
    }
}
