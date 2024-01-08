<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Laravel\Sanctum\HasApiTokens;
use Tymon\JWTAuth\Contracts\JWTSubject;
use App\Notifications\CustomVerifyEmail;
use App\Notifications\CustomResetPasswordNotification;

class User extends Authenticatable implements MustVerifyEmail, JWTSubject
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

    public function getJWTIdentifier() {
        return $this->getKey();
    }

    public function getJWTCustomClaims() {
        return [];
    }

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
        return $this->where("role", "user")->paginate(9);
    }

    public function addUser($fields)
    {
        $user = $this->create([
            "name" => $fields->name,
            "email" => $fields->email,
            'password' => Hash::make($fields['password'])
        ]);
        $user->sendEmailVerificationNotification($fields['password']);
    }

    public function editUser($id, $fields)
    {
        $this->where("id", $id)->update([
            "name" => $fields->name,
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

    public function sendEmailVerificationNotification($password = null)
    {
        $this->notify(new CustomVerifyEmail($password));
    }

    public function sendPasswordResetNotification($token)
    {
        $this->notify(new CustomResetPasswordNotification($token));
    }
}
