<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Builder extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "company_id",
        "user_id",
        "data",
        "preview",
        "status",
        'project_id'
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function project()
    {
        return $this->belongsTo(Project::class);
    }


    public function elements()
    {
        return $this->hasMany(Element::class);
    }

    public function setJson($builder, $tenant = null, $short = false)
    {
        $data = [
            "dataCharts" => [],
            "dataTables" => [],
            "textEditor" => [],
            "cards" => [],
            "images" => []
        ];
        $elements = $builder->elements;
        $elements = $elements->where("tenant", $tenant);
        foreach ($elements as $element) {
            if ($element->data) {
                $fileContent = Storage::disk('s3')->get($element->data);
                $dataArray = json_decode($fileContent, true);
                if ($short && $element->type === "table" && isset($dataArray["table"]) && $dataArray["table"] && count($dataArray["table"]) > 100) {
                    $dataArray["table"] = array_slice($dataArray["table"], 0, 100);
                    $dataArray['short'] = true;
                }
                switch ($element->type) {
                    case "chart":
                        $data["dataCharts"][] = $dataArray;
                        break;
                    case "table":
                        $data["dataTables"][] = $dataArray;
                        break;
                    case "text-editor":
                        $data["textEditor"][] = $dataArray;
                        break;
                    case "card":
                        $data["cards"][] = $dataArray;
                        break;
                    case "image":
                        $data["images"][] = $dataArray;
                        break;
                    default:
                        break;
                }
            }
        }

        $builder->json = $data;
        return $builder;
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getUserBuilders($id, $search)
    {
        $builders = $this
            ->with(["user", "company", "elements"])
            ->whereHas("company", function ($query) use ($id) {
                $query->whereJsonContains("company_users", (string)$id)
                    ->orWhere("company_admin", $id);
            })
            ->when($search, function ($query) use ($search) {
                return $query->where(function ($query) use ($search) {
                    $query->where("id", "LIKE", $search . "%")
                        ->orWhere("name", "LIKE", $search . "%");
                });
            })
            ->orderBy($_GET['sortBy'] ?? 'created_at', $_GET['direction'] ?? "desc")
            ->paginate(10);
        return $builders;
    }

    public function createBuilder($request, $id)
    {
        return $this->create([
            "name" => $request->input("name"),
            "data" => $request->input("data"),
            "company_id" => $request->input("company_id"),
            "user_id" => $id,
            "preview" => $request->input("preview"),
            "project_id" => $request->input("project_id")
        ]);
    }

    public function updateBuilder($request)
    {
        $builder = $this->where("id", $request->input("id"))->first();
        if ($builder) {
            $companyCheck = new Company();
            $companyCheck = $companyCheck->checkUserInCompany($builder->company_id, auth()->id());
            if (!$companyCheck) {
                return false;
            }
            if ($request->input("project_id") && $builder->project_id != $request->input("project_id")) {
                $arr = DashboardsApiUser::where('builder_id', $builder->id)->get();
                foreach ($arr as $item) {
                    TenantApiUser::where('dashboards_api_user_id', $item->id)->delete();
                    $item->delete();
                }
            }
            return $builder->update([
                "name" => $request->input("name"),
                "data" => $request->input("data"),
                "preview" => $request->input("preview"),
                "project_id" => $request->input("project_id")
            ]);
        }
        return false;
    }

    public function deleteBuilder($id)
    {
        $elements = Element::where("builder_id", $id)->get();
        $dataSource = DataSource::where("builder_id", $id)->delete();
        $datasetModel = new Dataset();
        foreach ($elements as $element) {
            Storage::disk('s3')->delete($element->data);
            $datasets = Dataset::where(['element_id' => $element->custom_id])->where("tenant", $element->tenant)->get();
            foreach ($datasets as $dataset) {
                $datasetModel->deleteDataset($dataset->id);
            }
            $element->delete();
        }
        $arr = DashboardsApiUser::where('builder_id', $id)->get();
        foreach ($arr as $item) {
            TenantApiUser::where('dashboards_api_user_id', $item->id)->delete();
            $item->delete();
        }
        $this->where("id", $id)->delete();
    }

    public function getBuilder($id, $tenant = null, $short = false)
    {
        $builder = $this->with(["user", "company", 'elements' => function ($query) use ($tenant) {
            if ($tenant) {
                $query->where('tenant', $tenant);
            }
        }])->where("id", $id)->first();
        if ($builder) {
            $builder = $this->setJson($builder, $tenant, $short);
        }
        return $builder;
    }

    public function getTenantsByBuilder($id)
    {
        return Element::select("tenant")->where("builder_id", $id)->where("tenant", '!=', null)->groupBy("tenant")->get();
    }

    public function setProject($project, $dashboards)
    {
        $this->whereIn('id', $dashboards)->update(['project_id' => $project->id]);
    }

    public function updateProject($project, $dashboards)
    {
        $oldDashboards = $this->where('project_id', $project->id)->get()->pluck('id');
        $this->where('project_id', $project->id)->update(['project_id' => null]);
        if (is_array($dashboards)) {
            foreach ($oldDashboards as $item) {
                if (!in_array($item, $dashboards)) {
                    $arr = DashboardsApiUser::where('builder_id', $item)->get();
                    foreach ($arr as $item1) {
                        TenantApiUser::where('dashboards_api_user_id', $item1->id)->delete();
                        $item1->delete();
                    }
                }
            }
            $this->whereIn('id', $dashboards)->update(['project_id' => $project->id]);
        }
    }

    public function getAvailableBuilder($companyId, $project = null)
    {
        return $this
            ->where("company_id", $companyId)
            ->when($project, function ($query) use ($project) {
                $query->where(function ($query1) use ($project) {
                    $query1->where("project_id", $project)
                        ->orWhere("project_id", null);
                });
            }, function ($query) {
                $query->where("project_id", null);
            })
            ->get();
    }

    public function getSelectedBuilder($companyId, $project)
    {
        return $this->where(["company_id" => $companyId, "project_id" => $project])->get();
    }

    public function getProjectBuilders($projectId)
    {
        return $this->where("project_id", $projectId)->get();
    }

    public function getDashboardsByProject($projectId, $request)
    {
        return $this
            ->with('project')
            ->where("project_id", $projectId)
            ->when($request->input('search'), function ($query) use ($request) {
                return $query->where('name', "LIKE", $request->input('search') . "%")
                    ->orWhere('id', "LIKE", $request->input('search') . "%");
            })
            ->orderBy($request->input('sortBy') ?: "created_at", $request->input('direction') ?: "desc")
            ->paginate(15);
    }

    public function getProjectBuildersByTenant($projectId)
    {
        return $this
            ->join("elements as e", 'e.builder_id', '=', 'builders.id')
            ->select('e.tenant', 'builders.id', 'builders.name')
            ->where("builders.project_id", $projectId)
            ->groupBy('e.tenant', 'builders.id', 'builders.name')
            ->get();
    }
}
