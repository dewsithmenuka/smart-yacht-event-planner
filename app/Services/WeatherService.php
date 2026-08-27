<?php

namespace App\Services;

use App\Models\Marina;
use App\Models\WeatherCache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * Thin wrapper around Open-Meteo (no API key required) with a 30-minute DB cache
 * per marina, matching the "Weather Module" in the spec (current temp, wind,
 * humidity, rain forecast, weather icon).
 */
class WeatherService
{
    public function forMarina(Marina $marina): array
    {
        $cache = WeatherCache::where('marina_id', $marina->id)->first();

        if ($cache && ! $cache->isStale()) {
            return $this->present($cache);
        }

        $fetched = $this->fetch($marina);

        $cache = WeatherCache::updateOrCreate(
            ['marina_id' => $marina->id],
            $fetched + ['fetched_at' => now()]
        );

        return $this->present($cache);
    }

    private function fetch(Marina $marina): array
    {
        try {
            $response = Http::timeout(5)->get('https://api.open-meteo.com/v1/forecast', [
                'latitude' => $marina->latitude,
                'longitude' => $marina->longitude,
                'current' => 'temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation_probability',
            ]);

            $current = $response->json('current', []);

            return [
                'temperature_c' => $current['temperature_2m'] ?? null,
                'humidity_pct' => $current['relative_humidity_2m'] ?? null,
                'wind_speed_kph' => $current['wind_speed_10m'] ?? null,
                'rain_chance_pct' => $current['precipitation_probability'] ?? 0,
                'icon' => $this->iconFor($current['precipitation_probability'] ?? 0),
            ];
        } catch (\Throwable $e) {
            Log::warning('WeatherService fetch failed: ' . $e->getMessage());

            // Fail soft — the UI should never break just because the weather API is down.
            return [
                'temperature_c' => null,
                'humidity_pct' => null,
                'wind_speed_kph' => null,
                'rain_chance_pct' => null,
                'icon' => 'unknown',
            ];
        }
    }

    private function iconFor(?int $rainChance): string
    {
        return match (true) {
            $rainChance === null => 'unknown',
            $rainChance >= 60 => 'stormy',
            $rainChance >= 30 => 'rainy',
            default => 'sunny',
        };
    }

    private function present(WeatherCache $cache): array
    {
        return [
            'temperature_c' => $cache->temperature_c,
            'humidity_pct' => $cache->humidity_pct,
            'wind_speed_kph' => $cache->wind_speed_kph,
            'rain_chance_pct' => $cache->rain_chance_pct,
            'icon' => $cache->icon,
            'fetched_at' => $cache->fetched_at,
        ];
    }
}
