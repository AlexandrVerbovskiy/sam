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
            'css/table.css',
            'css/chart.css',
            'css/builder.css',
            'css/app.css',
            'css/builder.css',
            'css/text-button-editor.css',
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

    public function readJs()
    {
        $jsFiles = [
//            'js/libs/all.min.js',
//            'js/libs/bootstrap.min.js',
//            'js/libs/chartJS.js',
//            'js/libs/code.jquery.com_jquery-3.6.0.min.js',
//            'js/libs/code.jquery.com_ui_1.12.1_jquery-ui.js',

            'js/parse.js',
          //  '/js/builder.js',
//            'js/libs/html2canvas.min.js',
//            'js/libs/xlsx.full.min.js',
//            'js/chart-elem.js',
//            'js/chart-function.js',
//            '/js/image-function.js',
//            '/js/table-function.js',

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
