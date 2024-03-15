<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Company;
use App\Models\Project;
use App\Models\Element;
use App\Models\Builder;
use App\Models\DashboardsApiUser;
use App\Models\TenantApiUser;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Facades\Excel;
use Spatie\SimpleExcel\SimpleExcelWriter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use function Symfony\Component\Translation\t;

class BuilderController extends Controller
{
    private $company;
    private $project;
    private $user;
    private $cssController;
    private $element;
    private $builder;
    protected $response;
    protected $dashboardsApiUser;
    protected $tenantApiUser;

    public function __construct()
    {
        $this->company = new Company();
        $this->project = new Project();
        $this->dashboardsApiUser = new DashboardsApiUser();
        $this->tenantApiUser = new TenantApiUser();
        $this->cssController = new CssController();
        $this->element = new Element();
        $this->user = new User();
        $this->builder = new Builder();
        $this->response = [
            "error" => true,
            "message" => "Required fields are missing",
            "data" => []
        ];
    }

    public function index(Request $request)
    {
        $companies = $this->company->getUserCompanies(auth()->id());
        $projects = $this->project->getUserProjects($request, true);
        $builder = null;
        return view('builder', ["companies" => $companies, "builder" => $builder, "projects" => $projects]);
    }

    public function updateForm($id, Request $request)
    {
        $builder = $this->builder->getBuilder($id, null, true);
        $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        if (!$companyCheck) {
            return abort(401);
        }
        $tenants = $this->builder->getTenantsByBuilder($id);
        $companies = $this->company->getUserCompanies(auth()->id());
        $projects = $this->project->getUserProjects($request, true);
        return view('builder', ["builder" => $builder, "companies" => $companies, "tenants" => $tenants, "projects" => $projects]);
    }

    public function getBuilderByTenant(Request $request)
    {
        $id = $request->input("id");
        $tenant = $request->input("tenant");
        if ($id) {
            $builder = $this->builder->getBuilder($id, $tenant, true);
            $this->response = [
                "error" => false,
                "message" => "Ok",
                "data" => $builder
            ];
        }
        return response()->json($this->response);
    }

    public function myBuilder(Request $request)
    {
        $builders = $this->builder->getUserBuilders(auth()->id(), $request->input("search"));
        return view('my_builder', ['builders' => $builders]);
    }

    public function create(Request $request)
    {
        if ($request->input("data_obj") && $request->input("name") && $request->input("data") && $request->input("company_id") && $request->input("preview")) {
            $res = $this->builder->createBuilder($request, auth()->id());
            if ($res && $res->id) {
                $this->element->setElements($res->id, $request->input("data_obj"));
                $builder = $this->builder->getBuilder($res->id);
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "data" => ["builder" => $builder]
                ];
            }
        }
        return response()->json($this->response);
    }

    public function update(Request $request)
    {
        if ($request->input("data_obj") && $request->input("id") && $request->input("data") && $request->input("preview")) {
            $res = $this->builder->updateBuilder($request);
            if ($res) {
                $this->element->setElements($request->input("id"), $request->input("data_obj"));
                $builder = $this->builder->getBuilder($request->input("id"));
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "data" => ["builder" => $builder]
                ];
            }
        }
        return response()->json($this->response);
    }

    public function delete(Request $request)
    {
        if ($request->input("id")) {
            $this->builder->deleteBuilder($request->input("id"));
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function getApiBuilder(Request $request)
    {
        if ($request->input("id")) {
            $tenant = $request->input("tenant");
            $builder = $this->builder->getBuilder($request->input("id"), $tenant);
            if (!$builder) {
                return response()->json(['message' => 'Dashboard Not Found.'], 404);
            }
            if (auth()->user()->role == "api") {
                $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), $tenant);
            } else {
                $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
            }
            if (!$companyCheck) {
                return response()->json(['message' => 'Unauthenticated.'], 401);
            }
            if ($builder) {
                $fileLibPath = public_path('/lib.html');
                $css = $this->cssController->readCssApi();
                $cssLinks = "";
                foreach ($css as $item) {
                    $cssLinks .= "<link rel='stylesheet' href='$item'>";
                }
                $jsLink = env("APP_URL") . '/js/parse.js';
                $strData = "let domain = '" . env("APP_URL") . "';\nlet dataByJson = " . json_encode($builder->json) . ";\n";
                $linkData = $tenant ? "dashboards/$builder->id/tenants/$tenant/dataByJson.js" : "dashboards/$builder->id/dataByJson.js";
                Storage::disk('s3')->put($linkData, $strData);
                $pathDataByJson = env("AWS_URL") . $linkData;
                $startJs = "
                    <script>
document.addEventListener('DOMContentLoaded', function (){
let loading = document.createElement('div');
loading.classList.add('loading-text');
loading.setAttribute('id', 'loader');

let loaderTextBlock = document.createElement('div');
loaderTextBlock.classList.add('loader-text-block');

let wrapper = document.createElement('div');
wrapper.classList.add('wrapper-loader');
wrapper.append(loaderTextBlock);

loading.appendChild(wrapper);

document.querySelector('body').appendChild(loading);
let script1 = document.createElement('script');
let script2 = document.createElement('script');
script1.src = '$pathDataByJson';
script2.src = '$jsLink';
document.head.appendChild(script1);
script1.addEventListener('load', function () {
        console.log('script1 загружен и выполнен');
        document.head.appendChild(script2);
        script2.addEventListener('load', function () {
            document.getElementById('loader').remove();
        })
})
});
</script>
                ";
                $fileJContents = "$startJs";
                $textTenant = $tenant ?: "";
                $html = file_get_contents($fileLibPath) . "$cssLinks $fileJContents<body data-id='$builder->id' data-tenant='$textTenant' class='api'>" . $builder->data . "</body></html>";
                $html = str_replace(["\n", "\r"], "", $html);
                $this->response = [
                    "error" => false,
                    "message" => "Ok",
                    "json" => $builder->json,
                    "data" => $html
                ];
//                $jsonContent = json_encode($this->response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
//                $tempFileName = 'data-' . time() . '.json';
//                $tempFilePath = sys_get_temp_dir() . '/' . $tempFileName;
//                if (file_put_contents($tempFilePath, $jsonContent) === false) {
//                    return response()->download($tempFilePath, $tempFileName, [
//                        'Content-Type' => 'application/json',
//                        'Content-Disposition' => 'attachment; filename="' . $tempFileName . '"'
//                    ])->deleteFileAfterSend();
//                }
            }
        }
        return response()->json($this->response);
    }

    public function setApiElement(Request $request)
    {
        $dashboardId = $request->input("dashboard_id");
        $id = $request->input("element_id");
        $tenant = $request->input("tenant");
        $file = $request->file('file');
        try {
            $request->validate([
                'file' => 'required|file',
                'element_id' => 'required',
                'dashboard_id' => 'required',
            ]);
        } catch (ValidationException $e) {
            $this->response['message'] = $e->getMessage();
            return response()->json($this->response, 422);
        }
        if ($dashboardId && $id && $file) {
            $builder = $this->builder->getBuilder($dashboardId, $tenant);
            if (!$builder) {
                return response()->json(['message' => 'Dashboard  Not Found.'], 404);
            }
            if (auth()->user()->role == "api") {
                $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), $tenant);
            } else {
                $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
            }
            if (!$companyCheck) {
                return response()->json(['message' => 'Unauthenticated.'], 401);
            }
            $content = file_get_contents($file->getRealPath());
            $data = json_decode($content);
            if (is_null($data) || !isset($data->id)) {
                return response()->json(['error' => true, "message" => "Invalid file structure. The id key is missing."], 400);
            }
            if (isset($data->src) && !$data->src) {
                return response()->json(['error' => true, "message" => "The field src can not be empty"], 400);
            }
            if ($data->id !== $id) {
                return response()->json(['error' => true, "message" => "Id elements do not match"], 400);
            }
            $fileName = $id;
            $path = "dashboards/$dashboardId/";
            if ($tenant) {
                $path .= "tenants/$tenant/";
            }
            $path .= 'elements';
            $fileNameExt = $fileName . '.' . $file->getClientOriginalExtension();
            $element = $this->element->getElement($dashboardId, $id, $tenant);
            $linkData = $tenant ? "dashboards/$builder->id/tenants/$tenant/dataByJson.js" : "dashboards/$builder->id/dataByJson.js";
            $oldFile = Storage::disk('s3')->get($linkData);
            $sizeOldFile = $oldFile ? round(Storage::disk('s3')->size($linkData) / 1024 / 1024, 2) : 0;
            $fileSize = round($file->getSize() / 1024 / 1024 * 0.8, 2);
            if ($sizeOldFile + $fileSize > 110) {
                $this->response['error'] = true;
                $this->response['message'] = "The file with full dashboard should be no more than 100 MB. Old file $sizeOldFile MB. Your file takes up $fileSize MB of space in the general file.";
                return response()->json($this->response, 422);
            }
            $oldFileEl = $element ? Storage::disk('s3')->get($path . "/" . $element->custom_id . ".json") : null;
            $jsonOldFileEl = json_decode($oldFileEl);
            if ($element && $element->type == "table" && $jsonOldFileEl && isset($jsonOldFileEl->colorTable) && $jsonOldFileEl->colorTable && !isset($data->colorTable)) {
                $data->colorTable = $jsonOldFileEl->colorTable;
                $res = Storage::disk('s3')->put($path . "/$fileNameExt", json_encode($data)) ? $path . "/$fileNameExt" : false;
            } else {
                $res = Storage::disk('s3')->putFileAs($path, $file, $fileNameExt);
            }
            if ($res && $element) {
                $this->element->setElement($dashboardId, $id, $element->type, $res, $tenant);
                $newBuilder = $this->builder->getBuilder($dashboardId, $tenant);
                $strData = "let domain = '" . env("APP_URL") . "';\nlet dataByJson = " . json_encode($newBuilder->json) . ";\n";
                $res2 = Storage::disk('s3')->put($linkData, $strData);
                $sizeNewFile = round(Storage::disk('s3')->size($linkData) / 1024 / 1024, 2);
                if ($sizeNewFile > 100) {
                    if ($oldFile) {
                        Storage::disk('s3')->put($linkData, $oldFile);
                    }
                    if ($oldFileEl) {
                        Storage::disk('s3')->put($res, $oldFileEl);
                    }
                    $this->response['error'] = true;
                    $this->response['message'] = "The file with full dashboard should be no more than 100 MB. Old file $sizeOldFile MB, but with your element $sizeNewFile MB.";
                    return response()->json($this->response, 422);
                } else {
                    $this->response = [
                        "error" => false,
                        "message" => "Ok",
                    ];
                }
            }
        }
        return response()->json($this->response);
    }

    public function export(Request $request)
    {
        $id = $request->input("id");
        if ($id) {
            $jsonResponse = $this->getApiBuilder($request);
            $dataArray = $jsonResponse->getData(true);
            if ($dataArray && count($dataArray)) {
                return response($dataArray["data"])
                    ->header('Content-Type', 'text/html')
                    ->header('Content-Disposition', 'attachment; filename="page.html"');
            }
        }
        return redirect()->back();
    }

    public function exportExcel(Request $request)
    {
        $dataRequest = $request->input("data");
        try {
            $request->validate([
                'data' => 'required',
            ]);
        } catch (ValidationException $e) {
            $this->response['message'] = $e->getMessage();
            return response()->json($this->response, 404);
        }
        $dataRequest = json_decode($dataRequest, true);
        $dashboardId = $dataRequest["dashboard_id"] ?? null;
        $id = $dataRequest["element_id"] ?? null;
        $filters = $dataRequest["filters"] ?? null;
        $group = $dataRequest["group_by"] ?? null;
        $newColumns = $dataRequest["new_columns"] ?? null;
        $sort = $dataRequest["sort"] ?? null;
        $tenant = $dataRequest["tenant"] ?? null;
        $format = $dataRequest["format"] ?? "xlsx";
        if ($format !== "xlsx" && $format !== "csv") {
            $format = "xlsx";
        }
        if ($dashboardId && $id) {
            $builder = $this->builder->getBuilder($dashboardId, $tenant);
            if (!$builder) {
                return response()->json(['error' => true, 'message' => 'Dashboard not found.'], 404);
            }
            $element = $this->element->getElement($dashboardId, $id, $tenant);
            if (!$element) {
                return response()->json(['error' => true, 'message' => 'Element not found.'], 404);
            }
            switch ($element->type) {
                case "table":
                    $data = Storage::disk('s3')->get($element->data);
                    $data = json_decode($data);
                    if (!$data && !isset($data->table)) {
                        return response()->json(['error' => true, 'message' => 'Something went wrong'], 500);
                    }
                    $table = $this->filterData($data->table, $filters);
                    $table = $this->groupData($table, $group);
                    $table = $this->sortData($table, $sort);
                    $table = $this->hideColumn($table, $newColumns);
                    $i = 0;
                    $query = new Collection($table);
                    $writer = SimpleExcelWriter::streamDownload("$element->custom_id.$format");
                    if (count($table)) {
                        $writer->addHeader(array_keys((array)$table[0]));
                        foreach ($query->lazy(1000) as $record) {
                            $writer->addRow(array_values((array)$record));
                            if ($i % 1000 === 0) {
                                flush();
                            }
                            $i++;
                        }
                    }
                    return $writer->toBrowser();
                case "chart":
                    $data = Storage::disk('s3')->get($element->data);
                    $data = json_decode($data);
                    if (!$data) {
                        return response()->json(['error' => true, 'message' => 'Something went wrong'], 500);
                    }
                    $data = $this->filterChart($data, $filters);
                    $data = $this->groupChart($data, $group);
                    array_unshift($data->labels, "");
                    $writer = SimpleExcelWriter::streamDownload("$element->custom_id.$format");
                    if ($data) {
                        $writer->addHeader($data->labels);
                        foreach ($data->datasets as $record) {
                            $tmp = [$record->label];
                            $arr = array_merge($tmp, $record->data);
                            $writer->addRow($arr);
                        }
                    }
                    return $writer->toBrowser();
                default:
                    return response()->json(['error' => true, 'message' => 'Element type has been table or chart.'], 422);
            }
        }
        return response()->json(['error' => true, 'message' => 'dashboard_id and element_id are required fields'], 400);
    }

    public function filterData($data, $filters)
    {
        if ($filters && is_array($filters) && count($filters) > 0) {
            foreach ($filters as $filter) {
                $column = $filter["column"] ?? "";
                $query = $filter["query"] ?? "";
                if (is_array($query) || $filter["operator"] === "between") {
                    $query = is_array($query) ? array_map('strtolower', $query) : "";
                    switch ($filter["operator"]) {
                        case "between":
                            $from = $filter["from"] ?? "";
                            $to = $filter["to"] ?? "";
                            $typeColumn = $filter["type_column"] ?? "";

                            switch ($typeColumn) {
                                case 'string':
                                    $from = Str::lower($from);
                                    $to = Str::lower($to);
                                    foreach ($data as $key => $item) {
                                        if (isset($item->{$column})) {
                                            $text = Str::lower($item->{$column});
                                            if ($from > $text || $text > $to) {
                                                unset($data[$key]);
                                            }
                                        }
                                    }
                                    break;
                                case 'date':
                                    $from = Carbon::parse($from);
                                    $to = Carbon::parse($to);
                                    foreach ($data as $key => $item) {
                                        if (isset($item->{$column})) {
                                            $text = Carbon::parse($item->{$column});
                                            if ($from > $text || $text > $to) {
                                                unset($data[$key]);
                                            }
                                        }
                                    }
                                    break;
                                case 'number':
                                    $from = (double)$from;
                                    $to = (double)$to;
                                    foreach ($data as $key => $item) {
                                        if (isset($item->{$column})) {
                                            $text = (double)$item->{$column};
                                            if ($from > $text || $text > $to) {
                                                unset($data[$key]);
                                            }
                                        }
                                    }
                                    break;
                                default:
                                    break;
                            }
                            break;
                        case "contains":
                            foreach ($data as $key => $item) {
                                if (isset($item->{$column})) {
                                    $found = false;
                                    foreach ($query as $q) {
                                        if (str_contains(Str::lower($item->{$column}), Str::lower($q))) {
                                            $found = true;
                                            break;
                                        }
                                    }
                                    if (!$found) {
                                        unset($data[$key]);
                                    }
                                }
                            }
                            break;
                        case "start_with":
                            foreach ($data as $key => $item) {
                                if (isset($item->{$column})) {
                                    $matchFound = false;
                                    foreach ($query as $q) {
                                        if (str_starts_with(Str::lower($item->{$column}), Str::lower($q))) {
                                            $matchFound = true;
                                            break;
                                        }
                                    }
                                    if (!$matchFound) {
                                        unset($data[$key]);
                                    }
                                }
                            }
                            break;
                        case "exact":
                            foreach ($data as $key => $item) {
                                if (isset($item->{$column})) {
                                    $matchFound = false;
                                    foreach ($query as $q) {
                                        if (Str::lower($item->{$column}) == Str::lower($q)) {
                                            $matchFound = true;
                                            break;
                                        }
                                    }
                                    if (!$matchFound) {
                                        unset($data[$key]);
                                    }
                                }
                            }
                            break;
                        default:
                            break;
                    }
                }
            }
        }
        return array_values($data);
    }

    public function sortData($data, $sort)
    {
        if (isset($sort["column"]) && $sort["column"]) {
            $sortDirection = $sort["direction"] ?? "descending";
            $sortKey = $sort["column"];
            if (!isset($data[0]->{$sortKey})) {
                return $data;
            }
            $compareFunction = function ($a, $b) use ($sortKey, $sortDirection) {
                if ($a->{$sortKey} == $b->{$sortKey}) {
                    return 0;
                }
                if ($sortDirection == 'ascending') {
                    return ($a->{$sortKey} < $b->{$sortKey}) ? -1 : 1;
                } else {
                    return ($a->{$sortKey} > $b->{$sortKey}) ? -1 : 1;
                }
            };
            uasort($data, $compareFunction);
        }
        return $data;
    }

    public function filterChart($data, $filters)
    {
        if ($filters) {
            if (isset($filters["axis-x"]) && is_array($filters["axis-x"])) {
                foreach ($data->labels as $key => $label) {
                    if (!in_array($label, $filters["axis-x"])) {
                        foreach ($data->datasets as $dataset) {
                            unset($dataset->data[$key]);
                        }
                        unset($data->labels[$key]);
                    }
                }
            }
            if (isset($filters["datasets"]) && is_array($filters["datasets"])) {
                $trimmedArray = array_map('trim', $filters["datasets"]);
                foreach ($data->datasets as $key => $dataset) {
                    if (!in_array($dataset->label, $trimmedArray)) {
                        unset($data->datasets[$key]);
                    }
                }
            }
            $data->datasets = array_values($data->datasets);
        }
        return $data;
    }

    public function hideColumn($table, $newColumns)
    {
        if ($newColumns && is_array($newColumns)) {
            foreach ($table as $index => $item) {
                foreach ($item as $key => $value) {
                    if (!in_array($key, $newColumns)) {
                        unset($item->{$key});
                    }
                }
                $table[$index] = $item;
            }
        }
        return $table;
    }

    public function groupData($table, $group)
    {
        if ($group && ((isset($group['group_columns']) && is_array($group['group_columns']) && count($group['group_columns'])) ||
                (isset($group['settings_columns']) && is_array($group['settings_columns']) && count($group['settings_columns'])))) {
            $result = [];
            foreach ($table as $item) {
                $key = '';
                foreach ($group['group_columns'] as $key1 => $group_column) {
                    if (!isset($item->{$group_column})) {
                        unset($group['group_columns'][$key1]);
                    } else {
                        $key .= $item->{$group_column} . "*|*";
                    }
                }
                if (!isset($result[$key])) {
                    $result[$key] = [];
                }
                $tmp = [];
                foreach ($group['group_columns'] as $group_column) {
                    if (isset($item->{$group_column})) {
                        $tmp[$group_column] = $item->{$group_column};
                    }
                }
                if (isset($group['settings_columns']) && is_array($group['settings_columns']) && count($group['settings_columns']) > 0) {
                    foreach ($group['settings_columns'] as $key1 => $settings_column) {
                        if (!isset($item->{$settings_column['column']})) {
                            unset($group['settings_columns'][$key1]);
                            continue;
                        }
                        if (isset($settings_column['column'])) {
                            $tmp[$settings_column['column']] = $item->{$settings_column['column']};
                        }
                    }
                }
                $result[$key][] = $tmp;
            }
            $data = [];
            foreach ($result as $item) {
                $tmp = [];
                foreach ($item as $record) {
                    foreach ($group['group_columns'] as $group_column) {
                        $tmp[$group_column] = $record[$group_column] ?? "";
                    }
                    if (isset($group['settings_columns']) && is_array($group['settings_columns']) && count($group['settings_columns']) > 0) {
                        foreach ($group['settings_columns'] as $settings_column) {
                            if (isset($settings_column['column']) && isset($settings_column['operator'])) {
                                switch ($settings_column['operator']) {
                                    case "sum":
                                        $tmp[$settings_column['column'] . " (Sum)"] = array_sum(array_column($item, $settings_column['column']));
                                        break;
                                    case "max":
                                        $tmp[$settings_column['column'] . " (Max)"] = max(array_column($item, $settings_column['column']));
                                        break;
                                    case "min":
                                        $tmp[$settings_column['column'] . " (Min)"] = min(array_column($item, $settings_column['column']));
                                        break;
                                    case "count":
                                        $tmp[$settings_column['column'] . " (Count)"] = count(array_column($item, $settings_column['column']));
                                        break;
                                    case "avg":
                                        $tmp[$settings_column['column'] . " (Average)"] = round(array_sum(array_column($item, $settings_column['column'])) / count(array_column($item, $settings_column['column'])), 2);
                                        break;
                                }
                            }
                        }
                    }
                    break;
                }
                $data[] = $tmp;
            }
        }
        return $data ?? $table;
    }

    public function groupChart($data, $group)
    {
        if ($group && isset($group['operator']) && $group['operator'] != "none" && $group['operator'] != "") {
            $tmp = [];
            foreach ($data->datasets as $item) {
                foreach ($data->labels as $key => $label) {
                    if (!isset($tmp[$key])) {
                        $tmp[$key] = [];
                    }
                    $tmp[$key][] = $item->data[$key];
                }
            }
            foreach ($tmp as $key => $item) {
                switch ($group['operator']) {
                    case "sum":
                        $data->datasets[0]->data[$key] = array_sum($item);
                        $data->datasets[0]->label = "Sum";
                        break;
                    case "max":
                        $data->datasets[0]->data[$key] = max($item);
                        $data->datasets[0]->label = "Max";
                        break;
                    case "min":
                        $data->datasets[0]->data[$key] = min($item);
                        $data->datasets[0]->label = "Min";
                        break;
                    case "count":
                        $data->datasets[0]->data[$key] = count($item);
                        $data->datasets[0]->label = "Count";
                        break;
                    case "avg":
                        $data->datasets[0]->data[$key] = array_sum($item) / (count($item) ?: 1);
                        $data->datasets[0]->label = "Average";
                        break;
                }
            }
            $data->datasets = array_slice($data->datasets, 0, 1);
        }
        return $data;
    }
}
