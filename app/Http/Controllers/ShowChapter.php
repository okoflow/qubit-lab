<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Book\Book;
use Inertia\Inertia;
use Inertia\Response;

final readonly class ShowChapter
{
    public function __construct(private Book $book) {}

    public function __invoke(string $chapter): Response
    {
        abort_unless($this->book->hasChapter($chapter), 404);

        return Inertia::render($chapter);
    }
}
