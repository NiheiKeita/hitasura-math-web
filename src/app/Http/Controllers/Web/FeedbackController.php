<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use App\Support\Seo;
use Inertia\Inertia;
use Inertia\Response;

class FeedbackController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Web/Feedback', [
            'categories' => Feedback::CATEGORIES,
            'platforms' => Feedback::PLATFORMS,
        ])->withViewData('seo', Seo::feedback());
    }
}
