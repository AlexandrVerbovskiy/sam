<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Company;

class BlockController extends Controller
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
        if (auth()->user()->role == "admin"){
            $companies = $this->company->getAllActiveCompaniesWithBlock();
        }else{
            $companies = $this->company->getMyActiveCompaniesWithBlock(auth()->user()->id);
        }
        return view("dashboard", ['companies' => $companies]);
    }
}
