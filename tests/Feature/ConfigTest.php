<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Artisan;

it('caches the configuration', function (): void {
    expect(Artisan::call('config:cache'))->toBe(0);
})->after(fn (): int => Artisan::call('config:clear'));
