<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

it('shows the cover with the table of contents', function (): void {
    $this->get('/')->assertOk()->assertInertia(fn (AssertableInertia $page): AssertableInertia => $page
        ->component('cover')
        ->where('locale', 'en'));
});

it('shows a chapter at its URL', function (string $chapter): void {
    $this->get(sprintf('/%s', $chapter))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page): AssertableInertia => $page->component($chapter));
})->with(['why', 'qubit', 'measure', 'gates']);

it('shows a translation under the locale prefix', function (string $locale, string $direction): void {
    $this->get(sprintf('/%s', $locale))
        ->assertOk()
        ->assertSee(sprintf('lang="%s" dir="%s"', $locale, $direction), false)
        ->assertInertia(fn (AssertableInertia $page): AssertableInertia => $page
            ->component('cover')
            ->where('locale', $locale));

    $this->get(sprintf('/%s/qubit', $locale))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page): AssertableInertia => $page
            ->component('qubit')
            ->where('locale', $locale));
})->with([
    ['ru', 'ltr'],
    ['ko', 'ltr'],
    ['he', 'rtl'],
]);

it('redirects old English addresses with a prefix to the unprefixed ones', function (string $from, string $to): void {
    $this->get($from)->assertMovedPermanently()->assertRedirect($to);
})->with([
    ['/en', '/'],
    ['/en/qubit', '/qubit'],
]);

it('responds 404 to an unknown chapter and an unknown locale', function (string $uri): void {
    $this->get($uri)->assertNotFound();
})->with(['/nope', '/m1/switch/0', '/preview', '/fr/qubit', '/ru/nope']);

it('serves a sitemap with every page and its translations', function (): void {
    $this->app->make('config')->set('app.url', 'https://book.test');

    $this->get('/sitemap.xml')
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
        ->assertSee('<loc>https://book.test/</loc>', false)
        ->assertSee('<loc>https://book.test/he/gates</loc>', false)
        ->assertSee('hreflang="ko" href="https://book.test/ko/qubit"', false);
});

it('shares the site URL for absolute preview links', function (): void {
    $this->app->make('config')->set('app.url', 'https://book.test');

    $this->get('/ru/qubit')->assertInertia(fn (AssertableInertia $page): AssertableInertia => $page
        ->where('appUrl', 'https://book.test'));
});
