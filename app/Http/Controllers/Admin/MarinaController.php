<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Marina;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MarinaController extends Controller
{
    /**
     * GET /admin/marinas — list + "Search marina" (by name or city).
     */
    public function index(Request $request)
    {
        $query = Marina::withCount('yachts')
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = $request->string('q');
                $q->where('name', 'like', "%{$term}%")->orWhere('city', 'like', "%{$term}%");
            });

        $sort = $request->string('sort', 'name');
        match ($sort) {
            'yachts' => $query->orderByDesc('yachts_count'),
            'city' => $query->orderBy('city'),
            default => $query->orderBy('name'),
        };

        return Inertia::render('Admin/Marinas/Index', [
            'marinas' => $query->get(),
            'filters' => $request->only(['q', 'sort']),
        ]);
    }

    /**
     * GET /admin/marinas/{marina} — View marina.
     */
    public function show(Marina $marina)
    {
        return Inertia::render('Admin/Marinas/Show', [
            'marina' => $marina->loadCount('yachts')->load('yachts'),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:255'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
        ]);

        $marina = Marina::create($data);
        ActivityLog::record('admin.marina.created', $marina);

        return back()->with('success', "{$marina->name} added.");
    }

    public function update(Request $request, Marina $marina)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:255'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
        ]);

        $marina->update($data);
        ActivityLog::record('admin.marina.updated', $marina);

        return back()->with('success', "{$marina->name} updated.");
    }

    public function destroy(Marina $marina)
    {
        abort_if($marina->yachts()->exists(), 422, 'Reassign or remove yachts from this marina first.');
        $marina->delete();

        return back()->with('success', 'Marina removed.');
    }
}
