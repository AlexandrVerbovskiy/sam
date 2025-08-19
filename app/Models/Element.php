<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\File;
use Illuminate\Support\Facades\Storage;

class Element extends Model
{
    use HasFactory;

    protected $fillable = [
        "builder_id",
        "custom_id",
        "type",
        "data",
        "tenant"
    ];

    public function setElements($builderId, $data)
    {
        $data = json_decode($data);
        $oldData = $this->where('builder_id', $builderId)->where("tenant", null)->get();
        foreach ($oldData as $item) {
            $tmp = false;
            foreach ($data as $el) {
                $properties = get_object_vars($el);
                $key = array_keys($properties)[0];
                if ($key === "dataTables") {
                    foreach ($el->dataTables as $elem) {
                        if ($item->custom_id == $elem->id) {
                            $tmp = true;
                            break;
                        }
                    }
                    if ($tmp) {
                        break;
                    }
                }
                if ($key === "dataCharts") {
                    foreach ($el->dataCharts as $elem) {
                        if ($item->custom_id == $elem->id) {
                            $tmp = true;
                            break;
                        }
                    }
                    if ($tmp) {
                        break;
                    }
                }
            }
            if (!$tmp) {
                Storage::disk('s3')->delete($item->data);
                $datasets = Dataset::where(['element_id' => $item->custom_id, 'tenant' => null])->get();
                foreach ($datasets as $dataset) {
                    Storage::disk('s3')->delete($dataset->data);
                    $dataset->delete();
                }
                $item->delete();
            }
        }
        foreach ($data as $item) {
            $properties = get_object_vars($item);
            $key = array_keys($properties)[0];
            switch ($key) {
                case "dataTables":
                    foreach ($item->$key as $element) {
                        $this->setAws($builderId, $element, "table");
                    }
                    break;
                case "dataCharts":
                    foreach ($item->$key as $element) {
                        $this->setAws($builderId, $element, "chart");
                    }
                    break;
                case "cards":
                    foreach ($item->$key as $element) {
                        $this->setAws($builderId, $element, "card");
                    }
                    break;
                case "textEditor":
                    foreach ($item->$key as $element) {
                        $this->setAws($builderId, $element, "text-editor");
                    }
                    break;
                case "images":
                    foreach ($item->$key as $element) {
                        $this->setAws($builderId, $element, "image");
                    }
                    break;
            }
        }
        $elementWithTenant = $this->where('builder_id', $builderId)->where("tenant", "!=", null)->get();
        foreach ($elementWithTenant as $item) {
            if (!$this->where('builder_id', $builderId)->where("tenant", null)->first()) {
                Storage::disk('s3')->delete($item->data);
                $datasets = Dataset::where(['element_id' => $item->custom_id])->where("tenant", "!=", null)->get();
                $datasetModel = new Dataset();
                foreach ($datasets as $dataset) {
                    $datasetModel->deleteDataset($dataset->id);
                }
                $item->delete();
            }
        }
        $builderModel = new Builder();
        $newBuilder = $builderModel->getBuilder($builderId);
        $strData = "let domain = '" . env("APP_URL") . "';\nlet dataByJson = " . json_encode($newBuilder->json) . ";\n";
        $linkData = "dashboards/$builderId/dataByJson.js";
        Storage::disk('s3')->put($linkData, $strData);
    }

    public function setAws($builderId, $element, $type, $tenant = null)
    {
        if (isset($element->short) && $element->short === true) {
            $dbEl = $this->where("custom_id", $element->id)->where('tenant', $tenant)->first();
            if ($dbEl) {
                $content = Storage::disk('s3')->get($dbEl->data);
                $contentData = json_decode($content, true);
                $element->table = $contentData["table"];
                Storage::disk('s3')->delete($dbEl->data);
                $datasets = Dataset::where(['element_id' => $dbEl->custom_id])->where("tenant", $tenant)->get();
                $datasetModel = new Dataset();
                foreach ($datasets as $dataset) {
                    $datasetModel->deleteDataset($dataset->id);
                }
            }
        }
        $path = "dashboards/$builderId/";
        if ($tenant) {
            $path .= "tenants/$tenant/";
        }
        $path .= 'elements';
        $fileNameExt = ($tenant ? $element->custom_id : $element->id) . '.json';
        $elementContents = json_encode($element);
        $tempFilePath = tempnam(sys_get_temp_dir(), 'TMP');
        file_put_contents($tempFilePath, $elementContents);
        $res = Storage::disk('s3')->putFileAs($path, new File($tempFilePath), $fileNameExt);
        unlink($tempFilePath);
        $this->setElement($builderId, $tenant ? $element->custom_id : $element->id, $type, $res, $tenant);
    }

    public function setElement($builderId, $elementId, $type, $path, $tenant = null)
    {
        $this->updateOrCreate(["custom_id" => $elementId, "builder_id" => $builderId, "tenant" => $tenant], [
            "type" => $type,
            "data" => $path
        ]);
    }

    public function getElement($dashboardId, $id, $tenant = null)
    {
        $elementTenant = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->where("tenant", $tenant)->first();
        $element = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->first();
        if ($tenant && $element && !$elementTenant) {
//            $data = json_decode($element->data);
//            $data->tenant = $tenant;
            $this->setAws($element->builder_id, $element, $element->type, $tenant);
//            $element = $this->create([
//                "builder_id" => $element->builder_id,
//                "custom_id" => $element->custom_id,
//                "type" => $element->type,
//                "data" => json_encode($data),
//                "tenant" => $tenant,
//            ]);
//            $element = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->where("tenant", $tenant)->first();
        }
        $element = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->where("tenant", $tenant)->first();
        return $element;
    }

    public function getElements($dashboardId, $tenant = null)
    {
        return $this->where(["builder_id" => $dashboardId, "tenant" => $tenant])->get();
    }

    public function getUniqueHeaders($dashboardId)
    {
        $elements = $this->where(["builder_id" => $dashboardId])->get();
        $words = [];
        foreach ($elements as $element) {
            if (($element->type == "chart" || $element->type == "table") && $element->data) {
                $content = Storage::disk('s3')->get($element->data);
                $contentData = json_decode($content, true);
                if ($element->type == "chart") {
                    foreach ($contentData['labels'] as $label){
                        if (!in_array($label, $words)) {
                            $words[] = $label;
                        }
                    }
                }
                if ($element->type == "table") {
                    foreach ($contentData['table'][0] as $key => $value){
                        if (!in_array($key, $words)) {
                            $words[] = $key;
                        }
                    }
                }
            }
        }
        return $words;
    }
}
