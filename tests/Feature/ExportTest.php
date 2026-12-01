<?php

declare(strict_types=1);

use App\Book\Book;
use App\Http\Cache\PublicPageProfile;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Http\Request;

it('prerenders every book page into a directory', function (): void {
    $directory = sprintf('%s/qubit-export-%s', sys_get_temp_dir(), uniqid());

    $code = $this->app->make(Kernel::class)->call('qubit:export', ['--path' => $directory]);

    expect($code)->toBe(0);

    $book = $this->app->make(Book::class);

    foreach ($book->paths() as $path) {
        expect(sprintf('%s/%s/index.html', $directory, trim($path, '/')))->toBeFile();
    }

    expect(sprintf('%s/sitemap.xml', $directory))->toBeFile()
        ->and(sprintf('%s/robots.txt', $directory))->toBeFile();
});

it('does not cache Inertia requests', function (): void {
    $request = Request::create('/qubit');
    $request->headers->set('X-Inertia', 'true');

    expect((new PublicPageProfile)->shouldCacheRequest($request))->toBeFalse();
});
