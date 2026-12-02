<?php

declare(strict_types=1);

use App\Book\Book;
use App\Http\Controllers\ShowChapter;
use App\Http\Controllers\ShowCover;
use App\Http\Controllers\ShowSitemap;
use Illuminate\Support\Facades\Route;

$pages = function (string $name): void {
    Route::get('/', ShowCover::class)->name(sprintf('%scover', $name));
    Route::get('/{chapter}', ShowChapter::class)
        ->where(['chapter' => '[a-z0-9-]+'])
        ->name(sprintf('%schapter', $name));
};

$default = resolve(Book::class)->defaultLocale();

Route::permanentRedirect(sprintf('/%s', $default), '/');
Route::permanentRedirect(sprintf('/%s/{chapter}', $default), '/{chapter}')->where(['chapter' => '[a-z0-9-]+']);

Route::prefix('{locale}')
    ->where(['locale' => implode('|', resolve(Book::class)->translations())])
    ->group(fn () => $pages('localized.'));

Route::get('/sitemap.xml', ShowSitemap::class)->name('sitemap');

$pages('');
