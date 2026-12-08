---
name: laravel-backend
description: How PHP is written in this repository (Laravel 13 + Inertia SSR) - code style, branching, naming, the `app/` layout, invokable controllers, middleware, routes with locale prefixes, config and where a value lives, errors, Pest tests. Load before creating or editing any `.php` file in `app`, `bootstrap`, `config`, `routes` or `tests`, and when PHPStan, Pint, Rector, Pest or a `php-*` ast-grep rule reports a finding. Not for `resources/js` (frontend-fsd, design-system) or for changing the checks themselves (tooling).
---

# Laravel backend

The server is small: it serves Inertia pages with server-side rendering, sets the locale, builds the sitemap and exports static HTML. There is no database, queue or external service. The rules below apply to every PHP file; open the rest by task:

- `reference/layout.md` - directory tree and the exemplar file for each kind of class. A new class copies the shape of its exemplar.
- `reference/naming.md` - one row per kind of name; open for any new name.
- `reference/routes.md` - routes, locale prefixes, middleware order.
- `reference/config.md` - where a value lives and what a config file looks like.
- `reference/helpers.md` - framework helpers that replace hand-written code.

Run: `php artisan serve` and `bun run dev`. Checks: `composer lint:check`, `composer types:check`, `composer refactor:check`, `composer test`, and `bun run check` for the `php-*` ast-grep rules. `composer lint` and `bun run fix` apply the automatic fixes. How the checks are configured: the `tooling` skill.

Every rule ends with "Checked by:". A backticked `php-*` id is an ast-grep rule in `tooling/ast-grep/rules/php/` unless marked "(PHPStan)", which means an entry in `tooling/phpstan/disallowed.neon`. "review" means no tool catches it.

## Gotchas

- PHPStan runs at level 10 with strict rules: `mixed` cannot be used without narrowing. A route parameter, a command option and decoded JSON are narrowed once (`is_string(...)`, a `@var` array shape).
- `Route::inertia()` is a facade macro that PHPStan types as `mixed`, so `->name()` on it fails. Every page, even one without data, is an invokable controller.
- `config()`, `app()` and `resolve()` are banned outside `routes/`. A class reads config through `#[Config('file.key')]` on a constructor parameter; a test uses `$this->app->make('config')->set(...)`.
- Strings are built with `sprintf`, never with `.` or `"{$x}"`. This includes route names and paths in `bootstrap/app.php`.
- Comments are banned in PHP; only a PHPDoc that starts with a type tag passes.
- In dev the response cache can serve stale HTML after a change to routes, middleware or the Blade view: `php artisan responsecache:clear`. Tests run with `QUBIT_RENDER_MODE=ssr` (`phpunit.xml`), which turns the cache off.
- Page text and meta tags are rendered by the Inertia SSR server. Without it (`bun run dev`, or `bun run build` plus `php artisan inertia:start-ssr`) responses and `qubit:export` output fall back to an empty client-rendered shell without failing.

## Code style

- Every file starts with `declare(strict_types=1);` and every class is `final`. A class whose state is only constructor-injected is `final readonly`; classes that extend a framework base (`Command`, `Middleware`, `ServiceProvider`) stay `final`.
  Good: `final readonly class Sitemap`. Bad: `class Sitemap`. Checked by: Pint (`declare_strict_types`, `final_class`), Pest arch tests; `readonly` - review.
- A blank line separates the phases of a method: fetch, check, compute, write, return. Lines of one phase form one block. One blank line between properties, constants and methods.
  Good: in `ExportStaticPages::handle()` writing the page is one block, `sitemap.xml` and `robots.txt` the next. Bad: a blank line between two assignments of the same setup. Checked by: Pint (`blank_line_before_statement`, `class_attributes_separation`), review.
- Return early instead of nesting. `??`, `&&`, `||`, the ternary and `?->` do not steer control flow, throw, or hide a write. Three or more branches are a `match`. The short ternary `?:` is allowed only in `config/`.
  Good: `if ($locale === $this->defaultLocale()) { return $page; }`. Bad: `$chapter ?? throw new ChapterMissing`, `$ready && $this->send()`, `$record?->fill($attributes)->save();`. Checked by: `php-no-expression-flow`, `php-no-branch-chain`, `php-no-short-ternary`.
- One `??` per expression, and only for a value that is legitimately optional.
  Good: `$limit = $options['limit'] ?? self::DEFAULT_LIMIT;`. Bad: `$a ?? $b ?? 'ru'`. Checked by: `php-no-branch-chain`.
- A mixed value is read once and narrowed with one `is_*` check.
  Good: `$locale = $route?->parameter('locale');` then `is_string($locale) ? $locale : $this->book->defaultLocale()` in `SetBookLocale`. Bad: checking the same value in two places. Checked by: PHPStan (level 10), review.
- The framework supplies the default: the third argument of `Arr::first`, an option default in the command signature, `filled()` and `blank()` instead of comparing with both `null` and `''`. `sprintf` prints `null` as an empty string, so its arguments carry no `?? ''`.
  Good: `Arr::first($keys, $known, $fallback)`, `if (blank($option))`. Bad: `Arr::first($keys, $known) ?? $fallback`, `$key === null || $key === ''`, `sprintf('%s', $title ?? '')`. Checked by: `php-framework-default`.
- A parameter default exists only while some caller relies on it. Absence is `null`, not a sentinel `0` or `''`.
  Good: `?string $path = null`. Bad: `int $limit = 20` when every caller passes a limit. Checked by: review.
- A condition with three or more unrelated terms becomes an early-return guard, a named boolean or a private predicate.
  Good: `$known = is_string($chapter) && $this->book->hasChapter($chapter);`. Bad: `if (! is_string($a) || ! $b->has($a) || ($c !== null && ! $d))`. Checked by: review.
- Class member order: traits, cases, constants, properties, constructor, public methods, protected, private.
  Good: `__invoke()` right after the constructor. Bad: a public method below a private one. Checked by: Pint (`ordered_class_elements`).
- No comments. PHPDoc starts with a type tag and adds only what native types cannot say: generics, array shapes, callables. A few English words after the type are fine when they carry a fact the type cannot. `@see`, `@throws`, `@deprecated`, `@todo` and similar tags are banned. Every method and closure declares its return type. No debug output is left behind.
  Good: `/** @return list<string> */` on `Book::paths()`. Bad: `// collect the paths`, `@param string $locale` next to `string $locale`, `dump($paths)`. Checked by: `php-no-comments`, `php-no-debug-helpers` (PHPStan), Pest arch test, PHPStan (level 10).
- An object that is read once right after creation gets no variable. A name stays for a value read twice or for a step that names a long expression.
  Good: `return new Report()->render();`. Bad: `$report = new Report;` then `return $report->render();`. Checked by: `php-no-single-use-new`, review.
- A string is built with `sprintf`, a list with `implode`.
  Good: `sprintf('/%s%s', $locale, $page)`. Bad: `'/'.$locale.$page`, `"/{$locale}{$page}"`. Checked by: `php-sprintf`.
- Do not re-check what the type, the route or the framework already guarantees. External input is validated once at the boundary: a route `where` constraint, or a Data object with validation attributes. `$request->validate()` is not called.
  Good: `->where(['chapter' => '[a-z0-9-]+'])`, then a trusted string. Bad: a second `preg_match` of the same pattern in the controller. Checked by: `php-no-request-validate` (PHPStan), review.
- A framework helper comes before hand-written code (`reference/helpers.md`); an own helper needs three identical call sites. A boolean flag parameter becomes two methods.
  Good: `Arr::first($chapters, fn (string $chapter): bool => ...)`. Bad: `foreach` with `break`; `render(bool $localized)`. Checked by: review.
- Old code leaves together with its replacement: no compatibility wrappers, no `legacy/` directories.
  Checked by: review; mechanical rewrites - Rector.

## Naming

- One word per concept across all layers: the class, method, route, config key and Inertia component name it the same way. Full table: `reference/naming.md`.
  Good: `chapter` in `Book::hasChapter()`, the `{chapter}` parameter, the `chapter` route and `ShowChapter`. Bad: `lesson` in code and `chapter` in the route. Checked by: review.
- A controller is a REST verb plus the route resource without a `Controller` suffix; middleware is an imperative phrase; a command is a verb plus an object; an exception names the failure without a suffix.
  Good: `ShowChapter`, `SetBookLocale`, `ExportStaticPages`. Bad: `ChapterController`, `LocaleMiddleware`, `ExportCommand`. Checked by: review.

## Layout and classes

- Book logic lives in `app/Book/`, HTTP in `app/Http/` (`Controllers`, `Middleware`, `Cache`), commands in `app/Console/Commands`, providers in `app/Providers`. A new domain concept gets its own `app/<Domain>/` directory named with a singular noun.
  Good: `app/Book/Sitemap.php`. Bad: `app/Helpers/SitemapHelper.php`, `app/Utils`. Checked by: review.
- A domain class names a thing, receives dependencies and config through the constructor, and its methods name the result. A source parsed from a file is built by a named constructor and registered as a singleton in a provider.
  Good: `Book::fromFile()` with `$this->app->singleton(Book::class, ...)` in `AppServiceProvider`; `Sitemap::render()`. Bad: `SitemapService::handle(array $data)`; reading `book.json` in every controller. Checked by: review.
- A controller is an invokable class: take the route parameters, call a domain class, respond. An unknown entity is rejected with `abort_unless(..., 404)`. A GET writes nothing.
  Good: `ShowChapter::__invoke()` with `abort_unless($this->book->hasChapter($chapter), 404)` and `Inertia::render($chapter)`. Bad: `ChapterController@show` that assembles the contents itself; `Route::inertia('/', 'cover')`. Checked by: PHPStan (for `Route::inertia`), review.
- An injected class is called through a named method, not as a callable.
  Good: `$this->sitemap->render()`. Bad: `($this->export)($path)`. Checked by: review.
- `HandleInertiaRequests::share()` returns only what every page needs (`locale`, `appUrl`). A value for one page is a prop from its controller.
  Good: `'locale' => $request->getLocale()`. Bad: a chapter's contents in shared props. Checked by: review.
- No class without logic of its own: a one-call wrapper, a method that returns `true`, an empty `casts()`. An interface appears only at an external boundary or a real substitution point.
  Good: `$this->book->locales()` called directly. Bad: `LocaleRepository` over `Book::locales()`; `BookInterface` with one implementation. Checked by: `php-no-empty-casts`, review.
- A file stays under 120 lines, a controller under 60.
  Checked by: review.

## Data and enums

The app has no Data classes or enums yet; the first ones follow these rules.

- Structured input or output that crosses a class boundary is a `spatie/laravel-data` object: `*PageData` for page props, `*InputData` for endpoint input, `*Data` for a nested shape. Properties are camelCase.
  Good: `ChapterPageData` with `public string $title`. Bad: the same `['title' => ...]` array in three controllers. Checked by: review.
- `#[TypeScript]` goes only on a type the frontend reads. After changing one, run `php artisan typescript:transform`; it writes `resources/js/types/generated.d.ts`, which is never edited by hand.
  Checked by: `bun run types:check`, review.
- An enum is for a closed set the code branches on: string-backed, singular name. A set extended by data is not an enum: locales and chapters are strings from `resources/data/book.json`.
  Good: `$this->book->hasChapter($chapter)`. Bad: `enum Locale`, `enum Chapter`. Checked by: review.

## Where a value lives

- No reader - delete it. Differs between deployments - `config/`. The list of chapters and locales - `resources/data/book.json`. Text for the reader - the frontend. Otherwise - code. Details: `reference/config.md`.
  Checked by: review.
- Config is read with `#[Config('file.key')]` in the constructor. `env()` is called only in `config/`.
  Good: `#[Config('app.url')] private string $baseUrl` in `Sitemap`. Bad: `config('app.url')` in a method. Checked by: `php-no-container-helpers` (PHPStan), Larastan.
- An Inertia page name or route name used once is a literal. A constant is for a value with two readers; a constant read only by its own class is `private`.
  Good: `Inertia::render('cover')`. Bad: `private const string PAGE = 'cover';` with a single `self::PAGE`. Checked by: review.
- PHP does not choose text for the reader: UI and chapter texts live in the frontend (`shared/i18n/ui`, `pages/<chapter>/content`). `__()` and `trans()` are allowed only under `Http/`.
  Good: the server sends `locale`, the client picks the string. Bad: a chapter title assembled in a controller. Checked by: `php-no-translation-helpers` (PHPStan).

## Errors

- `abort()`, `abort_if()` and `abort_unless()` are used only under `Http/`, always with a status code. Elsewhere a failure is an exception: one class per kind of failure, no suffix.
  Good: `abort_unless($this->book->hasChapter($chapter), 404)` in a controller; `throw new BookFileMissing($path)` in `app/Book`. Bad: `abort(404)` in `Book`; one `BookException` for everything. Checked by: `php-no-abort-outside-http` (PHPStan).

## Tests

- Tests are Pest. A test name is an English sentence about behaviour: `it('answers 404 for an unknown chapter and an unknown locale')`. Feature tests request real URLs and assert with `assertInertia`; datasets (`->with([...])`) cover every locale and chapter.
  Good: `RoutesTest` with one case per locale. Bad: a test that calls a controller method directly. Checked by: review.
- A new chapter or locale is added to the datasets in `tests/Feature/RoutesTest.php`; the lists there are literal on purpose.
- `tests/Unit/ArchTest.php` holds class-level invariants (strict types, `final`, no debug functions). How to add one: the `tooling` skill.

## PHPStan disallowed calls

All entries of `tooling/phpstan/disallowed.neon`. Several guard code the book does not have yet (database, HTTP client, encryption) and apply from the first such file.

| Id | Banned | Allowed in | Use instead |
| --- | --- | --- | --- |
| `php-no-container-helpers` | `app()`, `resolve()`, `config()` | `routes/` | constructor injection, `#[Config]` |
| `php-no-abort-outside-http` | `abort()`, `abort_if()`, `abort_unless()` | `*/Http/*` | a domain exception |
| `php-no-translation-helpers` | `__()`, `trans()` | `*/Http/*`, `*/Notifications/*` | text in the frontend |
| `php-no-debug-helpers` | `dd()`, `ddd()`, `dump()` | nowhere | remove |
| `php-no-request-validate` | `Request::validate()` | nowhere | a Data object |
| `php-no-route-defaults` | `Route::defaults()`, `Route::setDefaults()` | nowhere | a route parameter or a controller dependency |
| `php-no-raw-sql` | query builder, `DB::table()`, `whereRaw()`, `orderByRaw()`, `selectRaw()` | `database/migrations` | Eloquent |
| `php-no-first-or-new` | `firstOrNew()` | nowhere | `firstOrCreate()`, `updateOrCreate()` |
| `php-no-crypt-facade` | `Crypt::encryptString()`, `Crypt::decryptString()` | nowhere | the `encrypted` cast |
| `php-http-exception-boundary` | HTTP client `ConnectionException`, `RequestException` | `*/Gateways/*`, `tests/` | catch in the gateway class, rethrow an own exception |
