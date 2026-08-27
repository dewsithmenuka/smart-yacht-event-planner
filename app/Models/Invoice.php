<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Invoice extends Model
{
    use HasFactory;

    protected $fillable = ['booking_id', 'invoice_number', 'subtotal', 'tax', 'total', 'pdf_path'];

    protected static function booted(): void
    {
        static::creating(function (Invoice $invoice) {
            $invoice->invoice_number ??= 'INV-' . strtoupper(Str::random(10));
        });
    }

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }
}
