<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;


class AuthController extends Controller
{
    public function google()
    {
        $data = Socialite::driver('google')->stateless()->user();
        $user = User::where('google', $data->id)->first();
        $key = Str::random(20);
        session(['key' => $key]);
        if ($user == null) {
            $password = substr(md5(uniqid(rand(), true)), 0, 8);
            $hashPass = Hash::make($password);
            $user = User::where('email', $data->email)->first();
            $attributesToUpdate = [
                'name' => $data->user["name"],
                'email' => $data->email,
                'remember_token' => $data->token,
                'google' => $data->id
            ];
            if (!$user) {
                $attributesToUpdate['password'] = $hashPass;
            }
            $user = User::updateOrCreate(['email' => $data->email], $attributesToUpdate);
            $user->sendEmailVerificationNotification();
        } else {
            $user->update([
                'refresh_token' => $data->refreshToken,
            ]);
        }
        Auth::login($user);

        return redirect('/');
    }
}
