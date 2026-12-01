# Naming

One row per kind of name. Precedents: Laravel, Spatie, PER-CS, PSR-4. Rows with invented examples describe kinds the app does not have yet.

| Kind | Rule | Good | Bad |
| --- | --- | --- | --- |
| Domain directory | singular domain noun; names a concept, not a collection | `app/Book` | `app/Books`, `app/Utils`, `app/Helpers` |
| Domain class | a noun for the thing, not an action or a "service" role | `Book`, `Sitemap` | `BookService`, `SitemapHelper` |
| Controller | REST verb `Show`, `Store`, `Update`, `Destroy` + route resource; invokable | `ShowCover`, `ShowChapter`, `ShowSitemap` | `ChapterController`, `GetChapter` |
| Middleware | imperative verb phrase | `SetBookLocale`, `HandleInertiaRequests` | `BookLocale`, `LocaleMiddleware` |
| Command | verb + object, no suffix; signature `qubit:<verb>` | `ExportStaticPages` -> `qubit:export` | `ExportCommand`, `export-pages` |
| Package extension point | a role noun with the suffix the package expects | `PublicPageProfile` | `CacheSettings` |
| Data | `<Page>PageData`, `<Endpoint>InputData`, `<Noun>Data` | `ChapterPageData` | `ChapterProps`, `PageData` |
| Enum | singular; case in PascalCase, value in snake_case | `Direction::RightToLeft = 'right_to_left'` | `Directions`, `RIGHT_TO_LEFT` |
| Exception | the failure, no suffix | `BookFileMissing` | `BookFileMissingException` |
| Interface | a role noun, no suffix; implementation is `<Qualifier><Role>` | `Renderer` -> `StaticRenderer` | `RendererInterface`, `RendererImpl` |
| Route URI | kebab-case, no verb; the locale is the first segment, the default locale has none | `/qubit`, `/en/qubit`, `/sitemap.xml` | `/ru/qubit`, `/showChapter` |
| Route name | the kind of page; `localized.` prefix for translations | `cover`, `chapter`, `localized.chapter`, `sitemap` | `chapter.show.en` |
| Route parameter | singular, scalar value | `{chapter}`, `{locale}` | `{id}`, `{chapters}` |
| Inertia component | the page directory in `resources/js/pages`; a chapter is its slug from `book.json` | `cover`, `qubit` | `Cover`, `chapters/qubit` |
| Config file | lower case, equals the top-level key | `responsecache.php`, `qubit.php` | `qubitSettings.php` |
| Config key | snake_case, nested by meaning | `responsecache.cache.lifetime_in_seconds` | `responsecache.cacheLifetime` |
| Environment variable | `UPPER_SNAKE` with the owner's prefix; framework and package names keep theirs | `QUBIT_RENDER_MODE`, `APP_URL` | `RENDER_MODE` |
| Test name | an English sentence about behaviour, completing `it ...` or stating an `arch` invariant | `it('shows a chapter at its address')` | `it('test1')`, `it('ShowChapter::__invoke')` |

Checked by: review.

## Notes

- A directory that names a layer, not a concept (`Http`, `Console`, `Providers`, `Exceptions`), is exempt from the singular rule.
- A constructor property is the injected class name in camelCase (`Book $book`, `Sitemap $sitemap`) or a short role word (`string $baseUrl`).
- One word per concept: `chapter`, `locale`, `page` (a book page: the cover or a chapter), `cover`. Check a new word against the contents in `docs/rethink/BOOK.md` before it enters the code.
