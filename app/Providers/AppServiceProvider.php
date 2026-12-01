<?php

declare(strict_types=1);

namespace App\Providers;

use App\Book\Book;
use Illuminate\Support\ServiceProvider;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(
            Book::class,
            fn (): Book => Book::fromFile($this->app->resourcePath('data/book.json')),
        );
    }
}
