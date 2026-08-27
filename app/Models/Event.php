<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'created_by', 'marina_id', 'yacht_id', 'title', 'description',
        'event_date', 'start_time', 'end_time', 'capacity', 'status',
    ];

    protected function casts(): array
    {
        return ['event_date' => 'date'];
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function marina()
    {
        return $this->belongsTo(Marina::class);
    }

    public function yacht()
    {
        return $this->belongsTo(Yacht::class);
    }

    public function scopeUpcoming($query)
    {
        return $query->where('status', 'published')->where('event_date', '>=', now()->toDateString());
    }
}
