<?php

declare(strict_types=1);

return [

    'analytics' => [
        'script_url' => env('QUBIT_ANALYTICS_SCRIPT_URL'),
        'domain' => env('QUBIT_ANALYTICS_DOMAIN'),
        'website_id' => env('QUBIT_ANALYTICS_WEBSITE_ID'),
        'cloudflare_token' => env('QUBIT_CLOUDFLARE_ANALYTICS_TOKEN'),
    ],

    'links' => [
        'repo' => env('QUBIT_REPO_URL', 'https://github.com/okoflow/qubit-lab'),
        'feedback' => env('QUBIT_FEEDBACK_URL', 'https://github.com/okoflow/qubit-lab/issues/new'),
        'updates' => env('QUBIT_UPDATES_URL', 'https://github.com/okoflow/qubit-lab'),
    ],

];
