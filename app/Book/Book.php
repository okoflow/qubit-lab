<?php

declare(strict_types=1);

namespace App\Book;

final readonly class Book
{
    /**
     * @param  list<string>  $locales  the first locale is the default one; its URLs have no prefix
     * @param  list<string>  $chapters
     */
    public function __construct(
        private array $locales,
        private array $chapters,
    ) {}

    public static function fromFile(string $path): self
    {
        /** @var array{locales: list<string>, chapters: list<string>} $data */
        $data = json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);

        return new self($data['locales'], $data['chapters']);
    }

    public function defaultLocale(): string
    {
        return $this->locales[0];
    }

    /**
     * @return list<string>
     */
    public function translations(): array
    {
        return array_slice($this->locales, 1);
    }

    public function isRightToLeft(string $locale): bool
    {
        return in_array($locale, ['he', 'ar', 'fa'], true);
    }

    /**
     * @return list<string>
     */
    public function pages(): array
    {
        return ['/', ...array_map(fn (string $chapter): string => sprintf('/%s', $chapter), $this->chapters)];
    }

    /**
     * @return list<string>
     */
    public function locales(): array
    {
        return $this->locales;
    }

    public function localizedPath(string $locale, string $page): string
    {
        if ($locale === $this->defaultLocale()) {
            return $page;
        }

        return $page === '/' ? sprintf('/%s', $locale) : sprintf('/%s%s', $locale, $page);
    }

    /**
     * @return list<string>
     */
    public function paths(): array
    {
        $paths = [];

        foreach ($this->locales as $locale) {
            foreach ($this->pages() as $page) {
                $paths[] = $this->localizedPath($locale, $page);
            }
        }

        return $paths;
    }

    public function hasChapter(string $chapter): bool
    {
        return in_array($chapter, $this->chapters, true);
    }
}
