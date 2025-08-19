<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::group(['middleware' => ['auth:api']], function () {
    Route::post('/datasource', [App\Http\Controllers\BuilderController::class, 'setApiDatasource']);
    Route::post('/datasource/create-column', [App\Http\Controllers\BuilderController::class, 'setApiColumn']);
    Route::post('/datasource/update-column', [App\Http\Controllers\BuilderController::class, 'updateApiColumn']);
    Route::delete('/datasource/delete-column', [App\Http\Controllers\BuilderController::class, 'deleteApiColumn']);
    Route::delete('/datasource', [App\Http\Controllers\BuilderController::class, 'clearApiDatasource']);
    Route::get('/dashboard', [App\Http\Controllers\BuilderController::class, 'getApiBuilder']);
    Route::post('/dashboard/element', [App\Http\Controllers\BuilderController::class, 'setApiElement']);
    Route::post('/dashboard/tenant', [App\Http\Controllers\BuilderController::class, 'setApiTenant']);
});
Route::post('/get-token', [App\Http\Controllers\UserController::class, 'getToken']);
Route::get('/dashboard/tenant', [App\Http\Controllers\BuilderController::class, 'getBuilderByTenant']);
Route::get('/export-excel', [App\Http\Controllers\BuilderController::class, 'exportExcel']);
Route::get('/element', [App\Http\Controllers\BuilderController::class, 'getApiElement']);


