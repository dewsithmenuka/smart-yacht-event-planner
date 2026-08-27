<?php

namespace App\Http\Controllers;

use App\Models\Marina;
use App\Models\Yacht;
use Illuminate\Http\Request;
use Inertia\Inertia;

class YachtController extends Controller
{
    /**
     * GET /yachts — search & filter (Search screens in the brief).
     */
    public function index(Request $request)
    {
        $query = Yacht::query()
            ->with(['marina', 'coverImage'])
            ->where('status', 'active')
            ->search($request->string('q')->toString());

        if ($request->filled('marina_id')) {
            $query->where('marina_id', $request->integer('marina_id'));
        }

        if ($request->filled('min_capacity')) {
            $query->where('capacity', '>=', $request->integer('min_capacity'));
        }

        if ($request->filled('max_price')) {
            $query->where('daily_price', '<=', $request->float('max_price'));
        }

        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->availableBetween($request->string('start_date'), $request->string('end_date'));
        }

        $sort = $request->string('sort', 'rating');
        match ($sort) {
            'price_low' => $query->orderBy('daily_price'),
            'price_high' => $query->orderByDesc('daily_price'),
            default => $query->orderByDesc('average_rating'),
        };

        return Inertia::render('Yachts/Index', [
            'yachts' => $query->paginate(9)->withQueryString(),
            'marinas' => Marina::orderBy('name')->get(['id', 'name', 'city']),
            'filters' => $request->only(['q', 'marina_id', 'min_capacity', 'max_price', 'start_date', 'end_date', 'sort']),
        ]);
    }

    /**
     * GET /yachts/{yacht} — detail page with booking widget.
     */
    public function show(Yacht $yacht)
    {
        $yacht->load(['marina', 'images', 'amenities', 'manager', 'reviews.user']);

        $isFavorited = auth()->check()
            ? $yacht->id && auth()->user()->favoriteYachts()->where('yacht_id', $yacht->id)->exists()
            : false;

        return Inertia::render('Yachts/Show', [
            'yacht' => $yacht,
            'isFavorited' => $isFavorited,
        ]);
    }
}
