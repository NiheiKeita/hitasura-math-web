<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Web\DashboardController;
use App\Http\Controllers\Web\FeedbackController as WebFeedbackController;
use App\Http\Controllers\Web\ArticlesController;
use App\Http\Controllers\Web\NotFoundController;
use App\Http\Controllers\Web\SitemapController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::group(['middleware' => 'basicauth'], function () {
    Route::get('/', [DashboardController::class, 'index'])->name('web.top');
    Route::get('feedback', [WebFeedbackController::class, 'index'])->name('web.feedback');
    Route::get('articles', [ArticlesController::class, 'index'])->name('web.articles');
    Route::get('articles/{slug}', [ArticlesController::class, 'show'])
        ->where('slug', '[a-z0-9-]+')
        ->name('web.articles.show');
    Route::get('sitemap.xml', SitemapController::class)->name('web.sitemap');

    Route::fallback(NotFoundController::class);
});
