<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Support\ArticleRegistry;
use App\Support\Seo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class ArticlesController extends Controller
{
    public function __construct(private readonly ArticleRegistry $registry)
    {
    }

    public function index(): Response
    {
        return Inertia::render('Web/Articles')
            ->withViewData('seo', Seo::articleIndex($this->registry->all()));
    }

    public function show(Request $request, string $slug): Response|HttpResponse
    {
        $article = $this->registry->find($slug);
        if ($article === null) {
            return (new NotFoundController())($request);
        }

        return Inertia::render(ArticleRegistry::component($slug))
            ->withViewData('seo', Seo::article($article));
    }
}
