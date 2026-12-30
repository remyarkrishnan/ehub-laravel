<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'title', 'category', 'badge', 'event_date', 'time', 'venue', 'city',
        'short_desc', 'full_desc', 'agenda', 'price', 'seats_remaining',
        'total_seats', 'image', 'registration_open',
    ];

    protected function casts(): array
    {
        return [
            'agenda' => 'array',
            'registration_open' => 'boolean',
        ];
    }
}
