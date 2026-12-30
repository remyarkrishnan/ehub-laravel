<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    protected $fillable = [
        'reg_code', 'name', 'email', 'company', 'designation',
        'phone', 'event_name', 'notes', 'status', 'ticket_type',
    ];
}
