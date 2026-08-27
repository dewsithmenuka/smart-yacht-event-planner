<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Marina extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'city', 'latitude', 'longitude'];

    public function yachts()
    {
        return $this->hasMany(Yacht::class);
    }
}
