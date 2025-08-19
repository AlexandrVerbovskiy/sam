<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class DataSource extends Model
{
    use HasFactory;

    protected $fillable = ['builder_id', 'columns', 'data'];

    public function getSourceByBuilderId($id)
    {
        return $this->firstOrCreate(['builder_id' => $id]);
    }

    public function addColumn($dataSourceId, $column)
    {
        $dataSource = $this->where('id', $dataSourceId)->first();
        if ($dataSource) {
            $tmp = $dataSource->columns ? explode(',', $dataSource->columns) : [];
            $tmp[] = $column;
            $columns = implode(',', $tmp);
            $dataSource->update(['columns' => $columns]);
            if ($dataSource->data) {
                $content = Storage::disk('s3')->get($dataSource->data);
                $contentData = json_decode($content, true);
                foreach ($contentData as $key => $item) {
                    if (!isset($item[$column])) {
                        $contentData[$key][$column] = '';
                    }
                }
                Storage::disk('s3')->put($dataSource->data, json_encode($contentData));
            }
        }
        return $dataSource;
    }

    public function updateColumn($dataSourceId, $oldColumn, $newColumn)
    {
        $dataSource = $this->where('id', $dataSourceId)->first();
        if ($dataSource) {
            $elements = Element::where('builder_id', $dataSource->builder_id)->get();
            foreach ($elements as $element) {
                $datasets = Dataset::where(['element_id' => $element->custom_id, 'tenant' => $element->tenant])->get();
                if ($element->type == 'table') {
                    foreach ($datasets as $dataset) {
                        $data = json_decode($dataset->data, true);
                        if (isset($data['sort']['column']) && $data['sort']['column'] == $oldColumn) {
                            $data['sort']['column'] = $newColumn;
                        }
                        foreach ($data['filters'] as $key => $filter) {
                            if (isset($filter['column']) && $filter['column'] == $oldColumn) {
                                $data['filters'][$key]['column'] = $newColumn;
                            }
                        }
                        if (isset($data['group_by']) && isset($data['group_by']['group_columns'])) {
                            foreach ($data['group_by']['group_columns'] as $key => $column) {
                                if ($column == $oldColumn) {
                                    $data['group_by']['group_columns'][$key] = $newColumn;
                                }
                            }
                        }
                        if (isset($data['group_by']) && isset($data['group_by']['settings_columns'])) {
                            foreach ($data['group_by']['settings_columns'] as $key => $item) {
                                if ($item['column'] == $oldColumn) {
                                    $data['group_by']['settings_columns'][$key]['column'] = $newColumn;
                                }
                            }
                        }
                        if (isset($data['new_columns'])) {
                            foreach ($data['new_columns'] as $key => $column) {
                                if ($column == $oldColumn) {
                                    $data['new_columns'][$key] = $newColumn;
                                }
                            }
                        }
                        $dataset->update(['data' => json_encode($data)]);
                    }
                }
                if ($element->type == 'chart') {
                    foreach ($datasets as $dataset) {
                        $data = json_decode($dataset->data, true);
                        if (isset($data['datasets']) && $data['datasets'] == $oldColumn) {
                            $data['datasets'] = $newColumn;
                        }
                        if (isset($data['labels']) && $data['labels'] == $oldColumn) {
                            $data['labels'] = $newColumn;
                        }
                        if (isset($data['x-axis']) && $data['x-axis'] == $oldColumn) {
                            $data['x-axis'] = $newColumn;
                        }
                        $dataset->update(['data' => json_encode($data)]);
                    }
                }
            }
            $tmp = $dataSource->columns ? explode(',', $dataSource->columns) : [];
            foreach ($tmp as $key => $item) {
                if ($item == $oldColumn) {
                    $tmp[$key] = $newColumn;
                }
            }
            $columns = implode(',', $tmp);
            $dataSource->update(['columns' => $columns]);
            if ($dataSource->data) {
                $content = Storage::disk('s3')->get($dataSource->data);
                $contentData = json_decode($content, true);
                foreach ($contentData as $key => $item) {
                    if (isset($item[$oldColumn])) {
                        $contentData[$key][$newColumn] = $item[$oldColumn];
                        unset($contentData[$key][$oldColumn]);
                    }
                }
                Storage::disk('s3')->put($dataSource->data, json_encode($contentData));
            }
        }
        return $dataSource;
    }

    public function deleteColumn($dataSourceId, $column)
    {
        $dataSource = $this->where('id', $dataSourceId)->first();
        if ($dataSource) {
            $elements = Element::where('builder_id', $dataSource->builder_id)->get();
            foreach ($elements as $element) {
                $datasets = Dataset::where(['element_id' => $element->custom_id, 'tenant' => $element->tenant])->get();
                if ($element->type == 'table') {
                    foreach ($datasets as $dataset) {
                        $tmp = false;
                        $data = json_decode($dataset->data, true);
                        if (isset($data['sort']['column']) && $data['sort']['column'] == $column) {
                            $tmp = true;
                        }
                        foreach ($data['filters'] as $filter) {
                            if (isset($filter['column']) && $filter == $column) {
                                $tmp = true;
                            }
                        }
                        if (isset($data['group_by']) && isset($data['group_by']['group_columns'])) {
                            foreach ($data['group_by']['group_columns'] as $item) {
                                if ($item == $column) {
                                    $tmp = true;
                                }
                            }
                        }
                        if (isset($data['group_by']) && isset($data['group_by']['settings_columns'])) {
                            foreach ($data['group_by']['settings_columns'] as $item) {
                                if ($item['column'] == $column) {
                                    $tmp = true;
                                }
                            }
                        }
                        if (isset($data['new_columns'])) {
                            foreach ($data['new_columns'] as $item) {
                                if ($item == $column) {
                                    $tmp = true;
                                }
                            }
                        }
                        if ($tmp) {
                            $datasetModel = new Dataset();
                            $datasetModel->deleteDataset($dataset->id);
                        }
                    }
                }
                if ($element->type == 'chart') {
                    foreach ($datasets as $dataset) {
                        $tmp = false;
                        $data = json_decode($dataset->data, true);
                        if (isset($data['datasets']) && $data['datasets'] == $column) {
                            $tmp = true;
                        }
                        if (isset($data['labels']) && $data['labels'] == $column) {
                            $tmp = true;
                        }
                        if (isset($data['x-axis']) && $data['x-axis'] == $column) {
                            $tmp = true;
                        }
                        if ($tmp) {
                            $datasetModel = new Dataset();
                            $datasetModel->deleteDataset($dataset->id);
                        }
                    }
                }
            }
            $tmp = $dataSource->columns ? explode(',', $dataSource->columns) : [];
            foreach ($tmp as $key => $item) {
                if ($item == $column) {
                    unset($tmp[$key]);
                }
            }
            $columns = implode(',', $tmp);
            $dataSource->update(['columns' => $columns]);
            if ($dataSource->data) {
                $content = Storage::disk('s3')->get($dataSource->data);
                $contentData = json_decode($content, true);
                foreach ($contentData as $key => $item) {
                    if (isset($item[$column])) {
                        unset($contentData[$key][$column]);
                        if (!count($contentData[$key])) {
                            unset($contentData[$key]);
                        }
                    }
                }
                Storage::disk('s3')->put($dataSource->data, json_encode($contentData));
            }
        }
        return $dataSource;
    }

    public
    function clearSource($dataSourceId)
    {
        $dataSource = $this->where('id', $dataSourceId)->first();
        if ($dataSource->data) {
            Storage::disk('s3')->put($dataSource->data, '');
        }
        $dataSource->update(['columns' => null, 'data' => null]);
        $elements = Element::where('builder_id', $dataSource->builder_id)->get();
        $model = new Dataset();
        foreach ($elements as $element) {
            $datasets = Dataset::where(['element_id' => $element->custom_id, 'tenant' => $element->tenant])->get();
            foreach ($datasets as $dataset) {
                $model->deleteDataset($dataset->id);
            }
        }
        return $dataSource;
    }

    public
    function setData($builderId, $content)
    {
        $dataSource = $this->where('builder_id', $builderId)->first();
        if ($dataSource) {
            $arrColumns = $dataSource->columns ? explode(',', $dataSource->columns) : [];
            if (count($arrColumns)) {
                $arrValues = [];
                foreach ($content as $item) {
                    $tmp = [];
                    foreach ($arrColumns as $column) {
                        $tmp[$column] = '';
                        if (isset($item[$column])) {
                            $tmp[$column] = $item[$column];
                        }
                    }
                    if (count($tmp)) {
                        $arrValues[] = $tmp;
                    }
                }
                $linkData = "dashboards/$builderId/dataSource.json";
                $content = $dataSource->data ? Storage::disk('s3')->get($dataSource->data) : null;
                $contentData = json_decode($content, true);
                $result = $contentData ? array_merge($contentData, $arrValues) : $arrValues;
                $newContent = json_encode($result);
                $sizeInMB = strlen($newContent) / 1024 / 1024;
                if ($sizeInMB > 105) {
                    return false;
                }
                $dataSource->update(['data' => $linkData]);
                Storage::disk('s3')->put($linkData, json_encode($result));
            }
        }
        return $dataSource;
    }

    public function getUniqueHeaders($id)
    {
        $dataSource = $this->where('builder_id', $id)->first();
        $words = [];
        if ($dataSource) {
            $columns = explode(",", $dataSource->columns);
            foreach ($columns as $column) {
                if (!in_array($column, $words)) {
                    $words[] = $column;
                }
            }
        }
        return $words;
    }
}
