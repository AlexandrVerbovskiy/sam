<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CssController extends Controller
{
//    public function readCss()
//    {
//        $cssFilePath = public_path('css/chart.css'); // Путь к файлу CSS
//
//        $cssContent = file_get_contents($cssFilePath);
//
//        return response($cssContent)->header('Content-Type', 'text/css');
//    }

    public function readCss()
    {
        $cssFiles = [
            'css/libs/all.min.css',
            'css/libs/libs_font-awesome_5.15.3_css_all.min.css',
            'css/all.min.css',
            'css/html.css',
            'css/table.css',
            'css/chart.css',
            'css/builder.css',
            'css/app.css',
            'css/builder.css',
            'css/text-button-editor.css',
            'css/parse.css',
        ];
        $cssContent = '';

        foreach ($cssFiles as $cssFile) {
            $cssPath = public_path($cssFile);

            if (file_exists($cssPath)) {
                $cssContent .= file_get_contents($cssPath);
            }
        }

        return response($cssContent)->header('Content-Type', 'text/css');
    }

//    public function readCssApi()
//    {
//        $cssFiles = [
//            'css/libs/all.min.css',
//            'css/libs/libs_font-awesome_5.15.3_css_all.min.css',
//            'css/all.min.css',
//            'css/html.css',
//            'css/table.css',
//            'css/chart.css',
//            'css/builder.css',
//            'css/app.css',
//            'css/builder.css',
//            'css/text-button-editor.css',
//        ];
//        $cssContent = '';
//
//        foreach ($cssFiles as $cssFile) {
//            $cssPath = public_path($cssFile);
//
//            if (file_exists($cssPath)) {
//                $cssContent .= file_get_contents($cssPath);
//            }
//        }
//
//        return $cssContent;
//    }

    public function readCssApi()
    {
        $cssFiles = [
            'css/libs/all.min.css',
            'css/libs/libs_font-awesome_5.15.3_css_all.min.css',
            'css/all.min.css',
            'css/html.css',
            'css/table.css',
            'css/chart.css',
            'css/builder.css',
            'css/app.css',
            'css/builder.css',
            'css/parse.css',
            'css/text-button-editor.css',
        ];
        foreach ($cssFiles as $key => $cssFile) {
            $cssPath = env("APP_URL") . '/' . $cssFile;
            $cssFiles[$key] = $cssPath;
        }

        return $cssFiles;
    }

    public function readJs()
    {
        $jsFiles = [
            'js/parse.js',
        ];

        $jsContent = '';

        foreach ($jsFiles as $jsFile) {
            $jsPath = public_path($jsFile);

            if (file_exists($jsPath)) {
                $jsContent .= file_get_contents($jsPath);
            }
        }

        return response($jsContent)->header('Content-Type', 'application/javascript');
    }

    public function readConfig()
    {
        $jsFiles = [
            'js/config.js',
        ];

        $jsContent = '';

        foreach ($jsFiles as $jsFile) {
            $jsPath = public_path($jsFile);

            if (file_exists($jsPath)) {
                $jsContent .= file_get_contents($jsPath);
            }
        }

        return response($jsContent)->header('Content-Type', 'application/javascript');
    }

    public function readHtmlJs()
    {
        $jsFiles = [
//            'js/FileSaver.min.js',
//            'js/exceljs.min.js',
            'js/html-js.js',
        ];

        $jsContent = '';

        foreach ($jsFiles as $jsFile) {
            $jsPath = public_path($jsFile);

            if (file_exists($jsPath)) {
                $jsContent .= file_get_contents($jsPath);
            }
        }

        return response($jsContent)->header('Content-Type', 'application/javascript');
    }

    public function excelJsStyle()
    {
        $jsFiles = [
            'js/FileSaver.min.js',
        ];

        $jsContent = '';

        foreach ($jsFiles as $jsFile) {
            $jsPath = public_path($jsFile);

            if (file_exists($jsPath)) {
                $jsContent .= file_get_contents($jsPath);
            }
        }

        return response($jsContent)->header('Content-Type', 'application/javascript');
    }

    public function excelJs()
    {
        $jsFiles = [
            'js/exceljs.min.js',
        ];

        $jsContent = '';

        foreach ($jsFiles as $jsFile) {
            $jsPath = public_path($jsFile);

            if (file_exists($jsPath)) {
                $jsContent .= file_get_contents($jsPath);
            }
        }

        return response($jsContent)->header('Content-Type', 'application/javascript');
    }

    public function readmeFile()
    {
        $readmiFile = [
            'js/README.md',
        ];
        $file = '';

        foreach ($readmiFile as $file) {
            $path = public_path($file);

            if (file_exists($path)) {
                $file .= file_get_contents($path);
            }
        }

        return response($file)->header('Content-Type', 'text/css');
    }
}
