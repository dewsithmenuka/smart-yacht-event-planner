<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class YachtImage extends Model
{
    use HasFactory;

    protected $fillable = ['yacht_id', 'path', 'is_cover', 'sort_order'];

    public function yacht()
    {
        return $this->belongsTo(Yacht::class);
    }
}
