<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Book\Sitemap;
use Illuminate\Http\Response;

final readonly class ShowSitemap
{
    public function __construct(private Sitemap $sitemap) {}

    public function __invoke(): Response
    {
        return response($this->sitemap->render(), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }
}
