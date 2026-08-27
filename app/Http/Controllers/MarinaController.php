<?php

namespace App\Http\Controllers;

use App\Models\Marina;
use Illuminate\Http\Request;
use Inertia\Inertia;

/**
 * Public-facing Marina Search (Search Module). Distinct from
 * Admin\MarinaController, which is the admin CRUD screen — this is the
 * customer-facing browse/search/sort experience, mirroring YachtController.
 */
class MarinaController extends Controller
{
    /**
     * GET /marinas — search marinas by name/city, sort, browse.
     */
    public function index(Request $request)
    {
        $query = Marina::withCount('yachts')
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = $request->string('q');
                $q->where(fn ($w) => $w->where('name', 'like', "%{$term}%")->orWhere('city', 'like', "%{$term}%"));
            });

        $sort = $request->string('sort', 'name');
        match ($sort) {
            'yachts' => $query->orderByDesc('yachts_count'),
            'city' => $query->orderBy('city'),
            default => $query->orderBy('name'),
        };

        return Inertia::render('Marinas/Index', [
            'marinas' => $query->get(),
            'filters' => $request->only(['q', 'sort']),
        ]);
    }

    /**
     * GET /marinas/{marina} — marina detail with its yachts.
     */
    public function show(Marina $marina)
    {
        return Inertia::render('Marinas/Show', [
            'marina' => $marina->loadCount('yachts')->load(['yachts' => fn ($q) => $q->where('status', 'active')->with('coverImage')]),
        ]);
    }
}
