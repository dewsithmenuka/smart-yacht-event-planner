<?php

return [
    /*
     * Default is 'log' so the app runs out of the box with zero mail setup —
     * outgoing mail (booking confirmations, payment receipts, support replies)
     * is written to storage/logs/laravel.log instead of actually sending.
     * Set MAIL_MAILER=smtp in .env and fill in the MAIL_HOST/USERNAME/PASSWORD
     * block below to send real email.
     */
    'default' => env('MAIL_MAILER', 'log'),

    'mailers' => [
        'smtp' => [
            'transport' => 'smtp',
            'scheme' => env('MAIL_SCHEME'),
            'url' => env('MAIL_URL'),
            'host' => env('MAIL_HOST', '127.0.0.1'),
            'port' => env('MAIL_PORT', 2525),
            'username' => env('MAIL_USERNAME'),
            'password' => env('MAIL_PASSWORD'),
            'timeout' => null,
            'local_domain' => env('MAIL_EHLO_DOMAIN'),
        ],

        'log' => [
            'transport' => 'log',
            'channel' => env('MAIL_LOG_CHANNEL'),
        ],

        'array' => [
            'transport' => 'array',
        ],

        'failover' => [
            'transport' => 'failover',
            'mailers' => ['smtp', 'log'],
        ],

        'roundrobin' => [
            'transport' => 'roundrobin',
            'mailers' => ['smtp', 'log'],
        ],
    ],

    'from' => [
        'address' => env('MAIL_FROM_ADDRESS', 'no-reply@smartyacht.test'),
        'name' => env('MAIL_FROM_NAME', 'Smart Yacht Event Planner'),
    ],
];
