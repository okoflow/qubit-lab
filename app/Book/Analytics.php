<?php

declare(strict_types=1);

namespace App\Book;

use Illuminate\Container\Attributes\Config;

final readonly class Analytics
{
    public function __construct(
        #[Config('book.analytics.script_url')]
        private ?string $scriptUrl,
        #[Config('book.analytics.domain')]
        private ?string $domain,
        #[Config('book.analytics.website_id')]
        private ?string $websiteId,
        #[Config('book.analytics.cloudflare_token')]
        private ?string $cloudflareToken,
    ) {}

    public function render(): string
    {
        $tags = [];

        if (filled($this->scriptUrl)) {
            $tags[] = $this->externalTag($this->scriptUrl);
        }

        if (filled($this->cloudflareToken)) {
            $tags[] = $this->cloudflareTag($this->cloudflareToken);
        }

        return implode("\n        ", $tags);
    }

    private function externalTag(string $scriptUrl): string
    {
        $attributes = [
            'defer',
            sprintf('src="%s"', e($scriptUrl)),
        ];

        if (filled($this->domain)) {
            $attributes[] = sprintf('data-domain="%s"', e($this->domain));
        }

        if (filled($this->websiteId)) {
            $attributes[] = sprintf('data-website-id="%s"', e($this->websiteId));
        }

        return sprintf('<script %s></script>', implode(' ', $attributes));
    }

    private function cloudflareTag(string $token): string
    {
        $beacon = json_encode(['token' => $token], JSON_THROW_ON_ERROR);

        return sprintf(
            '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon="%s"></script>',
            e($beacon),
        );
    }
}
