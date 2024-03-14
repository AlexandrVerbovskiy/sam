<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'company_id'];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function getProjects($companyId, $request)
    {
        $projects = $this
            ->where('company_id', $companyId)
            ->when($request->input('search'), function ($query) use ($request) {
                return $query->where('name', "LIKE", $request->input('search') . "%");
            })
            ->orderBy($request->input('sortBy') ?: "created_at", $request->input('direction') ?: "desc")
            ->paginate(15);
        return $projects;
    }

    public function addProject($companyId, $request)
    {
        $check = $this->where(["company_id" => $companyId, "name" => $request->input("name")])->first();
        if ($check) {
            return false;
        }
        return $this->create([
            "name" => $request->input("name"),
            "company_id" => $companyId
        ]);
    }

    public function updateProject($companyId, $id, $request)
    {
        $project = $this->where("id", $id)->first();

        $check = $this
            ->where(["company_id" => $companyId, "name" => $request->input("name")])
            ->first();
        if ($check && $project->name != $request->input("name")) {
            return false;
        }
        $project->update(["name" => $request->input("name")]);
        return $project;
    }

    public function getProject($projectId)
    {
        return $this->where("id", $projectId)->first();
    }

    public function deleteProject($projectId)
    {
        $users = User::where(["project_id" => $projectId, "role" => "api"])->get();
        foreach ($users as $user) {
            DashboardsApiUser::where("user_id", $user->id)->delete();
            $user->delete();
        }
        Builder::where("project_id", $projectId)->update(["project_id" => null]);
        $this->where('id', $projectId)->delete();
    }

    public function getUserProjects($request, $flag = false)
    {
        $companyModel = new Company();
        $companies = $companyModel->getUserCompanies(auth()->id());
        $projects = $this
            ->with('company')
            ->whereIn("company_id", $companies->pluck("id"))
            ->when($request->input('search'), function ($query) use ($request) {
                return $query->where('name', "LIKE", $request->input('search') . "%");
            })
            ->orderBy($request->input('sortBy') ?: "created_at", $request->input('direction') ?: "desc")
            ->when($flag, function ($query) {
                return $query->get();
            }, function ($query) {
                return $query ->paginate(15);
            });
        return $projects;
    }
}
