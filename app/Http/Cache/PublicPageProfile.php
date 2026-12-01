<?php

declare(strict_types=1);

namespace App\Http\Cache;

use Illuminate\Http\Request;
use Spatie\ResponseCache\CacheProfiles\CacheAllSuccessfulGetRequests;

final class PublicPageProfile extends CacheAllSuccessfulGetRequests
{
    public function shouldCacheRequest(Request $request): bool
    {
        if ($request->hasHeader('X-Inertia')) {
            return false;
        }

        return parent::shouldCacheRequest($request);
    }
}
