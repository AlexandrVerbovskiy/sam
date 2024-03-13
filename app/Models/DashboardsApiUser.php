<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DashboardsApiUser extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'builder_id'];

    public function builder()
    {
        return $this->belongsTo(Builder::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getProjectBuildersByUser($userId)
    {
        return $this->with(["builder", "user"])->where('user_id', $userId)->get();
    }

    public function setDashboardByApiUser($user, $dashboards)
    {
        foreach ($dashboards as $dashboard) {
            $this->create([
                "user_id" => $user->id,
                "builder_id" => $dashboard
            ]);
        }
    }

    public function updateDashboardByApiUser($user, $dashboards)
    {
        $this->where("user_id", $user->id)->delete();
        $this->setDashboardByApiUser($user, $dashboards);
    }

    public function checkAccess($builderId, $id)
    {
        return $this->where(["builder_id" => $builderId, "user_id" => $id])->first();
    }
}
