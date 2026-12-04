#!/bin/sh
# The SSR server renders the chapter text into the HTML; Laravel serves the pages.
set -e

php artisan inertia:start-ssr --runtime=bun &
exec php artisan serve --host=0.0.0.0 --port=8000 --no-reload
