<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Company;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Request as RequestModel;
use Illuminate\Validation\Rule;
use Tymon\JWTAuth\Facades\JWTAuth;


class UserController extends Controller
{
    private $user;
    private $company;
    private $request;

    public function __construct()
    {
        $this->user = new User();
        $this->company = new Company();
        $this->request = new RequestModel();
    }

    public function index($id)
    {
        $companies = $this->company->getUserCompanies($id);
        return view("user.cabinet", ["user" => $this->user->getUser($id), "companies" => $companies]);
    }

    public function userFormEdit($id)
    {
        return view("user.editUser", ["userEdit" => $this->user->getUser($id)]);
    }

    public function userEdit($id, Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
        ]);
        if ($validator->fails()) {
            return redirect(route('edit_user_cabinet', ["id" => $id]))
                ->withErrors($validator)
                ->withInput();
        }
        $this->user->editUser($id, $request);
        return redirect(route("cabinet", ["id" => $id]));
    }

    public function userLeave($userId, $companyId)
    {
        $company = $this->company->getCompany($companyId);
        $arr = $company->company_users;
        $arr = str_replace(["[", "]", "\""], "", $arr);
        $arr = explode(",", $arr);

        foreach ($arr as $key => $value) {
            if ($value == $userId) {
                unset($arr[$key]);
            }
        }
        $res = "[\"" . implode("\",\"", $arr) . "\"]";
        $company->update([
            "company_users" => $res
        ]);
        $company->save();
        $this->request->deleteRequest($userId, $companyId);
        return redirect(route("cabinet", ["id" => $userId]));
    }

    public function companyDisable($id, $userId)
    {
        $this->company->disableCompany($id);
        return redirect(route("cabinet", ["id" => $userId]));
    }

    public function companyEnable($id, $userId)
    {
        $this->company->enableCompany($id);
        return redirect(route("cabinet", ["id" => $userId]));
    }

    public function companyFormEdit($id, $userId)
    {
        return view("user.editCompany", ["userId" => $userId, "company" => $this->company->getCompany($id)]);
    }

    public function companyEdit($id, $userId, Request $request)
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
        $this->company->editCompanyCabinet($id, $request);
        return redirect(route("cabinet", ["id" => $userId]));
    }

    public function viewCompany($userId, $companyId)
    {
        $company = $this->company->getCompany($companyId);
        $arrUsers = [];
        $arr = str_replace(["[", "]", "\""], "", $company->company_users);
        $arr = explode(",", $arr);
        foreach ($arr as $key => $value) {
            $user = $this->user->getUser($value);
            array_push($arrUsers, $user);
        }
        return view("user.companyUsers", ["userId" => $userId, "company" => $company, "users" => $arrUsers]);
    }

    public function userKick($userId, $companyId, $user)
    {
        $company = $this->company->getCompany($companyId);
        $arr = str_replace(["[", "]", "\""], "", $company->company_users);
        $arr = explode(",", $arr);
        foreach ($arr as $key => $value) {
            if ($value == $user){
                unset($arr[$key]);
            }
        }
        $res = "[\"" . implode("\",\"", $arr) . "\"]";
        $company->update([
            "company_users" => $res
        ]);
        $company->save();
        $this->request->deleteRequest($user, $companyId);
        return redirect(route("view_company", ["userId" => $userId, "companyId" => $companyId]));
    }

    public function getToken(Request $request)
    {
        if ($request->input('client_secret')) {
            $user = \App\Models\User::where('client_secret', $request->input('client_secret'))->first();
            if (!$user) {
                return response()->json(['error' => 'Unauthorized'], 401);
            }
            $token = JWTAuth::fromUser($user);
        } else {
            $credentials = $request->only('email', 'password');
            if (!$token = auth('api')->attempt($credentials)) {
                return response()->json(['error' => 'Unauthorized'], 401);
            }
        }
        return $this->createNewToken($token);
    }

    protected function createNewToken($token){
        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'expires_in' => auth('api')->factory()->getTTL() * 60
        ]);
    }
}
