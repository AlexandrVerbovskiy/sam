<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Company;
use App\Models\Project;

class CompanyAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response) $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (Company::where("id", $request->id)->first() && $request->userId == Company::where("id", $request->id)->first()->company_admin)
            return $next($request);
        elseif (Company::where("id", $request->companyId)->first() && $request->userId == Company::where("id", $request->companyId)->first()->company_admin)
            return $next($request);
        elseif (Company::where("id", $request->companyId)->first() && auth()->id() == Company::where("id", $request->companyId)->first()->company_admin)
            return $next($request);
        elseif (Project::where("id", $request->projectId)->first() && Company::where('id', Project::where("id", $request->projectId)->first()->company_id)->first() && auth()->id() == Company::where("id", Project::where("id", $request->projectId)->first()->company_id)->first()->company_admin) {
            return $next($request);
        } else
            return abort(403);
    }
}
