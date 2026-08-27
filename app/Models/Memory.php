<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Memory extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'booking_id', 'yacht_id', 'title', 'caption', 'event_date'];

    protected function casts(): array
    {
        return ['event_date' => 'date'];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    public function yacht()
    {
        return $this->belongsTo(Yacht::class);
    }

    public function files()
    {
        return $this->hasMany(MemoryFile::class);
    }
}
