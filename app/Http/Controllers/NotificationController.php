<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * GET /notifications — used by the bell dropdown (Inertia partial reload friendly).
     */
    public function index(Request $request)
    {
        return response()->json([
            'notifications' => $request->user()->notifications()->limit(15)->get(),
            'unread_count' => $request->user()->unreadNotifications()->count(),
        ]);
    }

    /**
     * PATCH /notifications/{id}/read
     */
    public function markRead(Request $request, string $id)
    {
        $request->user()->notifications()->where('id', $id)->first()?->markAsRead();

        return back();
    }

    /**
     * PATCH /notifications/read-all
     */
    public function markAllRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();

        return back();
    }
}
