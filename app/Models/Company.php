<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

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

    public function getAllCompanies()
    {
        return $this->paginate(10);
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
        $f = $this->whereJsonContains("company_users", $id);
        $s = $this->where("company_admin", $id);
        return $f->union($s)->get();
    }
}
