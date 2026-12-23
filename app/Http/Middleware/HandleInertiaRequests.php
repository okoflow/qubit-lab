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
        #[Config('book.links.repo')]
        private readonly string $repoUrl,
        #[Config('book.links.feedback')]
        private readonly string $feedbackUrl,
        #[Config('book.links.updates')]
        private readonly string $updatesUrl,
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
            'links' => [
                'repo' => $this->repoUrl,
                'feedback' => $this->feedbackUrl,
                'updates' => $this->updatesUrl,
            ],
        ];
    }
}
