<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Support\ArticleRegistry;
use App\Support\Seo;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(ArticleRegistry $registry): Response
    {
        $articles = $registry->all();
        $latest = max(array_map(fn (array $article): string => $article['updated'], $articles) ?: [date('Y-m-d')]);

        $urls = [
            ['loc' => Seo::url('/'), 'lastmod' => $latest],
            ['loc' => Seo::url('articles'), 'lastmod' => $latest],
        ];
        foreach ($articles as $article) {
            $urls[] = ['loc' => Seo::url('articles/' . $article['slug']), 'lastmod' => $article['updated']];
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
            . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($urls as $url) {
            $xml .= '  <url><loc>' . e($url['loc']) . '</loc><lastmod>' . e($url['lastmod']) . "</lastmod></url>\n";
        }
        $xml .= "</urlset>\n";

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
