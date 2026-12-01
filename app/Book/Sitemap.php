<?php

declare(strict_types=1);

namespace App\Book;

use Illuminate\Container\Attributes\Config;
use XMLWriter;

final readonly class Sitemap
{
    public function __construct(
        private Book $book,
        #[Config('app.url')]
        private string $baseUrl,
    ) {}

    public function render(): string
    {
        $base = rtrim($this->baseUrl, '/');
        $xml = new XMLWriter;
        $xml->openMemory();
        $xml->setIndent(true);
        $xml->startDocument('1.0', 'UTF-8');
        $xml->startElement('urlset');
        $xml->writeAttribute('xmlns', 'http://www.sitemaps.org/schemas/sitemap/0.9');
        $xml->writeAttribute('xmlns:xhtml', 'http://www.w3.org/1999/xhtml');

        foreach ($this->book->pages() as $page) {
            foreach ($this->book->locales() as $locale) {
                $xml->startElement('url');
                $xml->writeElement('loc', sprintf('%s%s', $base, $this->book->localizedPath($locale, $page)));

                foreach ($this->book->locales() as $other) {
                    $xml->startElement('xhtml:link');
                    $xml->writeAttribute('rel', 'alternate');
                    $xml->writeAttribute('hreflang', $other);
                    $xml->writeAttribute('href', sprintf('%s%s', $base, $this->book->localizedPath($other, $page)));
                    $xml->endElement();
                }

                $xml->endElement();
            }
        }

        $xml->endElement();

        return $xml->outputMemory();
    }

    public function robots(): string
    {
        return sprintf("User-agent: *\nDisallow:\n\nSitemap: %s/sitemap.xml\n", rtrim($this->baseUrl, '/'));
    }
}
