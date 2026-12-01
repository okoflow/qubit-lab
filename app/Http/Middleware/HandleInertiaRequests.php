<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Illuminate\Container\Attributes\Config;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Override;

final class HandleInertiaRequests extends Middleware
{
    #[Override]
    protected $rootView = 'app';

    public function __construct(
        #[Config('app.url')]
        private readonly string $appUrl,
    ) {}

    /**
     * @return array<string, mixed>
     */
    #[Override]
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'locale' => $request->getLocale(),
            'appUrl' => $this->appUrl,
        ];
    }
}
