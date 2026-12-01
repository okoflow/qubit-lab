<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Book\Book;
use Closure;
use Illuminate\Contracts\Foundation\Application;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final readonly class SetBookLocale
{
    public function __construct(
        private Application $app,
        private Book $book,
    ) {}

    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $route = $request->route();
        $locale = $route?->parameter('locale');

        $chosen = is_string($locale) ? $locale : $this->book->defaultLocale();

        $this->app->setLocale($chosen);
        $request->setLocale($chosen);
        $route?->forgetParameter('locale');

        return $next($request);
    }
}
