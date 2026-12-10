<?php

namespace App\Support;

use Illuminate\Support\Str;

/**
 * resources/data/articles.json を読み、記事のルーティング・meta・sitemap に使う。
 * フロントエンドの記事一覧（resources/js/lib/articleCatalog.ts）も同じ JSON を読む。
 *
 * @phpstan-type ArticleData array{
 *     slug: string,
 *     title: string,
 *     headline: string,
 *     subtitle: string,
 *     description: string,
 *     badge: string,
 *     readTime: int|string,
 *     keywords: list<string>,
 *     grade: string,
 *     topic: string,
 *     listing: string,
 *     published: string,
 *     updated: string
 * }
 */
class ArticleRegistry
{
    /** @var array<string, ArticleData>|null */
    private ?array $articles = null;

    public function __construct(private readonly ?string $path = null)
    {
    }

    /** @return array<string, ArticleData> */
    public function all(): array
    {
        if ($this->articles === null) {
            $json = file_get_contents($this->path ?? resource_path('data/articles.json'));
            /** @var list<ArticleData> $decoded */
            $decoded = json_decode($json === false ? '[]' : $json, true, 512, JSON_THROW_ON_ERROR);
            $this->articles = [];
            foreach ($decoded as $article) {
                $this->articles[$article['slug']] = $article;
            }
        }

        return $this->articles;
    }

    /** @return ArticleData|null */
    public function find(string $slug): ?array
    {
        return $this->all()[$slug] ?? null;
    }

    public static function component(string $slug): string
    {
        return 'Web/Articles/' . Str::studly($slug);
    }
}
