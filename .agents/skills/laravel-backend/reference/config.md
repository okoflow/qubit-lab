# Where a value lives and config files

Rules for `config/`, constants and book data.

## Questions

Ask in order; the first "yes" decides the place.

1. **Does nothing read it?** Delete it. A key read by a third-party package stays in `config/`.
2. **Can it legitimately differ between deployments?** Site URL, render mode, cache lifetime, a secret - `config/`, from `env()` with a cast.
3. **Is it the composition of the book?** Open chapters and locales - `resources/data/book.json`. `Book::fromFile()` reads it once per process; the server derives routes, the sitemap and the export list from it, the client derives the contents.
4. **Is it text for the reader?** UI text - `resources/js/shared/i18n/ui/<locale>.ts`; chapter text - `resources/js/pages/<chapter>/content/<locale>.ts`. PHP stores no text.
5. **Otherwise it is code.** One value next to its one reader is a class constant or a literal. A closed set the code branches on is an enum.

| Value | Place |
| --- | --- |
| site URL | `config/app.php` (`APP_URL`) |
| response cache switch and lifetime | `config/responsecache.php` (`QUBIT_RENDER_MODE`, `QUBIT_RENDER_TTL`) |
| chapters and locales | `resources/data/book.json` |
| titles, labels, chapter text | frontend |
| right-to-left locales | code next to the reader: `Book::isRightToLeft()` |

Checked by: review.

## File shape

- One file per concern; the file name equals its top-level key (`naming.md`).
  Good: `responsecache.php` for the response cache. Bad: `settings.php` with rendering, cache and URLs. Checked by: review.
- Keys are grouped by meaning with a blank line between groups.
  Checked by: review.
- A file only assembles values: `env()`, a type cast, `?: null`, `sprintf`. No closures or logic: `config:cache` must be able to serialize the result.
  Good: `'lifetime_in_seconds' => (int) env('QUBIT_RENDER_TTL', 86400)`. Bad: a closure with a rule inside the file. Checked by: review.
- An empty environment variable arrives as `''`, and the second argument of `env()` does not replace it. A value that must not be empty is cast or normalized in the config file, not at the reader.
  Good: `(int) env('QUBIT_RENDER_TTL', 86400)`, `env('RESPONSE_CACHE_TAG') ?: null`. Bad: `if ($this->tag === '')` in a class. Checked by: review (`hyg-env` in the tooling skill's `reference/hygiene.md`).
- A package config is published only to change it; do not add a file that repeats the package default.
  Checked by: review.

## Reading

- Config is read with `#[Config('file.key')]` on a constructor parameter. `config()` is banned outside `routes/`.
  Good: `#[Config('app.url')] private readonly string $appUrl` in `HandleInertiaRequests`. Bad: `config('app.url')` in a method. Checked by: `php-no-container-helpers` (PHPStan), Larastan.
- In a test, config is changed through the container: `$this->app->make('config')->set('app.url', 'https://book.test')`.
- A new environment variable is added to `.env.example`, named `QUBIT_*` when the book owns it.
  Checked by: review (`hyg-env`).
