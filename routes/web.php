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

Route::middleware(['auth', 'blocked', 'verified'])->group(function () {
    Route::get('/', function () {
        if (auth()->user()->role == "admin")
            return redirect(route("admin"));
        else
            return redirect(route("projects"));
    });
    Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
    Route::get('/dashboard', [App\Http\Controllers\BlockController::class, 'index'])->name('dashboard');
    Route::get('/companies', [App\Http\Controllers\CompanyController::class, 'index'])->name('companies_all');
    Route::get('/apply_company_{id}/{userId}', [App\Http\Controllers\CompanyController::class, 'apply'])->name('apply_company');
    Route::middleware(['company_admin'])->group(function () {
        Route::get('/disable_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyDisable'])->name('disable_company_cabinet');
        Route::get('/enable_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyEnable'])->name('enable_company_cabinet');
        Route::get('/edit_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyFormEdit'])->name('form_edit_company_cabinet');
        Route::post('/edit_company/{id}/{userId}', [App\Http\Controllers\UserController::class, 'companyEdit'])->name('edit_company_cabinet');
        Route::get('/kick_user/{userId}/{companyId}/{user}', [App\Http\Controllers\UserController::class, 'userKick'])->name('kick_user');
        Route::get('/view_company/{userId}/{companyId}', [App\Http\Controllers\UserController::class, 'viewCompany'])->name('view_company');
        Route::get('/company/{companyId}/projects', [App\Http\Controllers\ProjectController::class, 'viewProjects'])->name('view_projects');
        Route::get('/company/{companyId}/project', [App\Http\Controllers\ProjectController::class, 'formAddProject'])->name('form_add_project'); //form add project
        Route::post('/company/{companyId}/project', [App\Http\Controllers\ProjectController::class, 'addProject'])->name('add_project'); //action add project
        Route::delete('/company/{companyId}/project/{projectId}', [App\Http\Controllers\ProjectController::class, 'deleteProject'])->name('delete_project'); //action delete project
        Route::get('/company/{companyId}/project-update/{projectId}', [App\Http\Controllers\ProjectController::class, 'formUpdateProject'])->name('form_update_project'); //form update project
        Route::post('/company/{companyId}/project-update/{projectId}', [App\Http\Controllers\ProjectController::class, 'updateProject'])->name('update_project'); //action update project

        Route::get('/project/{projectId}/users', [App\Http\Controllers\ProjectController::class, 'viewUsers'])->name('view_users'); //view users by project
        Route::get('/project/{projectId}/user', [App\Http\Controllers\ProjectController::class, 'formAddUser'])->name('form_add_api_user'); //form add user
        Route::post('/project/{projectId}/user', [App\Http\Controllers\ProjectController::class, 'addUser'])->name('add_api_user'); //action add user
        Route::delete('/project/{projectId}/user/{userId}', [App\Http\Controllers\ProjectController::class, 'deleteUser'])->name('delete_user'); //action delete user
        Route::get('/project/{projectId}/user-update/{userId}', [App\Http\Controllers\ProjectController::class, 'formUpdateUser'])->name('form_update_user'); //form update user
        Route::post('/project/{projectId}/user-update/{userId}', [App\Http\Controllers\ProjectController::class, 'updateUser'])->name('update_user'); //action update user

        Route::get('/accept_request/{user}/{companyId}/{userId}', [App\Http\Controllers\CompanyController::class, 'acceptRequest'])->name('accept_request');
        Route::get('/decline_request/{user}/{companyId}/{userId}', [App\Http\Controllers\CompanyController::class, 'declineRequest'])->name('decline_request');
        Route::get('/accept_request_block/{id}/{companyId}/{userId}', [App\Http\Controllers\BlocksRequestController::class, 'acceptRequest'])->name('accept_request_block');
        Route::get('/decline_request_block/{id}/{companyId}/{userId}', [App\Http\Controllers\BlocksRequestController::class, 'declineRequest'])->name('decline_request_block');
        Route::get('/view_requests/{companyId}/{userId}', [App\Http\Controllers\CompanyController::class, 'viewRequests'])->name('view_requests');
        Route::get('/view_requests_blocks/{companyId}/{userId}', [App\Http\Controllers\BlocksRequestController::class, 'viewRequestsBlocks'])->name('view_requests_blocks');
    });
    Route::middleware(['me'])->group(function () {
        Route::get('/cabinet/{id}', [App\Http\Controllers\UserController::class, 'index'])->name('cabinet');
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

Route::middleware(['auth', 'blocked', 'verified'])->group(function () {
    Route::get('/builder', [App\Http\Controllers\BuilderController::class, 'index'])->name('builder')->middleware("has_company");
    Route::post('/builder', [App\Http\Controllers\BuilderController::class, 'create']);
    Route::get('/builder/export', [App\Http\Controllers\BuilderController::class, 'export']);
    Route::post('/dataSource/create-column', [App\Http\Controllers\BuilderController::class, 'createColumn']);
    Route::post('/dataSource/update-column', [App\Http\Controllers\BuilderController::class, 'updateColumn']);
    Route::delete('/dataSource/delete-column', [App\Http\Controllers\BuilderController::class, 'deleteColumn']);
    Route::get('/datasource/column/values', [App\Http\Controllers\BuilderController::class, 'uniqueColumnValues']);
    Route::post('/dataset/create', [App\Http\Controllers\BuilderController::class, 'createDataset']);
    Route::post('/dataset/update', [App\Http\Controllers\BuilderController::class, 'updateDataset']);
    Route::delete('/dataset/delete', [App\Http\Controllers\BuilderController::class, 'deleteDataset']);
    Route::post('/dataSource/export/json', [App\Http\Controllers\BuilderController::class, 'sourceJson']);
    Route::post('/dataSource/export/excel', [App\Http\Controllers\BuilderController::class, 'sourceExcel']);
    Route::post('/dataSource/export/csv', [App\Http\Controllers\BuilderController::class, 'sourceCsv']);
    Route::post('/dataSource/clear', [App\Http\Controllers\BuilderController::class, 'clearSource']);
    Route::get('/delete-builder', [App\Http\Controllers\BuilderController::class, 'delete']);
    Route::get('/update-builder/{id}', [App\Http\Controllers\BuilderController::class, 'updateForm']);
    Route::get('/advanced-settings/{id}', [App\Http\Controllers\BuilderController::class, 'advancedSettingsForm'])->name('advanced-settings');
    Route::post('/update-builder', [App\Http\Controllers\BuilderController::class, 'update']);
    Route::post('/builder', [App\Http\Controllers\BuilderController::class, 'create']);
    Route::get('/my_builder', function () {
        return redirect()->route('projects');
    })->name('my_builder');
    Route::get('/projects', [App\Http\Controllers\ProjectController::class, 'projects'])->name('projects');
    Route::post('/dashboard/tenant', [App\Http\Controllers\BuilderController::class, 'setTenant']);
    Route::get('/project/{projectId}/dashboards', [App\Http\Controllers\ProjectController::class, 'dashboardsByProject'])->name('dashboards_by_projects');
});


Auth::routes(['verify' => true]);


Route::get('/auth/google/callback', [App\Http\Controllers\Auth\AuthController::class, 'google']);

Route::get('/auth/google', function () {
    return Socialite::driver('google')->redirect();
})->name("google");


Route::get('/read-css', [App\Http\Controllers\CssController::class, 'readCss']);
Route::get('/read-js', [App\Http\Controllers\CssController::class, 'readJS']);
Route::get('/read-config', [App\Http\Controllers\CssController::class, 'readConfig']);
Route::get('/read-html-js', [App\Http\Controllers\CssController::class, 'readHtmlJS']);
Route::get('/readme-file', [App\Http\Controllers\CssController::class, 'readmeFile']);
Route::get('/excel-js', [App\Http\Controllers\CssController::class, 'excelJs']);
Route::get('/excel-js-style', [App\Http\Controllers\CssController::class, 'excelJsStyle']);


Route::get('/open-dashboard', [App\Http\Controllers\TestController::class, 'open']);
Route::get('/get-data', [App\Http\Controllers\TestController::class, 'index']);

Route::get('/terms-and-conditions', [App\Http\Controllers\Controller::class, 'termsAndConditions'])->name('termsAndConditions');
Route::get('/privacy-policy', [App\Http\Controllers\Controller::class, 'privacyPolicy'])->name('privacyPolicy');
