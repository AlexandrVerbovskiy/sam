<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TenantApiUser extends Model
{
    use HasFactory;

    protected $fillable = ['dashboards_api_user_id', 'tenant'];
}
