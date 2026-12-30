<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    protected $fillable = [
        'inq_code', 'name', 'email', 'phone', 'service', 'message',
        'status', 'assigned_to', 'follow_up_date', 'follow_up_time', 'comments',
    ];
}
