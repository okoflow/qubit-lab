<?php

declare(strict_types=1);

use App\Http\Cache\PublicPageProfile;
use Spatie\ResponseCache\Hasher\DefaultHasher;
use Spatie\ResponseCache\Replacers\CsrfTokenReplacer;
use Spatie\ResponseCache\Serializers\JsonSerializer;

return [

    'enabled' => env('QUBIT_RENDER_MODE', 'ssr-cache') === 'ssr-cache',

    'cache' => [

        'store' => env('RESPONSE_CACHE_DRIVER', 'file'),

        'lifetime_in_seconds' => (int) env('QUBIT_RENDER_TTL', 86400),

        'tag' => env('RESPONSE_CACHE_TAG', ''),
    ],

    'minimum_requests' => [

        'count' => (int) env('RESPONSE_CACHE_MINIMUM_REQUESTS', 1),

        'lifetime_in_seconds' => (int) env('RESPONSE_CACHE_MINIMUM_REQUESTS_LIFETIME', 60 * 60 * 24),

        'store' => env('RESPONSE_CACHE_MINIMUM_REQUESTS_STORE'),
    ],

    'bypass' => [

        'header_name' => env('CACHE_BYPASS_HEADER_NAME'),

        'header_value' => env('CACHE_BYPASS_HEADER_VALUE'),
    ],

    'debug' => [

        'enabled' => env('APP_DEBUG', false),

        'cache_time_header_name' => 'X-Cache-Time',

        'cache_status_header_name' => 'X-Cache-Status',

        'cache_age_header_name' => 'X-Cache-Age',

        'cache_key_header_name' => 'X-Cache-Key',
    ],

    'ignored_query_parameters' => [
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_term',
        'utm_content',
        'gclid',
        'fbclid',
    ],

    'excluded_request_headers' => [
        'X-Livewire',
        'X-Livewire-Navigate',
        'X-Inertia',
    ],

    'cache_profile' => PublicPageProfile::class,

    'hasher' => DefaultHasher::class,

    'serializer' => JsonSerializer::class,

    'replacers' => [
        CsrfTokenReplacer::class,
    ],
];
