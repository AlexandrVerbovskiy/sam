<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Company;
use App\Models\Builder;

class BuilderController extends Controller
{
    private $company;
    private $user;
    private $builder;
    protected $response;

    public function __construct()
    {
        $this->company = new Company();
        $this->user = new User();
        $this->builder = new Builder();
        $this->response = [
            "error" => true,
            "message" => "Required fields are missing",
        ];
    }

    public function index()
    {
        $companies = $this->company->getUserCompanies(auth()->id());
        $builder = null;
        return view('builder', ["companies" => $companies, "builder" => $builder]);
    }

    public function updateForm($id)
    {
        $builder = $this->builder->getBuilder($id);
        $companies = $this->company->getUserCompanies(auth()->id());
        return view('builder', ["builder" => $builder, "companies" => $companies]);
    }

    public function myBuilder()
    {
        $builders = $this->builder->getUserBuilders(auth()->id());
        return view('my_builder', ['builders' => $builders]);
    }

    public function create(Request $request)
    {
        if ($request->input("name") && $request->input("data") && $request->input("company_id") && $request->input("preview") && $request->file("zip")) {
            $this->builder->createBuilder($request, auth()->id());
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function update(Request $request)
    {
        if ($request->input("id") && $request->input("data") && $request->input("preview") && $request->file("zip")) {
            $this->builder->updateBuilder($request);
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function delete(Request $request)
    {
        if ($request->input("id")) {
            $this->builder->deleteBuilder($request->input("id"));
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }
}
