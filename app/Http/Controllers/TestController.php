<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Response;

class TestController extends Controller
{
    public function open()
    {
        $builder = new BuilderController();
        $request = new Request();
        $request->merge(['id' => 454]);
        $res = $builder->getApiBuilder($request);
        $html = json_decode($res->getContent(), true);
        $filePath = public_path('example.html');

        File::put($filePath, $html['data']);

        return redirect('/example.html');
    }

    public function index()
    {
        $products = User::all(); // Fetching all records from the 'products' table for example
        $mainObj = [
            "dataCharts" => [],
            "dataTables" => [],
            "textEditor" => [],
            "cards" => [],
        ]; // Main object where we will store the data
        // Code for creating charts
        // Start of Block A1
        $idChart = "myChart1696929841258"; // ID of the chart where we want to store data
        $typeChart = "line"; // Type of chart (line, bar, etc.)
        $labelsChart = $products->pluck('created_at')->toArray(); // Labels for the X axis (for example, we'll use the dates from our database records)
        $labelsChartFormatted = implode(',', $labelsChart); // Convert labels to the required format
        $dataSetsChart = []; // Array with data about each element of the chart
        // Start of Block A2
        $label = "Line 1"; // Name of our chart element, such as a line or bar, etc.
        $data = $products->pluck('id')->toArray(); // Labels for the Y axis and data for the current line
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
                "label" => str($label), // Name of the label for which you want to apply properties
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
                "y" => "19", // Y-axis for which you want to apply properties
                "x" => "2023-05-04 13:54:17",// X-axis for which you want to apply properties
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
            "chartTitle" => $chartTitle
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
                "Name" => $product->name,
                "Mail" => $product->email,
                "Status" => $product->status,
                "Role" => $product->role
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
        $textEditorsId = ["text-1696929829042", "text-1696929883065"]; // Search text editors id in file data.json and record in instance
        $textEditor = []; // Array of text editors
        foreach ($textEditorsId as $textEditorId) {
            $obj = [
                "id" => $textEditorId, // ID of text editor
                "text" => '<b style="color: red">TEXT for ' .  $textEditorId . ' </b>', // New text for current text editor (if needed style for text, write it too)
            ];
            $textEditor[] = $obj; // Push $obj in main array of text editors
        } // Iterate over all text editors id and change text
        $mainObj["textEditor"] = $textEditor; // Adding text editors to our structure
        // End of Block C1
        // Code for creating card elements
        // Start of Block D1
        $parentBlockId = "cardBlock-1696929750828-1"; // Search parent block id for needed cards in file data.json and record in instance (there can be several parent blocks)
        $cards = [];
        foreach ($products as $product) {
            $obj = [
                "parentID" => $parentBlockId, // Parent block id
                "header" => $product->name, // Header of card
                "text" => $product->email, // Text of card
                "link" => "https://example.com/" . $product->id // Link on card
            ];
            $cards[] = $obj; // Push $obj in main array of cards
        }
        // End of Block D1
        // If you have a few parent blocks, repeat Block D1 and place created cards in $cards array
        $mainObj["cards"] = $cards; // Adding cards to our structure
        return $mainObj;  // Returning the structure for rendering the dashboard
    }

}
