<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="google-site-verification" content="ogE7nIzUAEGnSsw3YDTeyfaemBHdxn4X2f555Wq3cUQ" />

        @php
            /** @var \App\Support\Seo $seo */
            $seo = $seo ?? \App\Support\Seo::top();
            $documentTitle = \App\Support\Seo::documentTitle($seo->title);
        @endphp
        <title inertia>{{ $documentTitle }}</title>
        <meta name="description" content="{{ $seo->description }}">
        @unless ($seo->indexable)
        <meta name="robots" content="noindex, follow">
        @else
        <link rel="canonical" href="{{ $seo->canonical() }}">
        @endunless
        <link rel="icon" href="/favicon.ico">
        <link rel="apple-touch-icon" href="/favicon.ico">
        <link rel="sitemap" type="application/xml" href="/sitemap.xml">
        <meta property="og:title" content="{{ $documentTitle }}">
        <meta property="og:description" content="{{ $seo->description }}">
        <meta property="og:type" content="{{ $seo->type }}">
        <meta property="og:url" content="{{ $seo->canonical() }}">
        <meta property="og:image" content="{{ $seo->imageUrl() }}">
        <meta property="og:site_name" content="{{ \App\Support\Seo::SITE_NAME }}">
        <meta property="og:locale" content="ja_JP">
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ $documentTitle }}">
        <meta name="twitter:description" content="{{ $seo->description }}">
        <meta name="twitter:image" content="{{ $seo->imageUrl() }}">
        @if ($seo->jsonLd)
        <script type="application/ld+json">{!! json_encode($seo->jsonLd, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
        @endif

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}/index.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
