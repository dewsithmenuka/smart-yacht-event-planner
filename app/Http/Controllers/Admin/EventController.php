<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Event;
use App\Models\Marina;
use App\Models\Yacht;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    /**
     * GET /admin/events — Create/Update/Delete/View Event, assign yacht + marina.
     */
    public function index()
    {
        return Inertia::render('Admin/Events/Index', [
            'events' => Event::with(['marina', 'yacht'])->orderByDesc('event_date')->paginate(15),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Events/Form', [
            'marinas' => Marina::orderBy('name')->get(['id', 'name']),
            'yachts' => Yacht::orderBy('name')->get(['id', 'name', 'marina_id', 'capacity']),
        ]);
    }

    public function store(Request $request)
    {
        $event = Event::create($this->validated($request) + ['created_by' => auth()->id()]);

        ActivityLog::record('admin.event.created', $event);

        return redirect()->route('admin.events.index')->with('success', "Event \"{$event->title}\" created.");
    }

    public function edit(Event $event)
    {
        return Inertia::render('Admin/Events/Form', [
            'event' => $event,
            'marinas' => Marina::orderBy('name')->get(['id', 'name']),
            'yachts' => Yacht::orderBy('name')->get(['id', 'name', 'marina_id', 'capacity']),
        ]);
    }

    public function update(Request $request, Event $event)
    {
        $event->update($this->validated($request));

        ActivityLog::record('admin.event.updated', $event);

        return redirect()->route('admin.events.index')->with('success', "Event \"{$event->title}\" updated.");
    }

    public function destroy(Event $event)
    {
        $event->delete();
        ActivityLog::record('admin.event.deleted');

        return back()->with('success', 'Event deleted.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'marina_id' => ['nullable', 'exists:marinas,id'],
            'yacht_id' => ['nullable', 'exists:yachts,id'],
            'event_date' => ['required', 'date'],
            'start_time' => ['nullable', 'date_format:H:i'],
            'end_time' => ['nullable', 'date_format:H:i', 'after:start_time'],
            'capacity' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', 'in:draft,published,cancelled,completed'],
        ]);
    }
}
