<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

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
        $this->where('builder_id', $builderId)->where("tenant", null)->delete();
        $data = json_decode($data);
        foreach ($data as $item) {
            $properties = get_object_vars($item);
            $key = array_keys($properties)[0];
            switch ($key) {
                case "dataTables":
                    foreach ($item->$key as $element) {
                        $this->setElement($builderId, $element->id, "table", $element);
                    }
                    break;
                case "dataCharts":
                    foreach ($item->$key as $element) {
                        $this->setElement($builderId, $element->id, "chart", $element);
                    }
                    break;
                case "cards":
                    foreach ($item->$key as $element) {
                        $this->setElement($builderId, $element->id, "card", $element);
                    }
                    break;
                case "textEditor":
                    foreach ($item->$key as $element) {
                        $this->setElement($builderId, $element->id, "text-editor", $element);
                    }
                    break;
                case "images":
                    foreach ($item->$key as $element) {
                        $this->setElement($builderId, $element->id, "image", $element);
                    }
                    break;
            }
        }
        $elementWithTenant = $this->where('builder_id', $builderId)->where("tenant", "!=" ,null)->get();
        foreach ($elementWithTenant as $item) {
            if (!$this->where('builder_id', $builderId)->where("tenant", null)->first()) {
                $item->delete();
            }
        }
    }

    public function setElement($builderId, $elementId, $type, $data, $tenant = null)
    {
        $this->updateOrCreate(["custom_id" => $elementId, "builder_id" => $builderId, "tenant" => $tenant], [
            "type" => $type,
            "data" => json_encode($data)
        ]);
    }

    public function getElement($dashboardId, $id, $tenant = null)
    {
        $elementTenant = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->where("tenant", $tenant)->first();
        $element = $this->where("builder_id", $dashboardId)->where("custom_id", $id)->first();
        if ($tenant && $element && !$elementTenant) {
            $data = json_decode($element->data);
            $data->tenant = $tenant;
            $element = $this->create([
                "builder_id" => $element->builder_id,
                "custom_id" => $element->custom_id,
                "type" => $element->type,
                "data" => json_encode($data),
                "tenant" => $tenant,
            ]);
        }
        return $element;
    }
}
