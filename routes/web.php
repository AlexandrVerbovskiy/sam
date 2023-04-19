<?php

use Illuminate\Support\Facades\Route;
use Laravel\Socialite\Facades\Socialite;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::middleware(['auth', 'blocked'])->group(function () {
    Route::get('/', function () {
        if (auth()->user()->role == "admin")
            return redirect(route("admin"));
        else
            return redirect(route("cabinet", ['id' => auth()->user()->id]));
    });
    Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
    Route::middleware(['company_admin'])->group(function () {
        Route::get('/disable_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyDisable'])->name('disable_company_cabinet');
        Route::get('/enable_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyEnable'])->name('enable_company_cabinet');
        Route::get('/edit_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyFormEdit'])->name('form_edit_company_cabinet');
        Route::post('/edit_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyEdit'])->name('edit_company_cabinet');
        Route::get('/kick_user/{userId}/{companyId}/{user}', [App\Http\Controllers\UserController::class, 'userKick'])->name('kick_user');
        Route::get('/view_company/{userId}/{companyId}', [App\Http\Controllers\UserController::class, 'viewCompany'])->name('view_company');

    });
    Route::middleware(['me'])->group(function () {
        Route::get('/cabinet/{id}', [App\Http\Controllers\UserController::class, 'index'])->name('cabinet');
        Route::get('/edit_user_cabinet/{id}', [App\Http\Controllers\UserController::class, 'userFormEdit'])->name('form_edit_user_cabinet');
        Route::post('/edit_user_cabinet/{id}', [App\Http\Controllers\UserController::class, 'userEdit'])->name('edit_user_cabinet');
        Route::get('/leave_user/{userId}/{companyId}', [App\Http\Controllers\UserController::class, 'userLeave'])->name('leave_user');
    });

    Route::group(['prefix' => 'admin', "middleware" => "admin"], function () {
        Route::get('/', [App\Http\Controllers\AdminController::class, 'index'])->name('admin');
        Route::get('/companies', [App\Http\Controllers\AdminController::class, 'companies'])->name('companies');
        Route::get('/add_company', [App\Http\Controllers\AdminController::class, 'companyFormAdd'])->name('form_add_company');
        Route::post('/add_company', [App\Http\Controllers\AdminController::class, 'companyAdd'])->name('add_company');
        Route::get('/edit_company/{id}', [App\Http\Controllers\AdminController::class, 'companyFormEdit'])->name('form_edit_company');
        Route::post('/edit_company/{id}', [App\Http\Controllers\AdminController::class, 'companyEdit'])->name('edit_company');
        Route::get('/disable_company/{id}', [App\Http\Controllers\AdminController::class, 'companyDisable'])->name('disable_company');
        Route::get('/enable_company/{id}', [App\Http\Controllers\AdminController::class, 'companyEnable'])->name('enable_company');
        Route::get('/users', [App\Http\Controllers\AdminController::class, 'users'])->name('users');
        Route::get('/add_user', [App\Http\Controllers\AdminController::class, 'userFormAdd'])->name('form_add_user');
        Route::post('/add_user', [App\Http\Controllers\AdminController::class, 'userAdd'])->name('add_user');
        Route::get('/edit_user/{id}', [App\Http\Controllers\AdminController::class, 'userFormEdit'])->name('form_edit_user');
        Route::post('/edit_user/{id}', [App\Http\Controllers\AdminController::class, 'userEdit'])->name('edit_user');
        Route::get('/disable_user/{id}', [App\Http\Controllers\AdminController::class, 'userDisable'])->name('disable_user');
        Route::get('/enable_user/{id}', [App\Http\Controllers\AdminController::class, 'userEnable'])->name('enable_user');
    });
});

Auth::routes();


Route::get('/auth/google/callback', [App\Http\Controllers\Auth\AuthController::class, 'google']);

Route::get('/auth/google', function () {
    return Socialite::driver('google')->redirect();
})->name("google");
