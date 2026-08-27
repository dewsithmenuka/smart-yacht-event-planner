<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Inertia\Inertia;

class EventController extends Controller
{
    /**
     * GET /events — public "View Event" listing of published events.
     */
    public function index()
    {
        return Inertia::render('Events/Index', [
            'events' => Event::with(['marina', 'yacht.coverImage'])->upcoming()->orderBy('event_date')->paginate(9),
        ]);
    }

    /**
     * GET /events/{event}
     */
    public function show(Event $event)
    {
        return Inertia::render('Events/Show', [
            'event' => $event->load(['marina', 'yacht.coverImage']),
        ]);
    }
}
