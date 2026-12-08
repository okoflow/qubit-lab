# Layout and exemplar files

```text
app/
  Book/                   book logic: Book (locales, chapters, paths), Sitemap (sitemap.xml, robots.txt)
  <Domain>/               a new domain concept; inside, as needed: Data/, Enums/, Exceptions/
  Http/Controllers/       invokable, no suffix: ShowCover, ShowChapter, ShowSitemap
  Http/Middleware/        SetBookLocale, HandleInertiaRequests
  Http/Cache/             response cache profile: PublicPageProfile
  Console/Commands/       ExportStaticPages (qubit:export)
  Providers/              AppServiceProvider (Book singleton), TypeScriptTransformerServiceProvider
bootstrap/app.php         routing, order of the web middleware group
bootstrap/providers.php   provider list
config/                   one file per concern
tooling/phpstan, tooling/rector, tooling/ast-grep   check configs (tooling skill)
resources/data/book.json  open chapters and locales; the first locale is the default one
resources/views/app.blade.php   the only Blade view: <html lang dir>, Vite entry, Inertia head and app
resources/js/             frontend (frontend-fsd skill); types/generated.d.ts is generated from PHP
routes/web.php            pages, locale prefixes, sitemap
tests/Unit/ArchTest.php   arch tests: strict types, final classes, no debug functions
tests/Feature/            RoutesTest (pages, locales, 404, sitemap), ExportTest (static export, cache profile)
```

The book has no database, models, queues or external providers: there is no `database/` directory, and reader progress is kept by the browser. When one of these appears, its rule is added to `SKILL.md` together with the first code.

## Exemplars

Each kind has a working file that already passes Pint, PHPStan, Rector, ast-grep and the arch tests. A new class copies its shape.

| Kind | Exemplar | What it shows |
| --- | --- | --- |
| page controller | `app/Http/Controllers/ShowChapter.php` | invokable `final readonly`, constructor dependency, 404 for an unknown chapter, `Inertia::render` |
| page without data | `app/Http/Controllers/ShowCover.php` | the smallest controller; used instead of `Route::inertia` |
| non-HTML response | `app/Http/Controllers/ShowSitemap.php` | a thin call to a domain class and `response()` with a content type |
| domain class | `app/Book/Book.php`, `app/Book/Sitemap.php` | named constructor from a file, generics in PHPDoc, `#[Config]` in the constructor, `sprintf` |
| middleware | `app/Http/Middleware/SetBookLocale.php` | one read of the route parameter, one `is_string` check |
| Inertia shared props | `app/Http/Middleware/HandleInertiaRequests.php` | `#[Override]`, `#[Config]`, only props every page needs |
| command | `app/Console/Commands/ExportStaticPages.php` | `#[Signature]` and `#[Description]` attributes, dependencies as `handle()` arguments, exit code |
| provider | `app/Providers/AppServiceProvider.php` | singleton for a data source |
| routes | `routes/web.php` | pages declared once for the default locale and the translations |
| tests | `tests/Feature/RoutesTest.php`, `tests/Unit/ArchTest.php` | `assertInertia` per locale through datasets, arch rules |
