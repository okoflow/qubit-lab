<?php

declare(strict_types=1);

namespace App\Providers;

use App\Book\Analytics;
use App\Book\Book;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;
use Illuminate\View\View as BladeView;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(
            Book::class,
            fn (): Book => Book::fromFile($this->app->resourcePath('data/book.json')),
        );
    }

    public function boot(): void
    {
        View::composer('app', function (BladeView $view): void {
            $view->with('analyticsTags', $this->app->make(Analytics::class)->render());
        });
    }
}
