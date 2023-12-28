<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BlocksRequest extends Model
{
    use HasFactory;

    protected $fillable =[
        "title",
        "content",
        "user_id",
        "company_id",
        "path",
        "status"
    ];

    public function getInfoBlock($id)
    {
        return $this->where("id", $id)->first();
    }

    public function updateStatus($id, $status)
    {
        $this->where("id", $id)->update(["status" => $status]);
    }
}
