<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateProfileRequest;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

/**
 * User Profile Module.
 *
 * Lets any authenticated user (customer, fleet manager, or admin) manage
 * their own account: basic details, password, avatar, and — as a final,
 * destructive step — the account itself.
 */
class ProfileController extends Controller
{
    /**
     * GET /profile — the profile screen (details, password, avatar, danger zone).
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof \Illuminate\Contracts\Auth\MustVerifyEmail,
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * PATCH /profile — update name / email / phone.
     */
    public function update(UpdateProfileRequest $request)
    {
        $user = $request->user();
        $user->fill($request->validated());

        // Re-verification is required if the email address actually changed.
        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        ActivityLog::record('profile.updated', $user);

        return back()->with('success', 'Profile updated.');
    }

    /**
     * PUT /profile/password — change password.
     */
    public function updatePassword(Request $request)
    {
        $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $request->user()->update([
            'password' => Hash::make($request->string('password')),
        ]);

        ActivityLog::record('profile.password_changed', $request->user());

        return back()->with('success', 'Password updated.');
    }

    /**
     * POST /profile/photo — upload / replace the avatar.
     */
    public function updatePhoto(Request $request)
    {
        $request->validate([
            'avatar' => ['required', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ]);

        $user = $request->user();

        // Remove the previous avatar, if any, before storing the new one.
        if ($user->avatar_path) {
            Storage::disk('public')->delete($user->avatar_path);
        }

        $path = $request->file('avatar')->store('avatars', 'public');

        $user->update(['avatar_path' => $path]);

        ActivityLog::record('profile.photo_updated', $user);

        return back()->with('success', 'Profile photo updated.');
    }

    /**
     * DELETE /profile/photo — remove the avatar and fall back to initials.
     */
    public function destroyPhoto(Request $request)
    {
        $user = $request->user();

        if ($user->avatar_path) {
            Storage::disk('public')->delete($user->avatar_path);
            $user->update(['avatar_path' => null]);
        }

        ActivityLog::record('profile.photo_removed', $user);

        return back()->with('success', 'Profile photo removed.');
    }

    /**
     * DELETE /profile — permanently delete the account.
     * Requires the current password as confirmation (mirrors Breeze's
     * default Fortify/Jetstream behaviour) so a hijacked session can't
     * be used to wipe an account silently.
     */
    public function destroy(Request $request)
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        if ($user->avatar_path) {
            Storage::disk('public')->delete($user->avatar_path);
        }

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home')->with('success', 'Your account has been deleted.');
    }
}
