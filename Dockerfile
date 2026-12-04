# Runs the book with server-side rendering on http://localhost:8000.
# Development stays native (see AGENTS.md); this image is for reading the book locally.
FROM oven/bun:1.3 AS bun

FROM php:8.5-cli

RUN apt-get update \
    && apt-get install -y --no-install-recommends unzip libicu-dev \
    && docker-php-ext-install intl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

WORKDIR /app

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --no-interaction --prefer-dist

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --ignore-scripts

COPY . .
RUN composer dump-autoload --optimize --no-dev \
    && cp .env.example .env \
    && php artisan key:generate --no-interaction \
    && bun run build

ENV PHP_CLI_SERVER_WORKERS=4
EXPOSE 8000

CMD ["docker/start.sh"]
