<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array<int, string>
     */
    protected $except = [
        '/builder',
        '/update-builder',
        '/dataSource/create-column',
        '/dataSource/update-column',
        '/dataSource/delete-column',
        '/dataset/create',
        '/dataset/update',
        '/dataset/delete',
        '/dataSource/clear',
        '/dataSource/export/json',
        '/dataSource/export/excel',
        '/dataSource/export/csv'
    ];
}
