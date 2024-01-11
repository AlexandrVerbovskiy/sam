<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class Request extends Model
{
    use HasFactory;

    private $company;
    private $user;

    public function __construct()
    {
        $this->company = new Company();
        $this->user = new User();
    }

    protected $fillable = [
        "id",
        "user_id",
        "company_id",
        "status"
    ];

    public function user()
    {
        return $this->belongsTo("App\User");
    }

    public function company()
    {
        return $this->belongsTo("App\Company");
    }

    public function addRequest($companyId, $userId)
    {
        $this->updateOrCreate([
            "user_id" => $userId,
            "company_id" => $companyId
        ], ["status" => 'in_progress']);
    }

    public function checkRequest($companyId, $userId)
    {
        $check = $this->where("company_id", $companyId)->where("user_id", $userId)->first();
        if (!$check) {
            $tmp = \App\Models\Company::where("id", $companyId)->where("company_admin", $userId)->first();
            if ($tmp) {
                return 'accept';
            }
        }
        if ($check) {
            if ($check->status === 'accept') {
                return 'accept';
            } elseif ($check->status === 'decline') {
                return 'decline';
            } else {
                return 'in progress';
            }
        } else
            return false;
    }

    public function getActiveRequests($id)
    {
        return $this->where("company_id", $id)->where("status", "in_progress")->get();
    }

    public function acceptRequest($userId, $companyId)
    {
        $this->where("company_id", $companyId)->where("user_id", $userId)->update(["status" => "accept"]);
        $this->company->addUserToCompany($userId, $companyId);
    }

    public function declineRequest($userId, $companyId)
    {
        $this->where("company_id", $companyId)->where("user_id", $userId)->update(["status" => "decline"]);
    }

    public function deleteRequest($userId, $companyId)
    {
        $this->where("company_id", $companyId)->where("user_id", $userId)->delete();
    }
}
