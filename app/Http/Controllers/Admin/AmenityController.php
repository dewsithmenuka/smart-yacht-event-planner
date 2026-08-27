<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Amenity;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AmenityController extends Controller
{
    /**
     * GET /admin/amenities — Add / Edit / Delete amenities; "Assign Amenities"
     * to a yacht happens on the Yacht form (Admin\YachtController), which
     * consumes this same list.
     */
    public function index()
    {
        return Inertia::render('Admin/Amenities/Index', [
            'amenities' => Amenity::withCount('yachts')->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:amenities,name'],
            'icon' => ['nullable', 'string', 'max:50'],
        ]);

        $amenity = Amenity::create($data);
        ActivityLog::record('admin.amenity.created', $amenity);

        return back()->with('success', "{$amenity->name} added.");
    }

    public function update(Request $request, Amenity $amenity)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:amenities,name,'.$amenity->id],
            'icon' => ['nullable', 'string', 'max:50'],
        ]);

        $amenity->update($data);
        ActivityLog::record('admin.amenity.updated', $amenity);

        return back()->with('success', "{$amenity->name} updated.");
    }

    public function destroy(Amenity $amenity)
    {
        $amenity->yachts()->detach();
        $amenity->delete();
        ActivityLog::record('admin.amenity.deleted');

        return back()->with('success', 'Amenity removed.');
    }
}
