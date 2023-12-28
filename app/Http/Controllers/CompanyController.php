<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Company;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    private $company;
    private $user;
    private $request;

    public function __construct()
    {
        $this->company = new Company();
        $this->user = new User();
        $this->request = new \App\Models\Request();
    }

    public function index()
    {
        return view("companies", ["companies" => $this->company->getAllActiveCompanies(), "userId" => auth()->user()->id]);
    }

    public function apply($id, $userId)
    {
        $this->request->addRequest($id, $userId);
        return redirect()->route("companies_all");
    }

    public function viewRequests($companyId)
    {
        $requests = $this->request->getActiveRequests($companyId);
        $users = [];
        foreach ($requests as $item){
            array_push($users, $this->user->getUser($item->user_id));
        }
        return view("requests", ["requests" => $requests, "users" => $users, "company" => $this->company->getCompany($companyId)]);
    }

    public function acceptRequest($user, $companyId, $userId)
    {
        $this->request->acceptRequest($user, $companyId);
        return redirect()->route("view_requests", ["companyId" => $companyId, "userId" => auth()->user()->id]);
    }

    public function declineRequest($user, $companyId)
    {
        $this->request->declineRequest($user, $companyId);
        return redirect()->route("view_requests", ["companyId" => $companyId,"userId" => auth()->user()->id]);
    }
}
