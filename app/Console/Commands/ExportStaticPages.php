<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Book\Book;
use App\Book\Sitemap;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Http\Request;

#[Signature('qubit:export {--path= : Output directory, defaults to public/static}')]
#[Description('Prerender every book page to static HTML for hosting without Node')]
final class ExportStaticPages extends Command
{
    public function handle(Book $book, Sitemap $sitemap, Kernel $kernel, Filesystem $files): int
    {
        $root = $this->outputRoot();
        $failed = 0;

        foreach ($book->paths() as $path) {
            $response = $kernel->handle(Request::create($path));

            if (! $response->isSuccessful()) {
                $this->error(sprintf('%s: %d', $path, $response->getStatusCode()));
                $failed++;

                continue;
            }

            $target = sprintf('%s/%s/index.html', $root, trim($path, '/'));
            $files->ensureDirectoryExists(dirname($target));
            $files->put($target, (string) $response->getContent());
            $this->info($path);
        }

        $files->put(sprintf('%s/sitemap.xml', $root), $sitemap->render());
        $files->put(sprintf('%s/robots.txt', $root), $sitemap->robots());

        return $failed === 0 ? self::SUCCESS : self::FAILURE;
    }

    private function outputRoot(): string
    {
        $option = $this->option('path');

        return rtrim(is_string($option) && $option !== '' ? $option : public_path('static'), '/');
    }
}
