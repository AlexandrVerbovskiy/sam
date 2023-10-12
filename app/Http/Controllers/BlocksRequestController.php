<?php

namespace App\Http\Controllers;

use App\Models\BlocksRequest;
use App\Models\Block;
use App\Models\User;
use App\Models\Company;
use Illuminate\Http\Request;

class BlocksRequestController extends Controller
{
    private $company;
    private $user;
    private $blocksRequests;
    private $block;

    public function __construct()
    {
        $this->company = new Company();
        $this->user = new User();
        $this->blocksRequests = new BlocksRequest();
        $this->block = new Block();
    }

    public function viewRequestsBlocks($company_id)
    {
        $company = $this->company->getCompany($company_id);
        if ($company && $company->company_admin != auth()->user()->id)
            return abort(403);
        $requests = $this->company->getCompanyRequestsBlock($company_id);
        return view("requests_blocks", ["requests" => $requests]);
    }

    public function acceptRequest($id, $companyId)
    {
        $block = $this->blocksRequests->getInfoBlock($id);
        $this->blocksRequests->updateStatus($block->id, "accept");
        $this->block->createBlock($block);
        return redirect()->route("view_requests_blocks", ["companyId" => $companyId, "userId" => auth()->user()->id]);
    }

    public function declineRequest($id, $companyId)
    {
        $block = $this->blocksRequests->getInfoBlock($id);
        $this->blocksRequests->updateStatus($block->id, "decline");
        return redirect()->route("view_requests_blocks", ["companyId" => $companyId, "userId" => auth()->user()->id]);
    }
}
