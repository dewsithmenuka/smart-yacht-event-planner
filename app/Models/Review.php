<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'yacht_id', 'booking_id', 'rating', 'comment', 'status'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function yacht()
    {
        return $this->belongsTo(Yacht::class);
    }

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    protected static function booted(): void
    {
        // Keep the yacht's average_rating / review_count in sync whenever a review is saved or removed.
        static::saved(fn (Review $review) => $review->yacht->refreshRatingAggregate());
        static::deleted(fn (Review $review) => $review->yacht->refreshRatingAggregate());
    }
}
