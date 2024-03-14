<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Block;
use App\Models\BlocksRequest;

class Company extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "vat",
        "address",
        "city",
        "zipcode",
        "company_admin",
        "company_users",
        "active"
    ];

    private $user;

    public function __construct()
    {
        $this->user = new User();
    }

    public function blocks()
    {
        return $this->hasMany(Block::class)->join("users", "users.id", "=", "blocks.user_id")->orderBy("blocks.created_at", "desc");
    }

    public function projects()
    {
        return $this->hasMany(Project::class);
    }


    public function getAllCompanies()
    {
        return $this->paginate(10);
    }

    public function getAllActiveCompanies()
    {
        return $this->where("active", true)->paginate(10);
    }

    public function addCompany($fields)
    {
        $this->create([
            "name" => $fields->name,
            "vat" => $fields->vat,
            "address" => $fields->address,
            "city" => $fields->city,
            "zipcode" => $fields->zipcode,
            "company_admin" => $fields->company_admin == "0" ? null : $fields->company_admin,
        ]);
    }

    public function editCompany($id, $fields)
    {
        $this->where("id", $id)->update([
            "name" => $fields->name,
            "vat" => $fields->vat,
            "address" => $fields->address,
            "city" => $fields->city,
            "zipcode" => $fields->zipcode,
            "company_admin" => !isset($fields->company_admin) || !$fields->company_admin || $fields->company_admin == "0" ? null : $fields->company_admin,
        ]);
    }

    public function editCompanyCabinet($id, $fields)
    {
        $this->where("id", $id)->update([
            "name" => $fields->name,
            "vat" => $fields->vat,
            "address" => $fields->address,
            "city" => $fields->city,
            "zipcode" => $fields->zipcode
        ]);
    }

    public function getCompany($id)
    {
        return $this->where("id", $id)->first();
    }

    public function disableCompany($id)
    {
        return $this->where("id", $id)->update([
            "active" => false
        ]);
    }

    public function enableCompany($id)
    {
        return $this->where("id", $id)->update([
            "active" => true
        ]);
    }

    public function getUserCompanies($id)
    {
        $f = $this->whereJsonContains("company_users", (string)$id);
        $s = $this->where("company_admin", $id);
        return $f->union($s)->with('projects')->get();
    }

    public function checkUserInCompany($id, $userId)
    {
        $company = $this->where("id", $id)->first();
        $companyUsers = array_map('intval', (array)json_decode($company->company_users));
        $check = in_array($userId, $companyUsers);
        if (!$check){
            $check = $company->company_admin == $userId;
        }
        return $check;
    }

    public function addUserToCompany($userId, $companyId)
    {
        $company = $this->where("id", $companyId)->first();
        if (!$company->company_users){
            $company->update([
                "company_users" => "[\"" . $userId . "\"]"
            ]);
        }else{
            $arr = $company->company_users;
            $arr = str_replace(["[", "]", "\""], "", $arr);
            $arr = explode(",", $arr);
            array_push($arr, $userId);
            $res = "[\"" . implode("\",\"", $arr) . "\"]";
            $company->update([
                "company_users" => $res
            ]);
            $company->save();
        }
    }

    public function getAllActiveCompaniesWithBlock()
    {
        return $this->where("active", true)->with('blocks')->paginate(10);
    }

    public function getMyActiveCompaniesWithBlock($id)
    {
        $f = $this->whereJsonContains("company_users", strval($id));
        $s = $this->where("company_admin", $id);
        $companies = $f->union($s)->where("active", true)->with('blocks')->paginate(10);
        return $companies;
    }

    public function getCompanyRequestsBlock($id)
    {
        return BlocksRequest::where("status", "in_progress")->where("company_id", $id)->latest()->get();
    }
}
