<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'google',
        "status"
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function getAllActiveUsers()
    {
        return $this->where("status", "active")->get();
    }

    public function getAllUsers()
    {
        return $this->where("role", "user")->paginate(10);
    }

    public function addUser($fields)
    {
        $this->create([
            "name" => $fields->name,
            "email" => $fields->email,
            'password' => Hash::make($fields['password'])
        ]);
    }

    public function editUser($id, $fields)
    {
        $this->where("id", $id)->update([
            "name" => $fields->name,
            "email" => $fields->email
        ]);
    }

    public function getUser($id)
    {
        return $this->where("id", $id)->first();
    }

    public function disableUser($id)
    {
        return $this->where("id", $id)->update([
            "status" => "blocked"
        ]);
    }

    public function enableUser($id)
    {
        return $this->where("id", $id)->update([
            "status" => "active"
        ]);
    }

//    public function addUserToCompany($users, $id)
//    {
//        foreach ($users as $user) {
//            $this->where("email", $user)->where("company_role", null)->update([
//                "company_role" => "user",
//                "company_id" => $id
//            ]);
//        }
//    }
}
