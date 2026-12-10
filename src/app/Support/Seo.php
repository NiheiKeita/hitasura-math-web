<?php

namespace App\Support;

/**
 * 初回の HTML（app.blade.php）に出す title / description / canonical / 構造化データ。
 * クローラーや SNS は JavaScript 実行前の HTML を読むことがあるため、サーバー側で出す。
 *
 * @phpstan-import-type ArticleData from ArticleRegistry
 */
class Seo
{
    public const SITE_NAME = 'ひたすら数学';

    /**
     * @param array<string, mixed>|null $jsonLd
     */
    public function __construct(
        public readonly string $title,
        public readonly string $description,
        public readonly string $path,
        public readonly string $type = 'website',
        public readonly bool $indexable = true,
        public readonly ?array $jsonLd = null,
    ) {
    }

    public static function baseUrl(): string
    {
        $url = config('app.canonical_url');

        return rtrim(is_string($url) ? $url : '', '/');
    }

    public static function url(string $path): string
    {
        return self::baseUrl() . '/' . ltrim($path, '/');
    }

    /** クライアント側（app.tsx の title コールバック）と同じ規則で、サイト名を末尾に付ける。 */
    public static function documentTitle(string $title): string
    {
        return str_contains($title, self::SITE_NAME) ? $title : $title . '｜' . self::SITE_NAME;
    }

    public function canonical(): string
    {
        return self::url($this->path);
    }

    public function imageUrl(): string
    {
        return self::url('images/logo.png');
    }

    public static function top(): self
    {
        return new self(
            'ひたすら数学 | タップで解く数学アプリ',
            '因数分解・素因数分解・最大公約数・最小公倍数・微分積分まで反復できるタップ式の数学ゲームと、中学・高校数学のつまずきを図で解く学習記事。',
            '/',
            jsonLd: [
                '@context' => 'https://schema.org',
                '@type' => 'WebSite',
                'name' => self::SITE_NAME,
                'alternateName' => 'Hitasura Math',
                'url' => self::url('/'),
                'inLanguage' => 'ja',
            ],
        );
    }

    /** @param array<string, ArticleData> $articles */
    public static function articleIndex(array $articles): self
    {
        $items = [];
        foreach (array_values($articles) as $index => $article) {
            $items[] = [
                '@type' => 'ListItem',
                'position' => $index + 1,
                'url' => self::url('articles/' . $article['slug']),
                'name' => $article['headline'],
            ];
        }

        return new self(
            '中学・高校数学の「わからない」を図で解く',
            '移項・文章題・一次関数・平方根から、二次関数・三角比・確率・数列・微積分まで。中学生・高校生の具体的なつまずきを、図解と解説つき練習問題でほどく数学の学習サイトです。',
            '/articles',
            jsonLd: [
                '@context' => 'https://schema.org',
                '@graph' => [
                    [
                        '@type' => 'CollectionPage',
                        'name' => '数学の記事一覧',
                        'url' => self::url('articles'),
                        'inLanguage' => 'ja',
                        'mainEntity' => ['@type' => 'ItemList', 'itemListElement' => $items],
                    ],
                    self::breadcrumbs([['ひたすら数学', '/'], ['数学の記事', '/articles']]),
                ],
            ],
        );
    }

    /** @param ArticleData $article */
    public static function article(array $article): self
    {
        $path = '/articles/' . $article['slug'];
        $organization = [
            '@type' => 'Organization',
            'name' => self::SITE_NAME,
            'url' => self::url('/'),
            'logo' => ['@type' => 'ImageObject', 'url' => self::url('images/logo.png')],
        ];

        return new self(
            $article['headline'],
            $article['description'],
            $path,
            type: 'article',
            jsonLd: [
                '@context' => 'https://schema.org',
                '@graph' => [
                    [
                        '@type' => 'Article',
                        'headline' => mb_strimwidth($article['headline'], 0, 110, '…'),
                        'description' => $article['description'],
                        'url' => self::url($path),
                        'mainEntityOfPage' => self::url($path),
                        'image' => self::url('images/logo.png'),
                        'datePublished' => $article['published'],
                        'dateModified' => $article['updated'],
                        'inLanguage' => 'ja',
                        'keywords' => implode(', ', $article['keywords']),
                        'about' => $article['topic'],
                        'educationalLevel' => $article['grade'],
                        'author' => $organization,
                        'publisher' => $organization,
                    ],
                    self::breadcrumbs([
                        ['ひたすら数学', '/'],
                        ['数学の記事', '/articles'],
                        [$article['subtitle'], $path],
                    ]),
                ],
            ],
        );
    }

    public static function feedback(): self
    {
        return new self(
            'お問い合わせ・ご意見',
            'ひたすら数学へのご意見・ご要望・不具合のご報告はこちらから送れます。',
            '/feedback',
        );
    }

    public static function notFound(): self
    {
        return new self(
            'ページが見つかりません',
            'お探しのページは見つかりませんでした。数学の記事一覧から探してみてください。',
            '/articles',
            indexable: false,
        );
    }

    /**
     * @param list<array{string, string}> $trail
     * @return array<string, mixed>
     */
    private static function breadcrumbs(array $trail): array
    {
        $items = [];
        foreach ($trail as $index => [$name, $path]) {
            $items[] = [
                '@type' => 'ListItem',
                'position' => $index + 1,
                'name' => $name,
                'item' => self::url($path),
            ];
        }

        return ['@type' => 'BreadcrumbList', 'itemListElement' => $items];
    }
}
