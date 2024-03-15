<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Mail\ClientSecretMail;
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
        "status",
        'project_id',
        'client_secret'
    ];

    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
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

    public function dashboardsApiUsers()
    {
        return $this->hasMany(DashboardsApiUser::class);
    }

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

    public function getApiUsers($projectId, $request)
    {
        $users = $this
            ->with('dashboardsApiUsers.builder')
            ->where(['role' => "api", 'project_id' => $projectId])
            ->when($request->input('search'), function ($query) use ($request) {
                return $query->where('email', "LIKE", $request->input('search') . "%")
                    ->orWhere('client_secret', "LIKE", "%" . $request->input('search') . "%");
            })
            ->orderBy($request->input('sortBy') ?: "created_at", $request->input('direction') ?: "desc")
            ->paginate(15);
        return $users;
    }

    public function deleteApiUser($userId)
    {
        $arr = DashboardsApiUser::where('user_id', $userId)->get();
        foreach ($arr as $item) {
            TenantApiUser::where("dashboards_api_user_id", $item->id)->delete();
            $item->delete();
        }
        $this->where('id', $userId)->delete();
    }

    public function addApiUser($projectId, $request)
    {
        $check = $this->where(["email" => $request->input("email")])->first();
        if ($check) {
            return false;
        }
        $secret = Str::random();
        while ($this->where('client_secret', $secret)->first()) {
            $secret = Str::random();
        }
        try {
            Mail::to($request->input('email'))->send(new ClientSecretMail($secret));
        } catch (\Exception $e) {

        }
        return $this->create([
            "name" => "Api User",
            "email" => $request->input('email'),
            "password" => Hash::make(Str::random(8)),
            "role" => "api",
            "project_id" => $projectId,
            "client_secret" => $secret
        ]);
    }

    public function updateApiUser($projectId, $id, $request)
    {
        $user = $this->where("id", $id)->first();
        $check = $this
            ->where(["email" => $request->input("email")])
            ->first();
        if ($check && $user->email != $request->input("email")) {
            return false;
        }
        $user->update(["email" => $request->input("email")]);
        return $user;
    }
}
