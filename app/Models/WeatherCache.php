<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WeatherCache extends Model
{
    use HasFactory;

    protected $fillable = [
        'marina_id', 'temperature_c', 'wind_speed_kph', 'humidity_pct', 'rain_chance_pct', 'icon', 'fetched_at',
    ];

    protected function casts(): array
    {
        return ['fetched_at' => 'datetime'];
    }

    public function marina()
    {
        return $this->belongsTo(Marina::class);
    }

    public function isStale(): bool
    {
        return $this->fetched_at->lt(now()->subMinutes(30));
    }
}
