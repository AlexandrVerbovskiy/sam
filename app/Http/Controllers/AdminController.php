<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Models\Company;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    private $company;
    private $user;

    public function __construct()
    {
        $this->company = new Company();
        $this->user = new User();
    }

    public function index()
    {
        return redirect()->route("users");
    }

    public function companies()
    {
        return view("admin.company.companies", ["user" => auth()->user(), "companies" => $this->company->getAllCompanies()]);
    }

    public function companyFormAdd()
    {
        return view("admin.company.add", ["user" => auth()->user(), "users" => $this->user->getAllActiveUsers()]);
    }

    public function companyAdd(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255', "unique:companies"],
        ]);
        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }
        $this->company->addCompany($request);
        return redirect(route("companies"));
    }

    public function companyFormEdit($id)
    {
        return view("admin.company.edit", ["user" => auth()->user(), "company" => $this->company->getCompany($id), "users" => $this->user->getAllActiveUsers()]);
    }

    public function companyEdit($id, Request $request)
    {

        $validator = Validator::make($request->all(), [
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('companies')->ignore($id),
            ],
        ]);
        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }
        $this->company->editCompany($id, $request);
        return redirect(route("companies"));
    }

    public function companyDisable($id)
    {
        $this->company->disableCompany($id);
        return redirect(route("companies"));
    }

    public function companyEnable($id)
    {
        $this->company->enableCompany($id);
        return redirect(route("companies"));
    }

    public function users()
    {
        return view("admin.user.users", ["user" => auth()->user(), "users" => $this->user->getAllUsers()]);
    }

    public function userFormAdd()
    {
        return view("admin.user.add", ["user" => auth()->user()]);
    }

    public function userAdd(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:8', 'confirmed']
        ]);
        if ($validator->fails()) {
            return redirect(route('add_user'))
                ->withErrors($validator)
                ->withInput();
        }
        $this->user->addUser($request);
        return redirect(route("users"));
    }

    public function userFormEdit($id)
    {
        return view("admin.user.edit", ["user" => auth()->user(), "userEdit" => $this->user->getUser($id)]);
    }

    public function userEdit($id, Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
        ]);
        if ($validator->fails()) {
            return redirect(route('edit_user', ["id" => $id]))
                ->withErrors($validator)
                ->withInput();
        }
        $this->user->editUser($id, $request);
        return redirect(route("users"));
    }

    public function userDisable($id)
    {
        $this->user->disableUser($id);
        return redirect(route("users"));
    }

    public function userEnable($id)
    {
        $this->user->enableUser($id);
        return redirect(route("users"));
    }
}
