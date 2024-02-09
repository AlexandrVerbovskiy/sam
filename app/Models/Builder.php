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
        "zip",
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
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
//            ->where("user_id", $id)
            ->whereHas("company", function ($query) use ($id) {
                $query->whereJsonContains("company_users", (string)$id)
                    ->orWhere("company_admin", $id);
            })
            ->when($search, function ($query) use ($search) {
                return $query->where("id", "LIKE", $search . "%");
            })
            ->paginate(10);
        foreach ($builders as $builder) {
            $builder = $this->setJson($builder);
        }
        return $builders;
    }

    public function createBuilder($request, $id)
    {
        $randomName = $request->input("name") . "_" . Str::random(10) . time() . ".zip";
        $file = $request->file('zip');
        $path = $file->storeAs('builders_zip', $randomName, 'public');
        return $this->create([
            "name" => $request->input("name"),
            "data" => $request->input("data"),
            "company_id" => $request->input("company_id"),
            "user_id" => $id,
            "preview" => $request->input("preview"),
            "zip" => $path,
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
            $file = $request->file('zip');
            if ($builder->zip)
                Storage::disk('public')->delete($builder->zip);
            $path = $file->storeAs('builders_zip', $builder->zip ? str_replace("builders_zip/", "", $builder->zip) : Str::random(10) . time() . ".zip", 'public');
            return $builder->update([
                "data" => $request->input("data"),
                "preview" => $request->input("preview"),
                "zip" => $path
            ]);
        }
        return false;
    }

    public function deleteBuilder($id)
    {
        $elements = Element::where("builder_id", $id)->get();
        foreach ($elements as $element) {
            Storage::disk('s3')->delete($element->data);
            $element->delete();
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
}
