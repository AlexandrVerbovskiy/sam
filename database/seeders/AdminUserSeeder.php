<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;


class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        if (env('PASSWORD_ADMIN') && env('PASSWORD_ADMIN') != "" && env('EMAIL_ADMIN') && env('EMAIL_ADMIN') != "") {
            if (!User::where('email', env('EMAIL_ADMIN'))->exists()) {
                User::create([
                    'name' => 'admin',
                    'email' => env("EMAIL_ADMIN"),
                    'password' => Hash::make(env("PASSWORD_ADMIN")),
                    'role' => "admin",
                    'status' => "active",
                    'email_verified_at' => "2023-11-08 12:45:21"
                ]);
            }
        }
    }
}
