<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReviewRequest;
use App\Models\Yacht;

class ReviewController extends Controller
{
    /**
     * POST /yachts/{yacht}/reviews
     */
    public function store(StoreReviewRequest $request, Yacht $yacht)
    {
        if ($request->filled('booking_id')) {
            abort_if(
                $yacht->reviews()->where('booking_id', $request->integer('booking_id'))->exists(),
                422,
                'You have already reviewed this booking.'
            );
        }

        $yacht->reviews()->create([
            'user_id' => auth()->id(),
            'booking_id' => $request->input('booking_id'),
            'rating' => $request->integer('rating'),
            'comment' => $request->input('comment'),
            'status' => 'approved',
        ]);

        return back()->with('success', 'Thanks — your review has been posted.');
    }

    /**
     * DELETE /reviews/{review}
     */
    public function destroy(\App\Models\Review $review)
    {
        abort_unless($review->user_id === auth()->id(), 403);
        $review->delete();

        return back()->with('success', 'Review removed.');
    }
}
