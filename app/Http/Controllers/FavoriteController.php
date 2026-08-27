<?php

namespace App\Http\Controllers;

use App\Models\Yacht;

class FavoriteController extends Controller
{
    /**
     * POST /yachts/{yacht}/favorite — toggle wishlist membership.
     */
    public function toggle(Yacht $yacht)
    {
        $user = auth()->user();
        $existing = $user->favorites()->where('yacht_id', $yacht->id)->first();

        if ($existing) {
            $existing->delete();
            $favorited = false;
        } else {
            $user->favorites()->create(['yacht_id' => $yacht->id]);
            $favorited = true;
        }

        return back()->with('favorited', $favorited);
    }
}
