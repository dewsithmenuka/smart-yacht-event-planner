<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * GET /register
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * POST /register
     * New sign-ups always land in the "customer" role — staff accounts
     * (fleet_manager / admin) are promoted later by an administrator
     * via Admin\UserController, never self-selected at sign-up.
     */
    public function store(Request $request): RedirectResponse
    {
        // Validate first_name / last_name directly — these are the actual
        // fields rendered on the sign-up form, so any validation error maps
        // to a field the user can see, instead of a client-side-only "name"
        // composite that doesn't exist in the UI.
        $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:'.User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $customerRole = Role::where('slug', 'customer')->first();

        $user = User::create([
            'name' => trim($request->first_name.' '.$request->last_name),
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role_id' => $customerRole?->id,
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}