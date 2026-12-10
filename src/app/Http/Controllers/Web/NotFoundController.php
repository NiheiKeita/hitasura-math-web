<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Support\Seo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class NotFoundController extends Controller
{
    /**
     * 存在しない URL をトップへリダイレクトすると、検索エンジンからは「ソフト 404」と見なされる。
     * 404 を返したうえで、記事一覧への導線を出す。
     */
    public function __invoke(Request $request): Response
    {
        return Inertia::render('Web/NotFound')
            ->withViewData('seo', Seo::notFound())
            ->toResponse($request)
            ->setStatusCode(404);
    }
}
