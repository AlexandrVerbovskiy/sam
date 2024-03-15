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

    public function tenants()
    {
        return $this->hasMany(TenantApiUser::class, "dashboards_api_user_id", "id");
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getProjectBuildersByUser($userId)
    {
        return $this->with(["builder", "user"])->where('user_id', $userId)->get();
    }

    public function getProjectBuildersByUserByTenant($userId)
    {
        return $this->with(["builder", "user", "tenants"])->where('user_id', $userId)->get();
    }

    public function setDashboardByApiUser($user, $dashboards)
    {
        foreach ($dashboards as $dashboard) {
            $arr = explode("|+|", $dashboard);
            if (isset($arr[1]) && $arr[1]) {
                $res = $this->where([
                    "user_id" => $user->id,
                    "builder_id" => $arr[0]
                ])->first();
                if (!$res) {
                    $res = $this->create([
                        "user_id" => $user->id,
                        "builder_id" => $arr[0]
                    ]);
                }
                TenantApiUser::create([
                    "dashboards_api_user_id" => $res->id,
                    "tenant" => $arr[1]
                ]);
            } else {
                $this->create([
                    "user_id" => $user->id,
                    "builder_id" => $arr[0]
                ]);
            }
        }
    }

    public function updateDashboardByApiUser($user, $dashboards)
    {
        $arr = $this->where("user_id", $user->id)->get();
        foreach ($arr as $item) {
            TenantApiUser::where([
                "dashboards_api_user_id" => $item->id,
            ])->delete();
            $item->delete();
        }
        if ($dashboards && is_array($dashboards)) {
            $this->setDashboardByApiUser($user, $dashboards);
        }
    }

    public function checkAccess($builderId, $id, $tenant = null)
    {
        $check = null;
        $arr = $this->where(["builder_id" => $builderId, "user_id" => $id])->get();
        if ($tenant) {
            foreach ($arr as $item) {
                if (TenantApiUser::where([
                    "dashboards_api_user_id" => $item->id,
                ])->first()) {
                    $check = true;
                    break;
                }
            }
        } else {
            if (isset($arr[0])) {
                $check = true;
            }
        }
        return $check;
    }
}
