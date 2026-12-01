# Routes

Rules for `routes/web.php` and `bootstrap/app.php`.

- Book pages are declared once in a closure and registered twice: under the `{locale}` prefix for translations and without a prefix for the default locale. The list of translations comes from `Book::translations()`, never from a hand-written list. Adding a locale or chapter to `resources/data/book.json` needs no route change.
  Good: `Route::prefix('{locale}')->where(['locale' => implode('|', resolve(Book::class)->translations())])->group(fn () => $pages('localized.'))`. Bad: a separate `Route::get('/en/qubit', ...)` per locale. Checked by: Pest (`tests/Feature/RoutesTest.php`).
- Order matters: the `{locale}` group is registered before the unprefixed pages, otherwise `/en` matches `/{chapter}` and answers 404. Fixed routes such as `/sitemap.xml` also go before the unprefixed pages.
  Checked by: Pest (`tests/Feature/RoutesTest.php`).
- A route points to an invokable controller class, also for a page without data. `Route::inertia()` is a facade macro that PHPStan types as `mixed`, so the `->name()` chain does not pass level 10.
  Good: `Route::get('/', ShowCover::class)->name(sprintf('%scover', $name))`. Bad: `Route::inertia('/', 'cover')->name('cover')`. Checked by: PHPStan.
- `SetBookLocale` consumes `{locale}`: it sets the locale on the application and the request and forgets the parameter, so controllers never receive it. Scalar controller parameters match the remaining URI placeholders in URI order.
  Good: `ShowChapter::__invoke(string $chapter)`. Bad: `__invoke(string $locale, string $chapter)`. Checked by: Pest (`tests/Feature/RoutesTest.php`).
- A parameter is constrained with `where` on the route; a value that fits the pattern but is unknown gets a 404 from the controller.
  Good: `->where(['chapter' => '[a-z0-9-]+'])` and `abort_unless($this->book->hasChapter($chapter), 404)`. Bad: a route without a constraint and `preg_match` in the controller. Checked by: Pest (`tests/Feature/RoutesTest.php`).
- Route names: `cover`, `chapter`, `sitemap`; translations get the `localized.` prefix. The name is built with `sprintf` from the prefix passed to the closure.
  Good: `->name(sprintf('%schapter', $name))`. Bad: `->name('localized.'.'chapter')`. Checked by: `php-sprintf`.
- A value that is not in the URI is not put into route parameters with `->defaults()`: it is passed to the controller positionally and can land in the wrong argument.
  Checked by: `php-no-route-defaults` (PHPStan).
- `resolve()` and `config()` are allowed in `routes/` only; `routes/web.php` uses `resolve(Book::class)` to read the translations.
  Checked by: `php-no-container-helpers` (PHPStan).
- Middleware of the `web` group is appended in `bootstrap/app.php` in this order: `SetBookLocale`, `HandleInertiaRequests`, `AddLinkHeadersForPreloadedAssets`, `CacheResponse`. The locale is set before the shared props read it; the response cache goes last so it stores the finished response.
  Checked by: review.
- The response cache (`spatie/laravel-responsecache`, on when `QUBIT_RENDER_MODE=ssr-cache`) stores full HTML pages. `PublicPageProfile` skips requests with the `X-Inertia` header so a JSON page visit is never cached under the page URL. After changing routes, middleware or the Blade view in dev, run `php artisan responsecache:clear`.
  Checked by: Pest (`tests/Feature/ExportTest.php`) for the profile.
