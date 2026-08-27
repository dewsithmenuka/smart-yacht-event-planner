<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Amenity;
use App\Models\Marina;
use App\Models\User;
use App\Models\Yacht;
use App\Models\YachtImage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class YachtController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Yachts/Index', [
            'yachts' => Yacht::with(['marina', 'coverImage'])->latest()->paginate(15),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Yachts/Form', [
            'marinas' => Marina::orderBy('name')->get(['id', 'name']),
            'managers' => User::whereHas('role', fn ($q) => $q->where('slug', 'fleet_manager'))->get(['id', 'name']),
            'amenities' => Amenity::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);

        $yacht = Yacht::create($data + ['slug' => Str::slug($data['name']) . '-' . Str::random(4)]);

        $this->syncAmenitiesAndImage($request, $yacht);

        ActivityLog::record('admin.yacht.created', $yacht);

        return redirect()->route('admin.yachts.index')->with('success', "{$yacht->name} created.");
    }

    public function edit(Yacht $yacht)
    {
        return Inertia::render('Admin/Yachts/Form', [
            'yacht' => $yacht->load('amenities'),
            'marinas' => Marina::orderBy('name')->get(['id', 'name']),
            'managers' => User::whereHas('role', fn ($q) => $q->where('slug', 'fleet_manager'))->get(['id', 'name']),
            'amenities' => Amenity::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(Request $request, Yacht $yacht)
    {
        $yacht->update($this->validated($request, $yacht));
        $this->syncAmenitiesAndImage($request, $yacht);

        ActivityLog::record('admin.yacht.updated', $yacht);

        return redirect()->route('admin.yachts.index')->with('success', "{$yacht->name} updated.");
    }

    /**
     * PATCH /admin/yachts/{yacht}/archive — "Archive Yacht" rather than a hard delete.
     */
    public function archive(Yacht $yacht)
    {
        $yacht->update(['status' => 'archived']);
        ActivityLog::record('admin.yacht.archived', $yacht);

        return back()->with('success', "{$yacht->name} archived.");
    }

    private function validated(Request $request, ?Yacht $yacht = null): array
    {
        return $request->validate([
            'marina_id' => ['required', 'exists:marinas,id'],
            'manager_id' => ['nullable', 'exists:users,id'],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'capacity' => ['required', 'integer', 'min:1'],
            'length_feet' => ['required', 'integer', 'min:1'],
            'hourly_price' => ['required', 'numeric', 'min:0'],
            'daily_price' => ['required', 'numeric', 'min:0'],
            'status' => ['required', 'in:active,maintenance,archived'],
            // File Upload Security: explicit raster mime whitelist (no svg — avoids
            // stored-XSS via inline <script> in an uploaded "image") and a size cap.
            'cover_image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
    }

    private function syncAmenitiesAndImage(Request $request, Yacht $yacht): void
    {
        if ($request->filled('amenity_ids')) {
            $yacht->amenities()->sync($request->input('amenity_ids'));
        }

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('yachts/' . $yacht->id, 'public');
            YachtImage::where('yacht_id', $yacht->id)->update(['is_cover' => false]);
            YachtImage::create(['yacht_id' => $yacht->id, 'path' => $path, 'is_cover' => true]);
        }
    }
}
