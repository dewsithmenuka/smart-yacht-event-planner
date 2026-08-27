# Smart Yacht Event Planner & Memory Vault

A full Laravel 11 + Inertia.js + React implementation of the project spec you provided:
role-based auth, yacht search & booking, payments & invoices, reviews & wishlist,
a Memory Vault, support tickets, weather, notifications, an audit log, and an admin
console with reports (PDF/CSV) — all styled to match the mockups you shared.

## Honest notes before you run it

- **Not composer-installed here.** I built this in a sandbox that can't reach Packagist,
  so every PHP file is hand-written and carefully reviewed, but not machine-compiled.
  Run `composer install` as step 1 below — if anything doesn't resolve, it'll surface
  immediately as a clear autoload/class error, usually a one-line fix.
- **Database defaults to SQLite** (`config/database.php`, `DB_CONNECTION=sqlite` in
  `.env.example`) so `migrate --seed` works with zero setup. Switch to `mysql`/`pgsql`
  by changing `DB_CONNECTION` and filling in the `DB_HOST`/`DB_DATABASE`/etc. block.
- **Sessions/cache/queue default to `file`/`file`/`sync`** — no extra database tables,
  no worker process required. Nothing in this app queues jobs, so `sync` is genuinely
  fine; switch to `database`/`redis` only if you add background jobs later.
- **Mail defaults to the `log` driver** — booking/payment/support emails are written to
  `storage/logs/laravel.log` instead of sent, so the app runs with zero mail setup. Set
  `MAIL_MAILER=smtp` and fill in `MAIL_HOST`/`MAIL_USERNAME`/`MAIL_PASSWORD` to send real mail.
- **Excel export is CSV**, not a true `.xlsx` binary — it opens perfectly in Excel/Sheets,
  but if you want native `.xlsx` formatting, add `maatwebsite/excel` and swap the CSV
  stream in `Admin\ReportController::exportBookingsCsv()`.
- **Weather uses Open-Meteo**, which needs no API key, so the Weather module works out
  of the box. If you'd rather use OpenWeatherMap, swap the URL/response mapping in
  `app/Services/WeatherService.php`.
- **Payments are a stand-in**, not a real Stripe/PayPal integration — `PaymentController`
  records the transaction and generates an invoice so the whole flow works end-to-end;
  swap in a real gateway SDK when you're ready to take real money.

## Setup

The project now ships a complete Laravel 11 skeleton (`artisan`, `public/index.php`,
`config/*`, `storage/*`, `bootstrap/providers.php`) alongside the app code, so this
is a normal `composer install` away from running:

```bash
# 1. PHP dependencies
composer install
# (composer's post-install scripts copy .env.example -> .env, generate the app
#  key, create database/database.sqlite, run migrate --seed, and storage:link
#  for you automatically — steps 5/6 below are only needed if you skip that
#  or want to redo them by hand.)

# 2. Scaffold Breeze's React+Inertia auth backend, if not already present
#    (generates AuthenticatedSessionController, RegisteredUserController, routes/auth.php —
#    this repo already includes hand-written equivalents, so this step is
#    usually a no-op / only needed if you're starting from a bare Breeze install)
composer require laravel/breeze --dev
php artisan breeze:install react
npm install

# 3. Re-copy this repo's resources/js/Pages/Auth/*.jsx and Layouts/AppLayout.jsx
#    back over what breeze:install just generated, so you keep the mockup-matched UI.

# 4. Environment (skip if composer's post-install scripts already did this)
cp .env.example .env
php artisan key:generate

# 5. Database + storage (skip if composer's post-install scripts already did this)
touch database/database.sqlite   # only if using the default sqlite connection
php artisan migrate --seed
php artisan storage:link

# 6. Run it
php artisan serve
npm run dev
```

RBAC's `role:` middleware alias is already registered in `bootstrap/app.php` —
no manual wiring needed.

### Test accounts (seeded)

| Role          | Email                      | Password |
|---------------|----------------------------|----------|
| Administrator | admin@smartyacht.test      | password |
| Fleet Manager | manager@smartyacht.test    | password |
| Fleet Manager | manager2@smartyacht.test   | password |
| Customer      | customer@smartyacht.test   | password |
| Customer      | customer2@smartyacht.test  | password |
| Customer      | customer3@smartyacht.test  | password |

⚠️ Change or remove these before deploying anywhere real.

## Seeders, configuration & error handling

Everything below was verified/added on top of the original scaffold:

**Database seeders** (`database/seeders/`) — one focused seeder per concern, run in
dependency order by `DatabaseSeeder`, each idempotent via `firstOrCreate`:
`RoleSeeder` → `AdminSeeder` → `FleetManagerSeeder` → `CustomerSeeder` → `MarinaSeeder`
→ `AmenitySeeder` → `YachtSeeder` → `EventSeeder` → `BookingSeeder` *(optional)* →
`PaymentSeeder` *(optional)*. Re-run any single one with
`php artisan db:seed --class=YachtSeeder`. Comment `BookingSeeder`/`PaymentSeeder` out
of `DatabaseSeeder` if you'd rather start with an empty bookings table.

**Project configuration** — the repo now includes the full config it was missing:
`config/app.php`, `database.php`, `mail.php`, `filesystems.php`, `session.php`,
`cache.php`, `queue.php`, `logging.php`, `auth.php`, `services.php`, plus `.env.example`,
`artisan`, `public/index.php`, `bootstrap/providers.php`, and `storage/` scaffolding.
The base `users`/`password_reset_tokens` migration was also missing (the profile-fields
migration altered a table that was never created) — added as
`database/migrations/0001_01_01_000000_create_users_table.php`. `vite.config.js` was
already correctly wired to `laravel-vite-plugin` + the React plugin — no changes needed
there. Run `php artisan storage:link` after migrating (composer's post-install script
does this automatically — see Setup above).

**Error handling** — `bootstrap/app.php`'s `withExceptions()` now renders friendly
Inertia pages for HTML requests (JSON/API requests still get Laravel's normal JSON
error body):
- `resources/js/Pages/Errors/NotFound.jsx` — 404, also used for 419 (expired session/CSRF)
- `resources/js/Pages/Errors/Unauthorized.jsx` — 403 (already existed)
- `resources/js/Pages/Errors/ServerError.jsx` — 500, **only in production** (`APP_DEBUG=false`)
  so local dev still gets Laravel's full stack-trace page
- **Validation errors (422)** use Inertia's normal redirect-back-with-`errors` flow —
  explicitly excluded from the 500 catch-all. The inline `errors.field` pattern already
  used throughout the forms (`Bookings/Create`, `Auth/Register`, etc.) is now backed by a
  shared `resources/js/Components/InputError.jsx` for consistency.

### Optional: enable the scheduler & queue

```bash
php artisan schedule:work     # refreshes marina weather every 30 minutes
php artisan queue:work        # sends booking/payment/support-reply emails asynchronously
```

## What's inside

```
app/Models/                Role, User, Marina, Yacht, YachtImage, Amenity,
                            Booking, BookingStatusHistory, Payment, Invoice,
                            Review, Favorite, Memory, MemoryFile, SupportTicket,
                            SupportTicketReply, ActivityLog, WeatherCache, Setting
app/Http/Controllers/       Yacht, Booking, Payment, Review, Favorite, Dashboard,
                            Memory, SupportTicket, Weather, Notification, Profile, Marina
app/Http/Controllers/Admin/ User, Yacht, Marina, Setting, AuditLog, Report
app/Http/Middleware/        EnsureUserHasRole (role:customer|fleet_manager|admin)
app/Notifications/          BookingStatusUpdated, PaymentReceived, NewSupportReply
app/Services/WeatherService.php   Open-Meteo client with a 30-min DB cache per marina
app/Console/Commands/RefreshMarinaWeather.php  scheduled via routes/console.php

database/migrations/       21 tables covering every module above (+ base users table)
database/seeders/          Roles, Admin/FleetManager/Customer accounts, Marinas,
                            Amenities, Yachts, Events, and optional sample
                            Bookings + Payments — see "Seeders, configuration
                            & error handling" below

resources/js/Pages/
  Welcome, Auth/Login, Auth/Register
  Yachts/Index (search+filters), Yachts/Show (detail, booking widget, weather, reviews)
  Marinas/Index (search+sort), Marinas/Show (detail, weather, yachts at marina)
  Bookings/Create (wizard), Bookings/Index (history, search/status/sort filters), Bookings/Pay
  Profile/Edit (details, avatar, password, delete account) + Profile/Partials/*
  Memories/Index (gallery + timeline view, upload)
  Support/Index, Support/Create, Support/Show (threaded replies)
  Dashboard/Customer, Dashboard/Manager (approve/reject table), Dashboard/Admin (stats + chart)
  Admin/Users, Admin/Yachts (list + create/edit form), Admin/Marinas,
  Admin/Settings, Admin/AuditLog,
  Admin/Reports/Index (PDF/CSV export), Admin/Reports/Revenue, Admin/Reports/Customers, Admin/Reports/Marinas
  Errors/NotFound (404 / 419), Errors/Unauthorized (403), Errors/ServerError (500)

resources/js/Layouts/AppLayout.jsx    navbar (role-aware), notification bell, footer
resources/js/Components/              YachtCard, RatingStars, StatusBadge, AdminNav,
                                       WeatherWidget, InputError
```

## Design system

Palette and layout come directly from your mockups: deep navy (`#142248`) hero panels, a soft
lavender page background (`#EEF1FB`), white rounded cards (`1.25rem` radius) with a soft shadow,
and an indigo primary action color (`#3D3F94`). Headings use **Fraunces** (a warm serif with a
nautical, editorial feel) over **Inter** for body/UI text — see `tailwind.config.js` and
`resources/css/app.css`.

## Dark / light theme

There's now a working theme switcher (sun/moon toggle) in the top-right of the main nav and on
the auth screens:

- `resources/js/Context/ThemeContext.jsx` — provider that reads `localStorage`, falls back to
  the OS `prefers-color-scheme`, and keeps the `<html>` tag's `dark` class in sync.
- `resources/js/Components/ThemeToggle.jsx` — the animated toggle button itself.
- `resources/views/app.blade.php` has a tiny inline script that sets the class *before* React
  hydrates, so there's no flash of the wrong theme on load.
- Tailwind's `darkMode: 'class'` is set in `tailwind.config.js`; `resources/css/app.css` carries
  `dark:` variants for the shared `.surface-card` / `.btn-primary` / `.btn-secondary` /
  `.input-field` classes, and every page/component has been passed through to add matching
  `dark:` utilities (backgrounds, text, borders, status pills, badges) so the whole app — not
  just the shell — switches cleanly. The choice persists across reloads.

## Yacht & marina photography

Every place that previously had an empty image slot or reused the same single placeholder photo
now pulls from `resources/js/lib/stockPhotos.js` — a curated list of ~30 real, freely-licensed
(Unsplash License: free for commercial use, no attribution required) yacht, boat, and marina
photos. A deterministic picker (keyed off each yacht/marina's id or name) hands out a *different*
photo to each card, so a grid of yachts or marinas doesn't look like it's showing the same boat
over and over — until a real `cover_image`/`images` upload exists in the database, at which point
the uploaded photo takes over automatically. This touches `YachtCard`, `Yachts/Show` (including a
small fallback gallery strip), `Yachts/Index`, `Marinas/Index`, `Marinas/Show`, `Events/Index`,
`Bookings/Index`, `Welcome`, and `Auth/AuthCardLayout`.

## What's deliberately left as a next step

- Avatar uploads are stored on the `public` disk under `avatars/` — swap to S3 or another
  cloud disk in `config/filesystems.php` before deploying somewhere with an ephemeral filesystem.
- Admin CRUD for the `Marinas`/`Amenities` picklists is basic (add/remove, no drag-reorder).
- No automated test suite yet — `phpunit` is in `composer.json` and ready for one.
- No real payment gateway, no real email sending until you configure `MAIL_MAILER` and a
  gateway SDK.
- The stock photos in `stockPhotos.js` are hot-linked to `images.unsplash.com` (not bundled as
  binary files), so an internet connection is needed to see them — this keeps the repo small and
  the license terms unambiguous. Swap in your own uploaded photos any time via the yacht/marina
  admin forms and they'll take priority automatically.
