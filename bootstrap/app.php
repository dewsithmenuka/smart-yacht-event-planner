<?php

use App\Http\Middleware\EnsureUserHasRole;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Inertia\Inertia;
use Symfony\Component\HttpKernel\Exception\HttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
        ]);

        // Role-Based Access Control: registers the `role:` route middleware alias
        // used throughout routes/web.php, e.g. ->middleware('role:admin,fleet_manager')
        $middleware->alias([
            'role' => EnsureUserHasRole::class,
        ]);

        $middleware->redirectGuestsTo(fn () => route('login'));
        $middleware->redirectUsersTo(fn () => route('dashboard'));

        // Payment gateway webhooks are called server-to-server, with no CSRF token.
        $middleware->validateCsrfTokens(except: [
            'payments/webhook',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Renders the friendly Inertia error pages under resources/js/Pages/Errors/
        // for HTML requests. JSON/Inertia-XHR "expectsJson" requests fall through to
        // Laravel's default JSON error response so API-style consumers still get a
        // normal { message, ... } payload instead of an HTML page.
        $exceptions->render(function (AuthorizationException|AuthenticationException|HttpException $e, $request) {
            if ($request->expectsJson()) {
                return null; // let Laravel's default handler build the JSON response
            }

            $status = match (true) {
                $e instanceof AuthenticationException => 401,
                $e instanceof AuthorizationException => 403,
                $e instanceof HttpException => $e->getStatusCode(),
                default => 500,
            };

            $page = match ($status) {
                403 => 'Errors/Unauthorized', // RBAC "Unauthorized page" from the spec
                404 => 'Errors/NotFound',
                419 => 'Errors/NotFound', // expired page/CSRF token — treat like a stale link
                // 500/502/503/504 etc. Only intercept these in production: with
                // APP_DEBUG=true you still want Laravel's full stack-trace page locally.
                default => $status >= 500 && ! config('app.debug') ? 'Errors/ServerError' : null,
            };

            if (! $page) {
                return null;
            }

            $message = match (true) {
                $status === 419 => 'Your session expired. Please try again.',
                $status === 403 || $status === 401 => $e->getMessage() ?: 'You are not authorized to access this page.',
                default => $e->getMessage() ?: null, // let the page's own default copy show
            };

            return Inertia::render($page, ['message' => $message])
                ->toResponse($request)->setStatusCode($status);
        });

        // Catch-all for uncaught, non-HTTP exceptions (TypeErrors, QueryExceptions,
        // etc.) — the optional 500 page. Only fires in production: with
        // APP_DEBUG=true, Laravel's normal detailed error page still shows locally.
        $exceptions->render(function (\Throwable $e, $request) {
            if ($request->expectsJson() || config('app.debug')) {
                return null;
            }

            // Anything with its own sub-500 HTTP status (400, 404, 419, 422...) is
            // either already handled above or should keep its real status code —
            // only unhandled, uncaught failures fall through to the 500 page.
            if ($e instanceof HttpException && $e->getStatusCode() < 500) {
                return null;
            }

            if ($e instanceof AuthorizationException || $e instanceof AuthenticationException) {
                return null;
            }

            // Validation failures (422) keep Laravel/Inertia's normal
            // redirect-back-with-$errors behavior — see the Validation Error UI
            // note in app/Http/Requests/*.
            if ($e instanceof \Illuminate\Validation\ValidationException) {
                return null;
            }

            return Inertia::render('Errors/ServerError')
                ->toResponse($request)->setStatusCode(500);
        });
    })->create();
