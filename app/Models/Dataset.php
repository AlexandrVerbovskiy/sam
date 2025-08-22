<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use App\Http\Controllers\BuilderController;

class Dataset extends Model
{
    use HasFactory;

    protected $fillable = [
        'option',
        'element_id',
        'tenant',
        'data'
    ];

    public function addDataset($option, $elementId, $data, $tenant)
    {
        $dataset = $this->create([
            'option' => $option,
            'element_id' => $elementId,
            'data' => json_encode($data),
            'tenant' => $tenant,
        ]);
        $element = Element::where(['custom_id' => $elementId, 'tenant' => $tenant])->first();
        if ($element) {
            $fileContent = Storage::disk('s3')->get($element->data);
            $dataArray = json_decode($fileContent, true);
            if (!isset($dataArray['variables'])) {
                $dataArray['variables'] = [
                    'id' => "select-{$dataArray['id']}",
                    'name' => 'Variable',
                    'options' => []
                ];
            }
            $dataArray['variables']['options'][] = ['name' => $option, 'dataset_id' => $dataset->id];
            Storage::disk('s3')->put($element->data, json_encode($dataArray));
        }
        return $dataset;
    }

    public function editDataset($id, $option, $data)
    {
        $dataset = $this->where('id', $id)->first();
        $element = Element::where(['custom_id' => $dataset->element_id, 'tenant' => $dataset->tenant])->first();
        if ($option != $dataset->option) {
            if ($element) {
                $fileContent = Storage::disk('s3')->get($element->data);
                $dataArray = json_decode($fileContent, true);
                foreach ($dataArray['variables']['options'] as $key => $item) {
                    if (isset($item['name']) && $item['name'] == $dataset->option) {
                        $dataArray['variables']['options'][$key]['name'] = $option;
                    }
                }
                Storage::disk('s3')->put($element->data, json_encode($dataArray));
            }
        }
        $dataset->update([
            'option' => $option,
            'data' => json_encode($data),
        ]);
        return $dataset;
    }

    public function deleteDataset($id)
    {
        $dataset = $this->where('id', $id)->first();
        $element = Element::where(['custom_id' => $dataset->element_id, 'tenant' => $dataset->tenant])->first();
        if ($element) {
            $fileContent = Storage::disk('s3')->get($element->data);
            $dataArray = json_decode($fileContent, true);
            foreach ($dataArray['variables']['options'] as $key => $item) {
                if (isset($item['dataset_id']) && $item['dataset_id'] == $dataset->id) {
                    unset($dataArray['variables']['options'][$key]);
                }
            }
            Storage::disk('s3')->put($element->data, json_encode($dataArray));
        }
        return $dataset->delete();
    }

    public function getDatasetsByBuilder($id)
    {
        $arr = [];
        $elements = Element::where('builder_id', $id)->get();
        foreach ($elements as $element) {
            $datasets = $this->where(['element_id' => $element->custom_id, 'tenant' => $element->tenant])->get()->toArray();
            $arr = array_merge($arr, $datasets);
        }
        return $arr;
    }

    public function getUniqueOptions($id)
    {
        $elements = Element::where('builder_id', $id)->get();
        $words = [];
        $contr = new BuilderController();
        foreach ($elements as $element) {
            $datasets = $this->where('element_id', $element->custom_id)->get();
            foreach ($datasets as $dataset) {
                if (!in_array($dataset->option, $words)) {
                    $words[] = $dataset->option;
                }
                if ($element->type == "chart") {
                    $xWords = $contr->getXAxis($dataset, $element);
                    if ($xWords) {
                        foreach ($xWords as $xWord) {
                            if (!in_array($xWord, $words)) {
                                $words[] = $xWord;
                            }
                        }
                    }
                }
            }
        }
        return $words;
    }
}
