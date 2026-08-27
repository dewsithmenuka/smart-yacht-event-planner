<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Inertia\Inertia;

class AuditLogController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/AuditLog/Index', [
            'logs' => ActivityLog::with('user')->latest()->paginate(25),
        ]);
    }
}
