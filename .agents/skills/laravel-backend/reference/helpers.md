# Framework helpers instead of hand-written code

Look for a framework helper first. Replace only when the result, keys, Unicode handling and side effects stay the same: the tables list tasks and fitting APIs, not mechanical equivalences. Plain PHP that is already one clear call (`in_array($x, $list, true)`, `array_map`, `array_slice`, `rtrim`) stays as it is.

## Arrays and collections

| Hand-written | Helper |
| --- | --- |
| `foreach` with `break` to find the first match | `Arr::first($items, fn ($item) => ...)` |
| `foreach` that accumulates `$result[] = ...` | `array_map(...)` or `collect($items)->map(...)->all()` |
| `foreach` with a `continue` condition and accumulation | `Arr::where($items, fn ($item) => ...)`, plus `array_values` if needed |
| drop only `null`, keep keys | `Arr::whereNotNull($items)` |
| `array_map(fn ($case) => $case->value, $enum::cases())` | `Arr::pluck($enum::cases(), 'value')` |
| `isset($a['x']['y']) ? $a['x']['y'] : null` | `Arr::get($a, 'x.y')` or `data_get($a, 'x.y')` |
| building a key => value array in a loop | `Arr::mapWithKeys($items, fn ($item) => [$item->key => $item->value])` |
| keeping or dropping keys | `Arr::only($payload, ['a', 'b'])`, `Arr::except(...)` |
| `count($items) > 0 ? $items[0] : null` | `Arr::first($items)` |
| `Arr::first($items, $callback) ?? $default` | `Arr::first($items, $callback, $default)` |

## Strings and URLs

| Hand-written | Helper |
| --- | --- |
| `$url.'?a='.$b`, `parse_url` with `http_build_query` | `Uri::of($url)->withQuery(['a' => $b])->value()` |
| `substr` with a length check and an ellipsis | `Str::limit($text, 120)` |
| `$value === null \|\| $value === ''` | `blank($value)`; the opposite is `filled($value)` |
| `str_starts_with` over a list of prefixes | `Str::startsWith($value, ['a', 'b'])` |
| `substr($value, strlen($prefix))` after `str_starts_with` | `Str::chopStart($value, $prefix)` |
| `preg_match($pattern, $value) === 1` | `Str::isMatch($pattern, $value)` |
| `filter_var(..., FILTER_VALIDATE_URL)` | `Str::isUrl($url, ['http', 'https'])` |

## Files and responses

| Hand-written | Helper |
| --- | --- |
| `mkdir` with a check, then `file_put_contents` | `Filesystem::ensureDirectoryExists()` and `Filesystem::put()` (see `ExportStaticPages`) |
| `json_decode(file_get_contents($path), true)` without flags | `json_decode(..., flags: JSON_THROW_ON_ERROR)` (see `Book::fromFile()`) or `Filesystem::json($path)` |
| a response with manual `header()` calls | `response($body, 200, ['Content-Type' => ...])` (see `ShowSitemap`) |
| building XML by string concatenation | `XMLWriter` (see `Sitemap::render()`) |
