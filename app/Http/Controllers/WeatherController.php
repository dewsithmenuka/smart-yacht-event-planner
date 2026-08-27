<?php

namespace App\Http\Controllers;

use App\Models\Marina;
use App\Services\WeatherService;

class WeatherController extends Controller
{
    /**
     * GET /marinas/{marina}/weather — polled from the yacht detail page.
     */
    public function show(Marina $marina, WeatherService $weather)
    {
        return response()->json($weather->forMarina($marina));
    }
}
