<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Yacht extends Model
{
    use HasFactory;

    protected $fillable = [
        'marina_id', 'manager_id', 'name', 'slug', 'description',
        'capacity', 'length_feet', 'hourly_price', 'daily_price',
        'average_rating', 'review_count', 'status',
    ];

    protected function casts(): array
    {
        return [
            'hourly_price' => 'decimal:2',
            'daily_price' => 'decimal:2',
            'average_rating' => 'decimal:2',
        ];
    }

    public function marina()
    {
        return $this->belongsTo(Marina::class);
    }

    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    public function images()
    {
        return $this->hasMany(YachtImage::class)->orderBy('sort_order');
    }

    public function coverImage()
    {
        return $this->hasOne(YachtImage::class)->where('is_cover', true);
    }

    public function amenities()
    {
        return $this->belongsToMany(Amenity::class, 'amenity_yacht');
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    /**
     * Scope: only yachts with no approved/pending booking overlapping the given range.
     */
    public function scopeAvailableBetween($query, string $start, string $end)
    {
        return $query->whereDoesntHave('bookings', function ($q) use ($start, $end) {
            $q->whereIn('status', ['pending', 'approved'])
              ->where('start_date', '<=', $end)
              ->where('end_date', '>=', $start);
        });
    }

    /**
     * Recalculate average_rating / review_count from approved reviews.
     * Called whenever a review is saved or deleted (see Review::booted()).
     */
    public function refreshRatingAggregate(): void
    {
        $approved = $this->reviews()->where('status', 'approved');

        $this->forceFill([
            'average_rating' => round($approved->avg('rating') ?? 0, 2),
            'review_count' => $approved->count(),
        ])->saveQuietly();
    }

    public function scopeSearch($query, ?string $term)
    {
        if (! $term) {
            return $query;
        }

        return $query->where(function ($q) use ($term) {
            $q->where('name', 'like', "%{$term}%")
              ->orWhereHas('marina', fn ($m) => $m->where('name', 'like', "%{$term}%")
                                                     ->orWhere('city', 'like', "%{$term}%"));
        });
    }
}
