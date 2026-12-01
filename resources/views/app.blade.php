<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" dir="{{ app(\App\Book\Book::class)->isRightToLeft(app()->getLocale()) ? 'rtl' : 'ltr' }}">
    <head>
        <meta charset="utf-8">

        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">

        <link rel="icon" href="/favicon.svg" type="image/svg+xml">

        <meta name="theme-color" content="#FBF9F4">

        @fonts
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])

        <x-inertia::head />
    </head>

    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
