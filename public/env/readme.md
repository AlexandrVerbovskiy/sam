js/README.md# Dashboard

    Instructions for creating an API and using it in a dashboard template

### 1. Creating Model

      To create a model, use the artisan command:

```bash
    php artisan make:model NameModel
```

    This will create a new model file in the 'app/' directory.
    
    Use a singular name with the first letter in upper case for your table to avoid a mismatch between the model name and
    the table. Specify the table name in the model:

```php
    protected $table = “products”; // For our instance
```

    Also add method for getting records from table:

```php
use Illuminate\Support\Facades\DB;

public function getProducts()
{
$products = Product::select('name', 'price', 'date', 'member')->get();
// OR
$products = DB::select('SELECT name, price, date, member FROM products');
}
```

### 2. Creating a Controller

    To create a controller, use the following artisan command:

```bash
    php artisan make:controller NameController
```

### 3. Creating a Method in the Controller

    Open your controller (for instance, ProductController.php) and add a method:

```php
use App\Models\Product

public function index()
    {
        $products = Product::getProducts(); // Fetching all records from the 'products' table for example
        $mainObj = [
            "dataCharts" => [],
            "dataTables" => [],
            "textEditor" => [],
            "cards" => [],
        ]; // Main object where we will store the data
        // Code for creating charts
        // Start of Block A1
        $idChart = "myChart1693984562897"; // ID of the chart where we want to store data
        $typeChart = "line"; // Type of chart (line, bar, etc.)
        $labelsChart = $products->pluck('date')->toArray(); // Labels for the X axis (for example, we'll use the dates from our database records)
        $labelsChartFormatted = implode(',', $labelsChart); // Convert labels to the required format
        $dataSetsChart = []; // Array with data about each element of the chart
        // Start of Block A2
        $label = "Line 1"; // Name of our chart element, such as a line or bar, etc.
        $data = $products->pluck('price')->toArray(); // Labels for the Y axis and data for the current line
        $backgroundColor = "#adce01"; // Optional field for inner color
        $borderColor = "#717fb8"; // Optional field for border color
        $objLine = [
            "label" => $label,
            "data" => $data,
            "backgroundColor" => $backgroundColor,
            "borderColor" => $borderColor,
        ]; // Entire data for our line
        $dataSetsChart[] = $objLine; // Adding an element to the array of chart elements
        // End of Block A2
        // To add more elements to the chart, repeat Block A2 with the necessary data
        // Start of Block A3
        $extraX = []; //Properties of click for points on X axis
        foreach ($labelsChart as $label) {
            $obj = [
                "label" => $label, // Name of the label for which you want to apply properties
                "title" => "Label date: " . $label, // Field title
                "text" => "Label date: " . $label, // Field text
                "link " => "https://example.com/" . $label // Active link
            ];
            $extraX[] = $obj; // Push $obj in main array
        } // Setting up data for each label
        $extraY = []; //Properties of click for intersection of X and Y axis
        foreach ($dataSetsChart as $dataSetChart) {
            $obj = [
                "datasetName" => $dataSetChart["label"], // Name of the element in chart for which you want to apply properties
                "y" => "400", // Y-axis for which you want to apply properties
                "x" => "2018",// X-axis for which you want to apply properties
                "title" => "fsdf", // Field title
                "text" => "sdfsdf", // Field text
                "link" => "https://example.com?x=2018&y=400" // Active link
            ];
            $extraY[] = $obj; // Push $obj in main array
        } // Setting up data for each element of chart
        // End of Block A3
        // Start of Block A4
        $chartTitle = [
            "display" => true, // If you want to make visible title
            "text" => "Chart-1" // Text of title
        ];// Chart title in the top
        // End of Block A4
        // Assembling data about the chart in its entirety
        $objChart = [
            "id" => $idChart,
            "type" => $typeChart,
            "labels" => $labelsChartFormatted,
            "datasets" => $dataSetsChart,
            "extraX" => $extraX,
            "extraY" => $extraY,
            "chartTitle" => $chartTitle,
        ];
        $mainObj["dataCharts"][] = $objChart;
        // End of Block A1
        // To add more charts, repeat Block A1 with the necessary data
        // Code for creating tables
        // Start of Block B1
        $idTable = "table1"; // ID of the table where we want to store data
        $dataTable = []; // Data rows for the current table
        // Loop through our records to form rows
        foreach ($products as $product) {
            $tr = [
                "Title" => $product->name,
                "Price" => $product->price,
                "Date" => $product->date,
                "Member" => $product->member
            ]; // Row of our table where keys are the name of the main columns and values are data from the record corresponding to the main column
            $dataTable[] = $tr; // Adding the row to the array of table data
        }
        // Assembling data about the table in its entirety
        $objTable = [
            $idTable => $dataTable
        ];
        $mainObj["dataTables"][] = $objTable;
        // End of Block B1
        // To add more tables, repeat Block B1 with the necessary data
        // Code for creating text editors
        // Start of Block C1
        $textEditorsId = ["text-1696342660891", "text-1696514934027"]; // Search text editors id in file data.json and record in instance
        $textEditor = []; // Array of text editors
        foreach ($textEditorsId as $textEditorId) {
            $obj = [
                "id" => $textEditorId, // ID of text editor
                "text" => `<b style="color: red">TEXT for $textEditorId</b>`, // New text for current text editor (if needed style for text, write it too)
            ];
            $textEditor[] = $obj; // Push $obj in main array of text editors
        } // Iterate over all text editors id and change text
        $mainObj["textEditor"] = $textEditor; // Adding text editors to our structure
        // End of Block C1
        // Code for creating card elements
        // Start of Block D1
        $parentBlockId = "cardBlock-1696515179287-1"; // Search parent block id for needed cards in file data.json and record in instance (there can be several parent blocks)
        $cards = [];
        foreach ($products as $product) {
            $obj = [
                "parentID" => $parentBlockId, // Parent block id
                "header" => $product->name, // Header of card
                "text" => $product->description, // Text of card
                "link" => "https://example.com/" . $product->id // Link on card
            ];
            $cards[] = $obj; // Push $obj in main array of cards
        }
        // End of Block D1
        // If you have a few parent blocks, repeat Block D1 and place created cards in $cards array
        $mainObj["cards"] = $cards; // Adding cards to our structure

        return $mainObj;  // Returning the structure for rendering the dashboard
    }
```

### 4. Setting Up a Route

    To set up a route for the method you created in the controller, open the routes/web.php file and add the following code:

```php
    use App\Http\Controllers\ProductController;
    
    Route::get('/get-data', [ProductController::class, 'index']);
```

### 5. Placing files on the server

    Find the index.html file and place it in resource/views/ or integrate it into your views

    Then find env folder and place it in public/

### 6. Configuring the Configuration File

    Open the config.js file.

    Here is its initial state:

```js
    const dataByApi = false;
const urlApi = "";
```

    If you want the data on the dashboard to come from our API, change the instance dataByApi to true and specify the
    absolute path of our API (the one mentioned in step 4) in instance urlApi. In our case, it's '/get-data'.
    
    After the changes, our file should look like:

```js
    const dataByApi = true;
const urlApi = "/get-data";
```

    If you want to switch back to the mode where data is fetched from the data.js file, change dataByApi back to false.
