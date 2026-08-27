<?php

use App\Http\Controllers\Admin\AmenityController as AdminAmenityController;
use App\Http\Controllers\Admin\AuditLogController;
use App\Http\Controllers\Admin\EventController as AdminEventController;
use App\Http\Controllers\Admin\MarinaController as AdminMarinaController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Admin\YachtController as AdminYachtController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\MarinaController;
use App\Http\Controllers\MemoryController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\SupportTicketController;
use App\Http\Controllers\WeatherController;
use App\Http\Controllers\YachtController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ── Public ──────────────────────────────────────────────────────────────
Route::get('/', fn () => Inertia::render('Welcome'))->name('home');

Route::get('/yachts', [YachtController::class, 'index'])->name('yachts.index');
Route::get('/yachts/{yacht:slug}', [YachtController::class, 'show'])->name('yachts.show');

// Marina Search — public browse/search screen (Search Module).
Route::get('/marinas', [MarinaController::class, 'index'])->name('marinas.index');
Route::get('/marinas/{marina}', [MarinaController::class, 'show'])->name('marinas.show');
Route::get('/marinas/{marina}/weather', [WeatherController::class, 'show'])->name('marinas.weather');

Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/events/{event}', [EventController::class, 'show'])->name('events.show');

// Payment gateway webhook — a real gateway calls this server-to-server (see
// bootstrap/app.php for the matching CSRF exemption).
Route::post('/payments/webhook', [PaymentController::class, 'webhook'])->name('payments.webhook');

require __DIR__.'/auth.php';

// ── Authenticated (any role) ───────────────────────────────────────────
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Bookings
    Route::get('/yachts/{yacht:slug}/book', [BookingController::class, 'create'])->name('bookings.create');
    Route::get('/bookings', [BookingController::class, 'index'])->name('bookings.index');
    Route::post('/bookings', [BookingController::class, 'store'])->name('bookings.store');
    Route::get('/bookings/{booking}', [BookingController::class, 'show'])->name('bookings.show');
    Route::get('/bookings/{booking}/edit', [BookingController::class, 'edit'])->name('bookings.edit');
    Route::patch('/bookings/{booking}', [BookingController::class, 'update'])->name('bookings.update');
    Route::patch('/bookings/{booking}/cancel', [BookingController::class, 'cancel'])->name('bookings.cancel');

    // Payments
    Route::get('/payments', [PaymentController::class, 'index'])->name('payments.index');
    Route::get('/payments/{payment}/success', [PaymentController::class, 'success'])->name('payments.success');
    Route::get('/payments/{payment}/receipt', [PaymentController::class, 'show'])->name('payments.receipt');
    Route::get('/payments/{payment}/receipt.pdf', [PaymentController::class, 'receiptPdf'])->name('payments.receipt.pdf');
    Route::get('/bookings/{booking}/pay', [PaymentController::class, 'create'])->name('payments.create');
    Route::post('/bookings/{booking}/pay', [PaymentController::class, 'store'])->name('payments.store');
    Route::get('/bookings/{booking}/pay/cancel', [PaymentController::class, 'cancel'])->name('payments.cancel');

    // Reviews
    Route::post('/yachts/{yacht}/reviews', [ReviewController::class, 'store'])->name('reviews.store');
    Route::delete('/reviews/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');

    // Wishlist
    Route::post('/yachts/{yacht}/favorite', [FavoriteController::class, 'toggle'])->name('favorites.toggle');

    // Memory Vault
    Route::get('/memories', [MemoryController::class, 'index'])->name('memories.index');
    Route::post('/memories', [MemoryController::class, 'store'])->name('memories.store');
    Route::patch('/memories/{memory}', [MemoryController::class, 'update'])->name('memories.update');
    Route::delete('/memories/{memory}', [MemoryController::class, 'destroy'])->name('memories.destroy');
    Route::delete('/memories/files/{file}', [MemoryController::class, 'destroyFile'])->name('memories.files.destroy');

    // Support tickets
    Route::get('/support', [SupportTicketController::class, 'index'])->name('support.index');
    Route::get('/support/create', [SupportTicketController::class, 'create'])->name('support.create');
    Route::post('/support', [SupportTicketController::class, 'store'])->name('support.store');
    Route::get('/support/{ticket}', [SupportTicketController::class, 'show'])->name('support.show');
    Route::post('/support/{ticket}/replies', [SupportTicketController::class, 'reply'])->name('support.reply');
    Route::patch('/support/{ticket}/close', [SupportTicketController::class, 'close'])->name('support.close');

    // Notifications (bell dropdown)
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markRead'])->name('notifications.read');
    Route::patch('/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.readAll');

    // User Profile Module
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::put('/profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password.update');
    Route::post('/profile/photo', [ProfileController::class, 'updatePhoto'])->name('profile.photo.update');
    Route::delete('/profile/photo', [ProfileController::class, 'destroyPhoto'])->name('profile.photo.destroy');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ── Fleet Manager (+ Administrator, who can do everything a manager can) ─
Route::middleware(['auth', 'role:fleet_manager,admin'])->prefix('manager')->name('manager.')->group(function () {
    Route::patch('/bookings/{booking}/approve', [BookingController::class, 'approve'])->name('bookings.approve');
    Route::patch('/bookings/{booking}/reject', [BookingController::class, 'reject'])->name('bookings.reject');
});

// ── Administrator ───────────────────────────────────────────────────────
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
    Route::patch('/users/{user}', [AdminUserController::class, 'update'])->name('users.update');

    Route::get('/yachts', [AdminYachtController::class, 'index'])->name('yachts.index');
    Route::get('/yachts/create', [AdminYachtController::class, 'create'])->name('yachts.create');
    Route::post('/yachts', [AdminYachtController::class, 'store'])->name('yachts.store');
    Route::get('/yachts/{yacht}/edit', [AdminYachtController::class, 'edit'])->name('yachts.edit');
    Route::patch('/yachts/{yacht}', [AdminYachtController::class, 'update'])->name('yachts.update');
    Route::patch('/yachts/{yacht}/archive', [AdminYachtController::class, 'archive'])->name('yachts.archive');

    Route::get('/marinas', [AdminMarinaController::class, 'index'])->name('marinas.index');
    Route::post('/marinas', [AdminMarinaController::class, 'store'])->name('marinas.store');
    Route::get('/marinas/{marina}', [AdminMarinaController::class, 'show'])->name('marinas.show');
    Route::patch('/marinas/{marina}', [AdminMarinaController::class, 'update'])->name('marinas.update');
    Route::delete('/marinas/{marina}', [AdminMarinaController::class, 'destroy'])->name('marinas.destroy');

    Route::get('/amenities', [AdminAmenityController::class, 'index'])->name('amenities.index');
    Route::post('/amenities', [AdminAmenityController::class, 'store'])->name('amenities.store');
    Route::patch('/amenities/{amenity}', [AdminAmenityController::class, 'update'])->name('amenities.update');
    Route::delete('/amenities/{amenity}', [AdminAmenityController::class, 'destroy'])->name('amenities.destroy');

    Route::get('/events', [AdminEventController::class, 'index'])->name('events.index');
    Route::get('/events/create', [AdminEventController::class, 'create'])->name('events.create');
    Route::post('/events', [AdminEventController::class, 'store'])->name('events.store');
    Route::get('/events/{event}/edit', [AdminEventController::class, 'edit'])->name('events.edit');
    Route::patch('/events/{event}', [AdminEventController::class, 'update'])->name('events.update');
    Route::delete('/events/{event}', [AdminEventController::class, 'destroy'])->name('events.destroy');

    Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
    Route::patch('/settings', [SettingController::class, 'update'])->name('settings.update');

    Route::get('/audit-log', [AuditLogController::class, 'index'])->name('audit-log.index');

    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
    Route::get('/reports/bookings.csv', [ReportController::class, 'exportBookingsCsv'])->name('reports.bookings.csv');
    Route::get('/reports/bookings.pdf', [ReportController::class, 'exportBookingsPdf'])->name('reports.bookings.pdf');

    Route::get('/reports/revenue', [ReportController::class, 'revenue'])->name('reports.revenue');
    Route::get('/reports/revenue.csv', [ReportController::class, 'exportRevenueCsv'])->name('reports.revenue.csv');

    Route::get('/reports/customers', [ReportController::class, 'customers'])->name('reports.customers');
    Route::get('/reports/customers.csv', [ReportController::class, 'exportCustomersCsv'])->name('reports.customers.csv');

    Route::get('/reports/marinas', [ReportController::class, 'marinas'])->name('reports.marinas');
    Route::get('/reports/marinas.csv', [ReportController::class, 'exportMarinasCsv'])->name('reports.marinas.csv');
});
