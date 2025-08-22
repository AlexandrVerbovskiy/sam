<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Dataset;
use App\Models\Company;
use App\Models\DataSource;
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
use PhpOffice\PhpSpreadsheet\IOFactory;
use Illuminate\Validation\ValidationException;
use function Symfony\Component\Translation\t;

class BuilderController extends Controller
{
    private $company;
    private $project;
    private $user;
    private $dataSource;
    private $cssController;
    private $element;
    private $builder;
    protected $response;
    protected $dashboardsApiUser;
    protected $tenantApiUser;
    protected $dataset;

    public function __construct()
    {
        $this->company = new Company();
        $this->dataSource = new DataSource();
        $this->project = new Project();
        $this->dashboardsApiUser = new DashboardsApiUser();
        $this->tenantApiUser = new TenantApiUser();
        $this->cssController = new CssController();
        $this->element = new Element();
        $this->user = new User();
        $this->builder = new Builder();
        $this->dataset = new Dataset();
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

    public function advancedSettingsForm($id)
    {
        $builder = $this->builder->getBuilder($id, null, true);
        $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        if (!$companyCheck) {
            return abort(401);
        }
        $tenants = $this->builder->getTenantsByBuilder($id);
        $dataSource = $this->dataSource->getSourceByBuilderId($id);
        $datasets = $this->dataset->getDatasetsByBuilder($id);
        return view('advanced_settings', ["builder" => $builder, "tenants" => $tenants, "dataSource" => $dataSource, 'datasets' => $datasets]);
    }

    public function createColumn(Request $request)
    {
        $dataSourceId = $request->input('datasource_id');
        $column = $request->input('column');
        if ($dataSourceId && $column) {
            $dataSource = $this->dataSource->addColumn($dataSourceId, $column);
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function setApiColumn(Request $request)
    {
        $dashboardId = $request->input('builder_id');
        $builder = $this->builder->getBuilder($dashboardId, null);
        if (!$builder) {
            return response()->json(['message' => 'Dashboard  Not Found.'], 404);
        }
        if (auth()->user()->role == "api") {
            $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), null);
        } else {
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        }
        if (!$companyCheck) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        $dataSource = $this->dataSource->getSourceByBuilderId($dashboardId);
        $request->merge(['datasource_id' => $dataSource->id]);
        return $this->createColumn($request);
    }

    public function createDataset(Request $request)
    {
        $elementId = $request->input('element_id');
        $tenant = $request->input('tenant');
        $option = $request->input('option');
        $data = $request->input('data');
        if ($elementId && $option && $data) {
            $dataset = $this->dataset->addDataset($option, $elementId, $data, $tenant);
            $this->response = [
                "error" => false,
                "message" => "Ok",
                "data" => $dataset
            ];
        }
        return response()->json($this->response);
    }

    public function updateApiColumn(Request $request)
    {
        $dashboardId = $request->input('builder_id');
        $builder = $this->builder->getBuilder($dashboardId, null);
        if (!$builder) {
            return response()->json(['message' => 'Dashboard  Not Found.'], 404);
        }
        if (auth()->user()->role == "api") {
            $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), null);
        } else {
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        }
        if (!$companyCheck) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        $dataSource = $this->dataSource->getSourceByBuilderId($dashboardId);
        $request->merge(['datasource_id' => $dataSource->id]);
        return $this->updateColumn($request);
    }

    public function updateColumn(Request $request)
    {
        $dataSourceId = $request->input('datasource_id');
        $newColumn = $request->input('new_column');
        $oldColumn = $request->input('old_column');
        if ($dataSourceId && $newColumn && $oldColumn) {
            $dataSource = $this->dataSource->updateColumn($dataSourceId, $oldColumn, $newColumn);
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function updateDataset(Request $request)
    {
        $id = $request->input('id');
        $option = $request->input('option');
        $data = $request->input('data');
        if ($id && $option && $data) {
            $dataset = $this->dataset->editDataset($id, $option, $data);
            $this->response = [
                "error" => false,
                "message" => "Ok",
                "data" => $dataset
            ];
        }
        return response()->json($this->response);
    }

    public function deleteApiColumn(Request $request)
    {
        $dashboardId = $request->input('builder_id');
        $builder = $this->builder->getBuilder($dashboardId, null);
        if (!$builder) {
            return response()->json(['message' => 'Dashboard  Not Found.'], 404);
        }
        if (auth()->user()->role == "api") {
            $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), null);
        } else {
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        }
        if (!$companyCheck) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        $dataSource = $this->dataSource->getSourceByBuilderId($dashboardId);
        $request->merge(['datasource_id' => $dataSource->id]);
        return $this->deleteColumn($request);
    }

    public function deleteColumn(Request $request)
    {
        $dataSourceId = $request->input('datasource_id');
        $column = $request->input('column');
        if ($dataSourceId && $column) {
            $dataSource = $this->dataSource->deleteColumn($dataSourceId, $column);
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function deleteDataset(Request $request)
    {
        $id = $request->input('id');
        if ($id) {
            $dataset = $this->dataset->deleteDataset($id);
            $this->response = [
                "error" => false,
                "message" => "Ok"
            ];
        }
        return response()->json($this->response);
    }

    public function clearSource(Request $request)
    {
        $dataSourceId = $request->input('datasource_id');
        if ($dataSourceId) {
            $dataSource = $this->dataSource->clearSource($dataSourceId);
            $this->response = [
                "error" => false,
                "message" => "Ok",
            ];
        }
        return response()->json($this->response);
    }

    public function clearApiDatasource(Request $request)
    {
        $dashboardId = $request->input('builder_id');
        $builder = $this->builder->getBuilder($dashboardId, null);
        if (!$builder) {
            return response()->json(['message' => 'Dashboard  Not Found.'], 404);
        }
        if (auth()->user()->role == "api") {
            $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), null);
        } else {
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        }
        if (!$companyCheck) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        $dataSource = $this->dataSource->getSourceByBuilderId($dashboardId);
        $request->merge(['datasource_id' => $dataSource->id]);
        return $this->clearSource($request);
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
            $lang = $request->input("lang", "en");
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
                $arrayTranslates = [];
                $headersMain = [];
                $headersDatasource = [];
                $options = [];
                $defaultWords = [
                    'of',
                    "min",
                    "max",
                    "contains",
                    "from",
                    "Dataset Query",
                    "Operator",
                    "average",
                    "Select rule",
                    "Select option",
                    "none",
                    "Group",
                    "Min",
                    "Max",
                    "Sum",
                    "Average",
                    "Count",
                    "Reset Filter",
                    "Filter",
                    "X-axis Query",
                    "Dataset",
                    "Labels",
                    "Search",
                    "Filter options",
                    "Columns Names",
                    "Exact",
                    "Contains",
                    "Start with",
                    "Between",
                    "None",
                    "From",
                    "To",
                    'Showing',
                    'to',
                    'entries',
                    "Datasets",
                    "Group By",
                    "Options"
                ];
                if ($lang) {
                    $headersMain = $this->element->getUniqueHeaders($builder->id);
                    $headersDatasource = $this->dataSource->getUniqueHeaders($builder->id);
                    $options = $this->dataset->getUniqueOptions($builder->id);
                    $words = array_values(array_unique(array_merge($defaultWords, $headersMain, $headersDatasource, $options)));
                    $text = implode("|||", $words);
                    $parameters = array(
                        'lang' => $lang,
                        'text' => $text
                    );
                    $url = env("TRANSLATE_URL") . '?' . http_build_query($parameters);
                    $ch = curl_init($url);
                    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
                    $response = json_decode(curl_exec($ch), true, 512, JSON_UNESCAPED_UNICODE);
                    curl_close($ch);
                    if ($response && isset($response['result'])) {
                        $mark = "|||";
                        if (str_contains($response['result'], '、')) {
                            $mark = "、";
                        }
                        $translates = explode($mark, $response['result']);
                        $translates = array_filter($translates, fn($w) => trim($w) !== '/' && trim($w) !== '');
                        $translates = array_values($translates);
//                        dd($translates, $words);
                        foreach ($translates as $key => $value) {
                            $arrayTranslates[$words[$key]] = trim($translates[$key]);
                        }
                    }
                }
//                dd($arrayTranslates);
                $jsonTranslates = json_encode($arrayTranslates, JSON_UNESCAPED_UNICODE);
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
const translates = `$jsonTranslates`;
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
        $optionId = $dataRequest["options_id"] ?? null;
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
            if ($optionId) {
                $dataset = Dataset::where('id', $optionId)->first();
                if (!$dataset) {
                    $this->response['message'] = "Dataset not found";
                    return response()->json($this->response, 404);
                }
                $element = Element::where(['custom_id' => $dataset->element_id, 'tenant' => $dataset->tenant])->first();
                if (!$element) {
                    $this->response['message'] = "Element not found";
                    return response()->json($this->response, 404);
                }
                $datasource = DataSource::where('builder_id', $element->builder_id)->first();
                if (!$datasource) {
                    $this->response['message'] = "Datasource not found";
                    return response()->json($this->response, 404);
                }
                $query = json_decode($request->input('dataset') ?: $dataset->data, true);
                $data = json_decode(Storage::disk('s3')->get($datasource->data), true);
                $newData = $data;
                if ($query && $data) {
                    if ($element->type == 'table') {
                        $filters = $query["filters"] ?? null;
                        $group = $query["group_by"] ?? null;
                        $newColumns = $query["new_columns"] ?? null;
                        $sort = $query["sort"] ?? null;
                        $newData = $this->filterData($newData, $filters);
                        $newData = $this->groupData($newData, $group);
                        $newData = $this->sortData($newData, $sort);
                        $newData = $this->hideColumn($newData, $newColumns);
                    }
                    if ($element->type == 'chart') {
                        if (isset($query["dataset_query"]) && count($query["dataset_query"]['values'])) {
                            $newData = $this->filterDatasets($newData, $query);
                        }
                        if (isset($query["x-axis_query"]['operator'])) {
                            $newData = $this->filterX($newData, $query);
                        }
                        $labels = [];
                        $datasets = [];
                        $datasetsData = [];
                        foreach ($newData as $item) {
                            if (isset($item[$query["x-axis"]]) && !in_array($item[$query["x-axis"]], $labels)) {
                                $labels[] = $item[$query["x-axis"]];
                            }
                            if (isset($item[$query["datasets"]]) && !in_array($item[$query["datasets"]], $datasets)) {
                                $datasets[] = $item[$query["datasets"]];
                            }
                        }
                        foreach ($datasets as $itemDataset) {
                            $arr = [];
                            foreach ($labels as $label) {
                                $valueFound = false;
                                foreach ($newData as $item) {
                                    if ($item[$query["datasets"]] == $itemDataset && $item[$query["x-axis"]] == $label) {
                                        if (isset($item[$query["labels"]])) {
                                            $arr[] = (float)$item[$query["labels"]];
                                            $valueFound = true;
                                            break;
                                        }
                                    }
                                }
                                if (!$valueFound) {
                                    $arr[] = 0;
                                }
                            }
                            $datasetsData[] = [
                                'label' => $itemDataset,
                                'data' => $arr
                            ];
                        }
                        $newData = [
                            'labels' => $labels,
                            'datasets' => $datasetsData
                        ];
                    }
                }
            } else {
                $element = $this->element->getElement($dashboardId, $id, $tenant);
                if (!$element) {
                    return response()->json(['error' => true, 'message' => 'Element not found.'], 404);
                }
            }
            $filters = $dataRequest["filters"] ?? null;
            $group = $dataRequest["group_by"] ?? null;
            $newColumns = $dataRequest["new_columns"] ?? null;
            $sort = $dataRequest["sort"] ?? null;
            switch ($element->type) {
                case "table":
                    $data = $newData ?? json_decode(Storage::disk('s3')->get($element->data));
                    if (!$data && !isset($data->table) && !isset($newData)) {
                        return response()->json(['error' => true, 'message' => 'Something went wrong'], 500);
                    }
                    $table = $this->filterData($newData ?? $data->table, $filters);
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
                    $data = $newData ?? json_decode(Storage::disk('s3')->get($element->data));
                    if (!$data) {
                        return response()->json(['error' => true, 'message' => 'Something went wrong'], 500);
                    }
                    $data = (object)$data;
                    $data = $this->filterChart($data, $filters);
                    $data = $this->groupChart($data, $group);
                    array_unshift($data->labels, "");
                    $writer = SimpleExcelWriter::streamDownload("$element->custom_id.$format");
                    if ($data) {
                        $writer->addHeader($data->labels);
                        foreach ($data->datasets as $record) {
                            $record = (object)$record;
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
                    $query = is_array($query) && count($query) ? array_map('strtolower', $query) : "";
                    if (isset($filter["operator"])) {
                        switch ($filter["operator"]) {
                            case "between":
                                $from = $filter["from"] ?? "";
                                $to = $filter["to"] ?? "";
                                $typeColumn = $filter["type_column"] ?? "";
                                if ($from || $to) {
                                    switch ($typeColumn) {
                                        case 'string':
                                            $from = Str::lower($from);
                                            $to = Str::lower($to);
                                            foreach ($data as $key => $item) {
                                                $item = (object)$item;
                                                if (isset($item->{$column})) {
                                                    $text = Str::lower($item->{$column});
                                                    if ($from > $text || $text > $to) {
                                                        unset($data[$key]);
                                                    }
                                                }
                                            }
                                            break;
                                        case 'date':
                                        case 'datetime':
                                            $from = Carbon::parse($from);
                                            $to = Carbon::parse($to);
                                            foreach ($data as $key => $item) {
                                                $item = (object)$item;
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
                                                $item = (object)$item;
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
                                }
                                break;
                            case "contains":
                                if ($query) {
                                    foreach ($data as $key => $item) {
                                        $item = (object)$item;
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
                                }
                                break;
                            case "start_with":
                                if ($query) {
                                    foreach ($data as $key => $item) {
                                        $item = (object)$item;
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
                                }
                                break;
                            case "exact":
                                if ($query) {
                                    foreach ($data as $key => $item) {
                                        $item = (object)$item;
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
                                }
                                break;
                            default:
                                break;
                        }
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
            if (!isset($data[0]) || !isset(((object)$data[0])->{$sortKey})) {
                return $data;
            }
            $compareFunction = function ($a, $b) use ($sortKey, $sortDirection) {
                $a = (object)$a;
                $b = (object)$b;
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
        return array_values($data);
    }

    public function filterChart($data, $filters)
    {
        if ($filters) {
            $data = (object)$data;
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
//                $trimmedArray = $filters["datasets"];
                foreach ($data->datasets as $key => $dataset) {
                    $dataset = (object)$dataset;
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
                $item = (object)$item;
                foreach ($item as $key => $value) {
                    $key1 = str_replace([' (Sum)', ' (Min)', ' (Max)', ' (Average)', ' (Count)'], '', $key);
                    if (!in_array($key1, $newColumns)) {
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
                $item = (object)$item;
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
                                    case 'average':
                                        $tmp[$settings_column['column'] . " (Average)"] = round(array_sum(array_column($item, $settings_column['column'])) / count($item), 2);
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
            $data = (object)$data;
            foreach ($data->datasets as $item) {
                $item = (object)$item;
                foreach ($data->labels as $key => $label) {
                    if (!isset($tmp[$key])) {
                        $tmp[$key] = [];
                    }
                    $tmp[$key][] = $item->data[$key];
                }
            }
            $firstDataset = (object)$data->datasets[0];
            foreach ($tmp as $key => $item) {
                switch ($group['operator']) {
                    case "sum":
                        $firstDataset->data[$key] = array_sum($item);
                        $firstDataset->label = "Sum";
                        break;
                    case "max":
                        $firstDataset->data[$key] = max($item);
                        $firstDataset->label = "Max";
                        break;
                    case "min":
                        $firstDataset->data[$key] = min($item);
                        $firstDataset->label = "Min";
                        break;
                    case "count":
                        $firstDataset->data[$key] = count($item);
                        $firstDataset->label = "Count";
                        break;
                    case "avg":
                        $firstDataset->data[$key] = array_sum($item) / (count($item) ?: 1);
                        $firstDataset->label = "Average";
                        break;
                }
            }
            $data->datasets[0] = $firstDataset;
            $data->datasets = array_slice($data->datasets, 0, 1);
        }
        return $data;
    }

    public function setApiDatasource(Request $request)
    {
        if (!$request->hasFile('file')) {
            return response()->json(['message' => 'File is required.'], 400);
        }
        $dashboardId = $request->input('builder_id');
        $builder = $this->builder->getBuilder($dashboardId, null);
        if (!$builder) {
            return response()->json(['message' => 'Dashboard  Not Found.'], 404);
        }
        if (auth()->user()->role == "api") {
            $companyCheck = $this->dashboardsApiUser->checkAccess($builder->id, auth()->id(), null);
        } else {
            $companyCheck = $this->company->checkUserInCompany($builder->company_id, auth()->id());
        }
        if (!$companyCheck) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
//        if ($clearCheck == "1") {
//            $dataSource = $this->dataSource->getSourceByBuilderId($builder->id);
//            if ($dataSource->data) {
//                Storage::disk('s3')->put($dataSource->data, '');
//            }
//            $dataSource->update(['data' => null]);
//        }
        $file = $request->file('file');
        $extension = $file->getClientOriginalExtension();
        switch ($extension) {
            case 'json':
                return $this->sourceJson($request);
            case 'csv':
                return $this->sourceCsv($request);
            case 'xlsx':
            case 'xls':
                return $this->sourceExcel($request);
            default:
                return response()->json(['error' => true, 'message' => 'Unsupported file type'], 400);
        }
    }

    public function sourceJson(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:102400',
        ]);
        $file = $request->file('file');
        $builderId = $request->input('builder_id');
        $clearCheck = $request->input('clear_data');
        if ($clearCheck == "1") {
            $dataSource = $this->dataSource->getSourceByBuilderId($builderId);
            if ($dataSource->data) {
                Storage::disk('s3')->put($dataSource->data, '');
            }
            $dataSource->update(['data' => null]);
        }
        $content = file_get_contents($file->getRealPath());
        $data = json_decode($content, true);
        if (is_null($data)) {
            return response()->json(['error' => true, "message" => "Invalid file structure."], 400);
        }
        $dataSource = $this->dataSource->setData($builderId, $data);
        if (!$dataSource) {
            return response()->json(['error' => true, "message" => "Datasource can be <100 MB"], 400);
        }
        $this->response = [
            "error" => false,
            "message" => "Ok"
        ];
        return response()->json($this->response);
    }

    public function sourceExcel(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:15360',
        ]);
        $file = $request->file('file');
        $builderId = $request->input('builder_id');
        $clearCheck = $request->input('clear_data', null);
        if ($clearCheck == "1") {
            $dataSource = $this->dataSource->getSourceByBuilderId($builderId);
            if ($dataSource->data) {
                Storage::disk('s3')->put($dataSource->data, '');
            }
            $dataSource->update(['data' => null]);
        }
        $spreadsheet = IOFactory::load($file->getRealPath());
        $sheet = $spreadsheet->getActiveSheet();
        $data = [];

        $rows = $sheet->toArray();
        if (count($rows) < 2) {
            return response()->json(['error' => true, "message" => "Invalid file structure."], 400);
        }
        $keys = array_shift($rows);
        foreach ($rows as $row) {
            $rowData = array_combine($keys, $row);
            $data[] = $rowData;
        }
        $dataSource = $this->dataSource->setData($builderId, $data);
        if (!$dataSource) {
            return response()->json(['error' => true, "message" => "Datasource can be <100 MB"], 400);
        }
        $this->response = [
            "error" => false,
            "message" => "Ok"
        ];
        return response()->json($this->response);
    }

    public function sourceCsv(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:102400',
        ]);
        $file = $request->file('file');
        $builderId = $request->input('builder_id');
        $clearCheck = $request->input('clear_data');
        if ($clearCheck == "1") {
            $dataSource = $this->dataSource->getSourceByBuilderId($builderId);
            if ($dataSource->data) {
                Storage::disk('s3')->put($dataSource->data, '');
            }
            $dataSource->update(['data' => null]);
        }
        if (($handle = fopen($file->getRealPath(), 'r')) !== false) {
            $delimiter = $this->detectDelimiter($handle);
            $keys = fgetcsv($handle, 1000, $delimiter);
            $data = [];
            while (($row = fgetcsv($handle, 1000, $delimiter)) !== false) {
                $rowData = array_combine($keys, $row);
                $data[] = $rowData;
            }
            fclose($handle);
            if (empty($data)) {
                return response()->json(['error' => true, "message" => "Invalid file structure. The id key is missing."], 400);
            }
            $dataSource = $this->dataSource->setData($builderId, $data);
            if (!$dataSource) {
                return response()->json(['error' => true, "message" => "Datasource can be <100 MB"], 400);
            }
            $this->response = [
                "error" => false,
                "message" => "Ok"
            ];
            return response()->json($this->response);
        }
        return response()->json(['error' => true, "message" => "Unable to open the file."], 400);
    }

    private function detectDelimiter($handle)
    {
        $delimiters = [',', ';', "\t"];
        $firstLine = fgets($handle);
        rewind($handle);
        foreach ($delimiters as $delimiter) {
            if (substr_count($firstLine, $delimiter) > 0) {
                return $delimiter;
            }
        }
        return ',';
    }

    public function getXAxis($dataset, $element)
    {
        $datasource = DataSource::where('builder_id', $element->builder_id)->first();
        if (!$datasource || !$datasource->data) {
            return null;
        }
        $query = json_decode($dataset->data, true);
        $data = json_decode(Storage::disk('s3')->get($datasource->data), true);
        $newData = $data;
        if ($query && $data) {
            if (isset($query["dataset_query"])) {
                $check = false;
                if (isset($query["dataset_query"]['input']) && ($query["dataset_query"]['input'] == "text" || $query["dataset_query"]['input'] == 'number')) {
                    $check = true;
                }
                if (count($query["dataset_query"]['values'])) {
                    $newData = $this->filterDatasets($newData, $query);
                }
            }
            if (isset($query["x-axis_query"])) {
                $check = false;
                if (isset($query["x-axis_query"]['input']) && ($query["x-axis_query"]['input'] == "text" || $query["x-axis_query"]['input'] == 'number')) {
                    $check = true;
                }
                if (isset($query["x-axis_query"]['operator'])) {
                    $newData = $this->filterX($newData, $query);
                }
            }
            $labels = [];
            $datasets = [];
            $datasetsData = [];
            foreach ($newData as $item) {
                if (isset($item[$query["x-axis"]]) && !in_array($item[$query["x-axis"]], $labels)) {
                    $labels[] = $item[$query["x-axis"]];
                }
            }
            return $labels;
        }
        return null;
    }

    public function getApiElement(Request $request)
    {
        $datasetId = $request->input('dataset_id');
        if ($datasetId) {
            $dataset = Dataset::where('id', $datasetId)->first();
            if (!$dataset) {
                $this->response['message'] = "Dataset not found";
                return response()->json($this->response, 404);
            }
            $element = Element::where(['custom_id' => $dataset->element_id, 'tenant' => $dataset->tenant])->first();
            if (!$element) {
                $this->response['message'] = "Element not found";
                return response()->json($this->response, 404);
            }
            $datasource = DataSource::where('builder_id', $element->builder_id)->first();
            if (!$datasource) {
                $this->response['message'] = "Datasource not found";
                return response()->json($this->response, 404);
            }
            if (!$datasource->data) {
                $this->response['message'] = "Datasource data not loaded";
                return response()->json($this->response, 400);
            }
            $query = json_decode($request->input('dataset') ?: $dataset->data, true);
            $data = json_decode(Storage::disk('s3')->get($datasource->data), true);
            $newData = $data;
            if ($query && $data) {
                if ($element->type == 'table') {
                    $filters = $query["filters"] ?? null;
                    $group = $query["group_by"] ?? null;
                    $newColumns = $query["new_columns"] ?? null;
                    $sort = $query["sort"] ?? null;
                    if ($filters && is_array($filters) && count($filters) > 0) {
                        $check = false;
                        foreach ($filters as $filter) {
                            if (isset($filter['input']) && ($filter['input'] == "text" || $filter['input'] == 'number')) {
                                $check = true;
                                break;
                            }
                        }
                    }
                    $newData = $this->filterData($newData, $filters);
                    $newData = $this->groupData($newData, $group);
                    $newData = $this->sortData($newData, $sort);
                    $newData = $this->hideColumn($newData, $newColumns);
                }
                if ($element->type == 'chart') {
                    $sort = $query["order_by"] ?? null;
                    if (isset($query["dataset_query"])) {
                        $check = false;
                        if (isset($query["dataset_query"]['input']) && ($query["dataset_query"]['input'] == "text" || $query["dataset_query"]['input'] == 'number')) {
                            $check = true;
                        }
                        if (count($query["dataset_query"]['values'])) {
                            $newData = $this->filterDatasets($newData, $query);
                        }
                    }
                    if (isset($query["x-axis_query"])) {
                        $check = false;
                        if (isset($query["x-axis_query"]['input']) && ($query["x-axis_query"]['input'] == "text" || $query["x-axis_query"]['input'] == 'number')) {
                            $check = true;
                        }
                        if (isset($query["x-axis_query"]['operator'])) {
                            $newData = $this->filterX($newData, $query);
                        }
                    }
                    $labels = [];
                    $datasets = [];
                    $datasetsData = [];
                    if ($sort && isset($sort['field']) && isset($sort['direction']) && $sort['direction'] && $sort['direction'] !== "null") {
                        $column = $sort['field'];
                        $direction = $sort['direction'];
                        usort($newData, function ($a, $b) use ($column, $direction) {
                            $valueA = $a[$column];
                            $valueB = $b[$column];
                            if ($valueA == $valueB) {
                                return 0;
                            }
                            if ($direction === 'asc') {
                                return ($valueA < $valueB) ? -1 : 1;
                            } else {
                                return ($valueA > $valueB) ? -1 : 1;
                            }
                        });
                    }
                    foreach ($newData as $item) {
                        if (isset($item[$query["x-axis"]]) && !in_array($item[$query["x-axis"]], $labels)) {
                            $labels[] = $item[$query["x-axis"]];
                        }
                        if (isset($item[$query["datasets"]]) && !in_array($item[$query["datasets"]], $datasets)) {
                            $datasets[] = $item[$query["datasets"]];
                        }
                    }
                    foreach ($datasets as $itemDataset) {
                        $arr = [];
                        foreach ($labels as $label) {
                            $valueFound = false;
                            $values = [];
                            foreach ($newData as $item) {
                                if ($item[$query["datasets"]] == $itemDataset && $item[$query["x-axis"]] == $label) {
                                    if (isset($item[$query["labels"]])) {
                                        $values[] = (float)$item[$query["labels"]];
                                        $valueFound = true;
                                    }
                                }
                            }
                            if (!$valueFound) {
                                $arr[] = 0;
                            } else {
                                $arr[] = match ($query['label_operator']) {
                                    "Sum" => array_sum($values),
                                    "Max" => max($values),
                                    "Min" => min($values),
                                    "Count" => count($values),
                                    "Average" => array_sum($values) / (count($values) ?: 1),
                                    default => $values[0],
                                };
                            }
                        }
                        $datasetsData[] = [
                            'label' => $itemDataset,
                            'data' => $arr
                        ];
                    }
                    $newData = [
                        'labels' => $labels,
                        'datasets' => $datasetsData
                    ];
                }
                $this->response = [
                    'error' => false,
                    'message' => 'Ok',
                    'data' => $newData
                ];
//                if (isset($check) && $check) {
                $this->response['dataset'] = $query;
//                }
            }
        }
        return response()->json($this->response);
    }

    public function filterDatasets($newData, $query)
    {
        if (count($query["dataset_query"]['values'])) {
            if ($query["dataset_query"]['operator'] == "where_in") {
                foreach ($newData as $key => $item) {
                    if (isset($item[$query['datasets']]) && !in_array($item[$query['datasets']], $query["dataset_query"]['values'])) {
                        unset($newData[$key]);
                    }
                }
            }
            if ($query["dataset_query"]['operator'] == "where_not_in") {
                foreach ($newData as $key => $item) {
                    if (isset($item[$query['datasets']]) && in_array($item[$query['datasets']], $query["dataset_query"]['values'])) {
                        unset($newData[$key]);
                    }
                }
            }
        }
        return $newData;
    }

    public function filterX($newData, $query)
    {
        $operator = $query["x-axis_query"]['operator'] ?? null;
        $values = $query["x-axis_query"]['values'] ?? [];
        $xAxisKey = $query['x-axis'] ?? null;
        if ($operator === "where_in" && count($values)) {
            foreach ($newData as $key => $item) {
                if (!isset($item[$xAxisKey]) || !in_array($item[$xAxisKey], $values)) {
                    unset($newData[$key]);
                }
            }
        }
        if ($operator === "where_not_in" && count($values)) {
            foreach ($newData as $key => $item) {
                if (isset($item[$xAxisKey]) && in_array($item[$xAxisKey], $values)) {
                    unset($newData[$key]);
                }
            }
        }
        if ($operator === "where" && isset($query["x-axis_query"]['select_box']['name'])) {
            $now = Carbon::now();
            $from = $query["x-axis_query"]['select_box']['from'] ?? null;
            $to = $query["x-axis_query"]['select_box']['to'] ?? null;
            $unit = $query["x-axis_query"]['select_box']['name'];

            switch ($unit) {
                case "hours":
                    if (!is_null($from) && !is_null($to)) {
                        if ($from === $to) {
                            $hour = $now->copy()->addHours($from);
                            $fromTime = $hour->copy()->startOfHour();
                            $toTime = $hour->copy()->endOfHour();
                        } else {
                            $fromTime = $now->copy()->addHours($from);
                            $toTime = $now->copy()->addHours($to);
                        }
                    } else {
                        return $newData;
                    }
                    break;
                case "days":
                    if (!is_null($from) && !is_null($to)) {
                        if ($from === $to) {
                            $day = $now->copy()->addDays($from);
                            $fromTime = $day->copy()->startOfDay();
                            $toTime = $day->copy()->endOfDay();
                        } else {
                            $fromTime = $now->copy()->addDays($from)->startOfDay();
                            $toTime = $now->copy()->addDays($to)->endOfDay();
                        }
                    } else {
                        return $newData;
                    }
                    break;
                case "months":
                    if (!is_null($from) && !is_null($to)) {
                        if ($from === $to) {
                            $month = $now->copy()->addMonths($from);
                            $fromTime = $month->copy()->startOfMonth();
                            $toTime = $month->copy()->endOfMonth();
                        } else {
                            $fromMonth = $now->copy()->addMonths($from)->startOfMonth();
                            $toMonth = $now->copy()->addMonths($to)->endOfMonth();
                            $fromTime = min($fromMonth, $toMonth);
                            $toTime = max($fromMonth, $toMonth);
                        }
                    } else {
                        return $newData;
                    }
                    break;
                case "year":
                    if (!is_null($from) && !is_null($to)) {
                        if ($from === $to) {
                            $year = $now->copy()->addYears($from)->year;
                            $fromTime = Carbon::createFromDate($year, 1, 1)->startOfDay();
                            $toTime = Carbon::createFromDate($year, 12, 31)->endOfDay();
                        } else {
                            $fromYear = $now->copy()->addYears($from)->startOfYear();
                            $toYear = $now->copy()->addYears($to)->endOfYear();
                            $fromTime = min($fromYear, $toYear);
                            $toTime = max($fromYear, $toYear);
                        }
                    } else {
                        return $newData;
                    }
                    break;
                case "last hour":
                    $fromTime = $now->copy()->subHour();
                    $toTime = $now;
                    break;
                case "last day":
                    $fromTime = $now->copy()->subDay();
                    $toTime = $now;
                    break;
                case "last week":
                    $fromTime = $now->copy()->subWeek()->startOfWeek();
                    $toTime = $now->copy()->subWeek()->endOfWeek();
                    break;
                case "last month":
                    $fromTime = $now->copy()->startOfMonth()->subMonth()->startOfMonth();
                    $toTime = $now->copy()->startOfMonth()->subMonth()->endOfMonth();
//                    Log::info('time', ['now' => $now, 'from' => $fromTime, 'to' => $toTime]);
                    break;
                case "last year":
                    $fromTime = $now->copy()->subYear()->startOfYear();
                    $toTime = $now->copy()->subYear()->endOfYear();
                    break;
                case "today":
                    $fromTime = $now->copy()->startOfDay();
                    $toTime = $now->copy()->endOfDay();
                    break;
                case "current week":
                    $fromTime = $now->copy()->startOfWeek();
                    $toTime = $now->copy()->endOfWeek();
                    break;
                case "current month":
                    $fromTime = $now->copy()->startOfMonth();
                    $toTime = $now->copy()->endOfMonth();
                    break;
                case "current year":
                    $fromTime = $now->copy()->startOfYear();
                    $toTime = $now->copy()->endOfYear();
                    break;
                default:
                    return $newData;
            }
            $start = min($fromTime, $toTime);
            $end = max($fromTime, $toTime);
            foreach ($newData as $key => $item) {
                if (isset($item[$xAxisKey])) {
                    try {
                        $currentValue = Carbon::parse($item[$xAxisKey]);
                        if ($currentValue->lt($start) || $currentValue->gt($end)) {
                            unset($newData[$key]);
                        }
                    } catch (\Exception $e) {
                        unset($newData[$key]);
                        continue;
                    }
                }
            }
        }
        return $newData;
    }


    public function setTenant(Request $request)
    {
        $dashboardId = $request->input("builder_id");
        $tenant = $request->input("name");
        try {
            $request->validate([
                'name' => 'required',
                'builder_id' => 'required',
            ]);
        } catch (ValidationException $e) {
            $this->response['message'] = $e->getMessage();
            return response()->json($this->response, 422);
        }
        if ($dashboardId && $tenant) {
            $builder = $this->builder->getBuilder($dashboardId, $tenant);
            if (!$builder) {
                return response()->json(['message' => 'This tenant name already exist in dashboard.'], 400);
            }
            $builder = $this->builder->getBuilder($dashboardId, null);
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
            $elements = $this->element->getElements($dashboardId);
            if (!count($elements)) {
                return response()->json(['message' => 'Dashboard has not elements.'], 400);
            }
            $existTenant = $this->element->where(['tenant' => $tenant, "builder_id" => $dashboardId])->get();
            if (count($existTenant)) {
                return response()->json(['message' => 'This tenant name already exist'], 400);
            }
            $element = $this->element->setElement($dashboardId, $elements[0]->custom_id, $elements[0]->type, null, $tenant);
            $this->response = [
                'error' => false,
                'message' => 'Tenant has been created',
                "data" => $element
            ];
            return response()->json($this->response);
        }
    }

    public function setApiTenant(Request $request)
    {
        return $this->setTenant($request);
    }

    public function uniqueColumnValues(Request $request)
    {
        $column = $request->input('column');
        $id = $request->input('builder_id');
        if ($column && $id) {
            $values = [];
            $dataSource = $this->dataSource->getSourceByBuilderId($id);
            if ($dataSource->data) {
                $content = Storage::disk('s3')->get($dataSource->data);
                $contentData = json_decode($content, true);
                foreach ($contentData as $key => $item) {
                    if (isset($item[$column]) && !empty($item[$column]) && !in_array($item[$column], $values)) {
                        $values[] = $item[$column];
                    }
                }
                $this->response = [
                    'error' => false,
                    'message' => 'Success!',
                    "data" => $values
                ];
            } else {
                $this->response['message'] = "Datasource data not loaded";
            }
        } else {
            $this->response['message'] = "Required field is missing";
        }
        return response()->json($this->response);
    }
}
