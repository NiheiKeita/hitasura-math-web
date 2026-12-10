<?php

namespace Tests\Feature;

use App\Support\ArticleRegistry;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ArticlePagesTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config([
            'app.is_basicauth' => false,
            'app.key' => 'base64:' . base64_encode(str_repeat('a', 32)),
            'app.canonical_url' => 'https://hitasura-math.qboad.com',
        ]);
        $this->withoutVite();
    }

    /** @return array<string, array{string}> */
    public static function articleSlugs(): array
    {
        $registry = new ArticleRegistry(__DIR__ . '/../../resources/data/articles.json');
        $slugs = [];
        foreach (array_keys($registry->all()) as $slug) {
            $slugs[$slug] = [$slug];
        }

        return $slugs;
    }

    public function test_index_renders_with_collection_meta(): void
    {
        $this->get('/articles')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Web/Articles', false))
            ->assertSee('<link rel="canonical" href="https://hitasura-math.qboad.com/articles">', false)
            ->assertSee('"@type":"CollectionPage"', false);
    }

    #[DataProvider('articleSlugs')]
    public function test_article_renders_its_page_with_server_side_meta(string $slug): void
    {
        $component = ArticleRegistry::component($slug);
        $this->assertFileExists(resource_path('js/Pages/' . $component . '/index.tsx'));

        $article = app(ArticleRegistry::class)->find($slug);
        $this->assertNotNull($article);

        $this->get('/articles/' . $slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component($component, false))
            ->assertSee('<meta name="description" content="' . e($article['description']) . '">', false)
            ->assertSee('<link rel="canonical" href="https://hitasura-math.qboad.com/articles/' . $slug . '">', false)
            ->assertSee('"@type":"Article"', false)
            ->assertSee('"@type":"BreadcrumbList"', false);
    }

    public function test_registry_entries_have_required_fields(): void
    {
        foreach (app(ArticleRegistry::class)->all() as $slug => $article) {
            $this->assertMatchesRegularExpression('/^[a-z0-9-]+$/', $slug);
            $this->assertNotSame('', $article['headline'], $slug);
            $this->assertMatchesRegularExpression('/^\d{4}-\d{2}-\d{2}$/', $article['published'], $slug);
            $this->assertMatchesRegularExpression('/^\d{4}-\d{2}-\d{2}$/', $article['updated'], $slug);
            $this->assertGreaterThanOrEqual(50, mb_strlen($article['description']), $slug . ' description is too short');
        }
    }

    public function test_internal_article_links_point_to_registered_articles(): void
    {
        $registry = app(ArticleRegistry::class);
        $files = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator(resource_path('js')));
        foreach ($files as $file) {
            if (!$file->isFile() || !in_array($file->getExtension(), ['ts', 'tsx'], true)) {
                continue;
            }
            $source = (string) file_get_contents($file->getPathname());
            preg_match_all('#(?<!images)/articles/([a-z0-9-]+)#', $source, $matches);
            foreach (array_unique($matches[1]) as $slug) {
                $this->assertNotNull(
                    $registry->find($slug),
                    sprintf('%s links to unknown article "%s"', $file->getFilename(), $slug),
                );
            }
        }
    }

    public function test_unknown_article_returns_404_with_noindex(): void
    {
        $this->get('/articles/no-such-article')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('Web/NotFound', false))
            ->assertSee('<meta name="robots" content="noindex, follow">', false);
    }

    public function test_unknown_path_returns_404_instead_of_redirect(): void
    {
        $this->get('/this/does/not/exist')->assertNotFound();
    }

    public function test_sitemap_lists_every_article(): void
    {
        $response = $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml; charset=UTF-8');

        foreach (array_keys(app(ArticleRegistry::class)->all()) as $slug) {
            $response->assertSee('<loc>https://hitasura-math.qboad.com/articles/' . $slug . '</loc>', false);
        }
    }
}
