<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Company;
use App\Models\User;

class Block extends Model
{
    use HasFactory;

    protected $fillable = [
        "title",
        "content",
        "user_id",
        "company_id",
        "path"
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function createBlock($data)
    {
        $this->create([
            "title" => $data->title,
            "content" => $data->content,
            "company_id" => $data->company_id,
            "user_id" => $data->user_id,
            "path" => $data->path,
        ]);
    }
}
