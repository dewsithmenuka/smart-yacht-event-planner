<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MemoryFile extends Model
{
    use HasFactory;

    protected $fillable = ['memory_id', 'path', 'original_name', 'type', 'size_bytes'];

    public function memory()
    {
        return $this->belongsTo(Memory::class);
    }

    public static function typeFromMime(string $mime): string
    {
        return match (true) {
            str_starts_with($mime, 'image/') => 'photo',
            str_starts_with($mime, 'video/') => 'video',
            $mime === 'application/pdf' => 'pdf',
            default => 'document',
        };
    }
}
