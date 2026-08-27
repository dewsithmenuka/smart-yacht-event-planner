<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::with('role')
            ->when($request->filled('q'), fn ($q) => $q->where('name', 'like', '%' . $request->string('q') . '%')
                                                          ->orWhere('email', 'like', '%' . $request->string('q') . '%'))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'roles' => Role::all(),
            'filters' => $request->only('q'),
        ]);
    }

    /**
     * PATCH /admin/users/{user} — the "Manage Managers / Manage Roles" admin capability.
     */
    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'role_id' => ['required', 'exists:roles,id'],
            'is_active' => ['required', 'boolean'],
        ]);

        $user->update($data);
        ActivityLog::record('admin.user.updated', $user);

        return back()->with('success', "{$user->name} updated.");
    }
}
