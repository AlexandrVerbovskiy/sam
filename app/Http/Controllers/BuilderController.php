<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Company;
use App\Models\Element;
use App\Models\Builder;
use Illuminate\Support\Facades\Storage;

class BuilderController extends Controller
{
    private $company;
    private $user;
    private $cssController;
    private $element;
    private $builder;
    protected $response;

    public function __construct()
    {
        $this->company = new Company();
        $this->cssController = new CssController();
        $this->element = new Element();
        $this->user = new User();
        $this->builder = new Builder();
        $this->response = [
            "error" => true,
            "message" => "Required fields are missing",
            "data" => []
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
        $tenants = $this->builder->getTenantsByBuilder($id);
        $companies = $this->company->getUserCompanies(auth()->id());
        return view('builder', ["builder" => $builder, "companies" => $companies, "tenants" => $tenants]);
    }

    public function getBuilderByTenant(Request $request)
    {
        $id = $request->input("id");
        $tenant = $request->input("tenant");
        if ($id) {
            $builder = $this->builder->getBuilder($id, $tenant);
            $this->response = [
                "error" => false,
                "message" => "Ok",
                "data" => $builder
            ];
        }
        return response()->json($this->response);
    }

    public function myBuilder()
    {
        $builders = $this->builder->getUserBuilders(auth()->id());
        return view('my_builder', ['builders' => $builders]);
    }

    public function create(Request $request)
    {
        if ($request->input("data_obj") && $request->input("name") && $request->input("data") && $request->input("company_id") && $request->input("preview") && $request->file("zip")) {
            $res = $this->builder->createBuilder($request, auth()->id());
            if ($res && $res->id) {
                $this->element->setElements($res->id, $request->input("data_obj"));
                $builder = $this->builder->getBuilder($res->id);
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "data" => ["builder" => $builder]
                ];
            }
        }
        return response()->json($this->response);
    }

    public function update(Request $request)
    {
        if ($request->input("data_obj") && $request->input("id") && $request->input("data") && $request->input("preview") && $request->file("zip")) {
            $res = $this->builder->updateBuilder($request);
            if ($res) {
                $this->element->setElements($request->input("id"), $request->input("data_obj"));
                $builder = $this->builder->getBuilder($request->input("id"));
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "data" => ["builder" => $builder]
                ];
            }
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

    public function getApiBuilder(Request $request)
    {
        if ($request->input("id")) {
            $tenant = $request->input("tenant");
            $builder = $this->builder->getBuilder($request->input("id"), $tenant);
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
            if (!$companyCheck) {
                return response()->json(['message' => 'Unauthenticated.'], 401);
            }
            if ($builder) {
                $fileJsPath = public_path('/js/parse.js');
                $fileLibPath = public_path('/lib.html');
                $css = $this->cssController->readCssApi();
                $strData = "let dataByJson = " . json_encode($builder->json) . ";\n";
                $fileJContents = "<script>" . $strData . file_get_contents($fileJsPath) . "</script>";
                $html = file_get_contents($fileLibPath) . "<style>$css</style><body data-id='$builder->id'>" . $builder->data . "</body></html>" . $fileJContents;
                $html = str_replace(["\n", "\r"], "", $html);

                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "json" => $builder->json,
                    "data" => $html
                ];
            }
        }
        return response()->json($this->response);
    }

    public function setApiElement(Request $request)
    {
//        $file = $request->file;
//        $path = $file->store('json_files');
//        dd($path);
//        $jsonContent = Storage::get($path);
//        $dataObject = json_decode($jsonContent);
//
//        $jsonContent = file_get_contents($file->getRealPath());
//        $dataObject = json_decode($jsonContent);


        $dashboardId = $request->input("dashboard_id");
        $id = $request->input("element_id");
        $data = $request->input("data");
        $tenant = $request->input("tenant");
        if ($dashboardId && $id && $data) {
            $element = $this->element->getElement($dashboardId, $id, $tenant);
            $builder = $this->builder->getBuilder($element->builder_id, $tenant);
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
            if (!$companyCheck) {
                return response()->json(['message' => 'Unauthenticated.'], 401);
            }
            if ($element) {
                $data["id"] = $id;
                $this->element->setElement($dashboardId, $id, $element->type, $data, $tenant);
                $builder = $this->builder->getBuilder($dashboardId, $tenant);
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "data" => $builder
                ];
            }
        }
        return response()->json($this->response);
    }
}
