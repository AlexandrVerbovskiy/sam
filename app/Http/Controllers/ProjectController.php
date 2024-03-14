<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\Company;
use App\Models\Builder;
use App\Models\User;
use App\Models\DashboardsApiUser;

class ProjectController extends Controller
{
    protected $projectModel;
    protected $companyModel;
    protected $builderModel;
    protected $userModel;
    protected $dashboardsApiUserModel;

    public function __construct()
    {
        $this->projectModel = new Project();
        $this->companyModel = new Company();
        $this->builderModel = new Builder();
        $this->userModel = new User();
        $this->dashboardsApiUserModel = new DashboardsApiUser();
    }

    public function projects(Request $request)
    {
        $projects = $this->projectModel->getUserProjects($request);
        return view('availableProjects.available_projects', ['projects' => $projects]);
    }

    public function dashboardsByProject($projectId, Request $request)
    {
        $dashboards = $this->builderModel->getDashboardsByProject($projectId, $request);
        $project = $this->projectModel->getProject($projectId);
        return view('availableProjects.available_dashboards', ['dashboards' => $dashboards, "project" => $project]);
    }

    public function viewProjects($companyId, Request $request)
    {
        $company = $this->companyModel->getCompany($companyId);
        $projects = $this->projectModel->getProjects($companyId, $request);
        return view('projects.projects', ['company' => $company, 'projects' => $projects]);
    }

    public function formAddProject($companyId)
    {
        $company = $this->companyModel->getCompany($companyId);
        $dashboards = $this->builderModel->getAvailableBuilder($companyId);
        return view('projects.add_project', ['company' => $company, "dashboards" => $dashboards]);
    }

    public function formUpdateProject($companyId, $projectId)
    {
        $company = $this->companyModel->getCompany($companyId);
        $project = $this->projectModel->getProject($projectId);
        $dashboards = $this->builderModel->getAvailableBuilder($companyId, $projectId);
        $selectedDashboards = $this->builderModel->getSelectedBuilder($companyId, $projectId);
        return view('projects.update_project', [
            'company' => $company,
            "dashboards" => $dashboards,
            "project" => $project,
            "selected_dashboards" => $selectedDashboards
        ]);
    }

    public function addProject($companyId, Request $request)
    {
        if (!$request->input("name")) {
            return redirect()->back()->withErrors(['message' => "Name project is required"]);
        }
        $project = $this->projectModel->addProject($companyId, $request);
        if (!$project) {
            return redirect()->back()->withErrors(['message' => "Name project for the same company must be unique"]);
        }
        $dashboards = $request->input('dashboards');
        if ($dashboards && is_array($dashboards)) {
            $this->builderModel->setProject($project, $dashboards);
        }
        return redirect()->route('view_projects', ['companyId' => $companyId]);
    }

    public function updateProject($companyId, $projectId, Request $request)
    {
        if (!$request->input("name")) {
            return redirect()->back()->withErrors(['message' => "Name project is required"]);
        }
        $project = $this->projectModel->updateProject($companyId, $projectId, $request);
        if (!$project) {
            return redirect()->back()->withErrors(['message' => "Name project for the same company must be unique"]);
        }
        $dashboards = $request->input('dashboards');
        $this->builderModel->updateProject($project, $dashboards);
        return redirect()->route('view_projects', ['companyId' => $companyId]);
    }

    public function deleteProject($companyId, $projectId)
    {
        $this->projectModel->deleteProject($projectId);
        return redirect()->route('view_projects', ['companyId' => $companyId]);
    }

    public function viewUsers($projectId, Request $request)
    {
        $project = $this->projectModel->getProject($projectId);
        $users = $this->userModel->getApiUsers($projectId, $request);
        return view('api-user.users', ['project' => $project, 'users' => $users]);
    }

    public function formAddUser($projectId)
    {
        $project = $this->projectModel->getProject($projectId);
        $dashboards = $this->builderModel->getProjectBuilders($projectId);
        return view('api-user.add_user', ['project' => $project, "dashboards" => $dashboards]);
    }

    public function formUpdateUser($projectId, $userId)
    {
        $user = $this->userModel->getUser($userId);
        $project = $this->projectModel->getProject($projectId);
        $dashboards = $this->builderModel->getProjectBuilders($projectId);
        $selectedDashboards = $this->dashboardsApiUserModel->getProjectBuildersByUser($userId);
        return view('api-user.update_user', [
            'user' => $user,
            "dashboards" => $dashboards,
            "project" => $project,
            "selected_dashboards" => $selectedDashboards
        ]);
    }

    public function deleteUser($projectId, $userId)
    {
        $this->userModel->deleteApiUser($userId);
        return redirect()->route('view_users', ['projectId' => $projectId]);
    }

    public function addUser($projectId, Request $request)
    {
        if (!$request->input("email")) {
            return redirect()->back()->withErrors(['message' => "Email is required"]);
        }
        $user = $this->userModel->addApiUser($projectId, $request);
        if (!$user) {
            return redirect()->back()->withErrors(['message' => "Email must be unique"]);
        }
        $dashboards = $request->input('dashboards');
        if ($dashboards && is_array($dashboards)) {
            $this->dashboardsApiUserModel->setDashboardByApiUser($user, $dashboards);
        }
        return redirect()->route('view_users', ['projectId' => $projectId]);
    }

    public function updateUser($projectId, $userId, Request $request)
    {
        if (!$request->input("email")) {
            return redirect()->back()->withErrors(['message' => "Email is required"]);
        }
        $user = $this->userModel->updateApiUser($projectId, $userId, $request);
        if (!$user) {
            return redirect()->back()->withErrors(['message' => "Email must be unique"]);
        }
        $dashboards = $request->input('dashboards');
        if ($dashboards && is_array($dashboards)) {
            $this->dashboardsApiUserModel->updateDashboardByApiUser($user, $dashboards);
        }
        return redirect()->route('view_users', ['projectId' => $projectId]);
    }
}
