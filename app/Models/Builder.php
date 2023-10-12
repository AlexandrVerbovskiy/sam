<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Builder extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "company_id",
        "user_id",
        "data",
        "preview",
        "status",
        "zip",
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getUserBuilders($id)
    {
        return $this->with(["user", "company"])->where("user_id", $id)->get();
    }

    public function createBuilder($request, $id)
    {
        $randomName = $request->input("name") . "_" . Str::random(10) . time() . ".zip";
        $file = $request->file('zip');
        $path = $file->storeAs('builders_zip', $randomName, 'public');
        $this->create([
            "name" => $request->input("name"),
            "data" => $request->input("data"),
            "company_id" => $request->input("company_id"),
            "user_id" => $id,
            "preview" => $request->input("preview"),
            "zip" => $path,
        ]);
    }

    public function updateBuilder($request)
    {
        $builder = $this->where("id", $request->input("id"))->first();
        $file = $request->file('zip');
        if ($builder->zip)
            Storage::disk('public')->delete($builder->zip);
        $path = $file->storeAs('builders_zip', $builder->zip ? str_replace("builders_zip/", "", $builder->zip) : Str::random(10) . time() . ".zip", 'public');
        $builder->update([
            "data" => $request->input("data"),
            "preview" => $request->input("preview"),
            "zip" => $path
        ]);
    }

    public function deleteBuilder($id)
    {
        $this->where("id", $id)->delete();
    }

    public function getBuilder($id)
    {
        return $this->with(["user", "company"])->where("id", $id)->first();
    }
}
