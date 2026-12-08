<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Web\DashboardController;
use App\Http\Controllers\Web\FeedbackController as WebFeedbackController;
use App\Http\Controllers\Web\ArticlesController;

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
    Route::get('articles/negative-multiplication', [ArticlesController::class, 'negativeMultiplication'])
        ->name('web.articles.negative-multiplication');
    Route::get('articles/equation-transposition', [ArticlesController::class, 'equationTransposition'])
        ->name('web.articles.equation-transposition');
    Route::get('articles/simultaneous-equations', [ArticlesController::class, 'simultaneousEquations'])
        ->name('web.articles.simultaneous-equations');
    Route::get('articles/equation-word-problems', [ArticlesController::class, 'equationWordProblems'])
        ->name('web.articles.equation-word-problems');
    Route::get('articles/proportion-inverse', [ArticlesController::class, 'proportionInverse'])
        ->name('web.articles.proportion-inverse');
    Route::get('articles/linear-function-slope', [ArticlesController::class, 'linearFunctionSlope'])
        ->name('web.articles.linear-function-slope');
    Route::get('articles/linear-intersection', [ArticlesController::class, 'linearIntersection'])
        ->name('web.articles.linear-intersection');
    Route::get('articles/square-roots', [ArticlesController::class, 'squareRoots'])
        ->name('web.articles.square-roots');
    Route::get('articles/pythagorean-theorem', [ArticlesController::class, 'pythagoreanTheorem'])
        ->name('web.articles.pythagorean-theorem');
    Route::get('articles/similarity-ratio', [ArticlesController::class, 'similarityRatio'])
        ->name('web.articles.similarity-ratio');
    Route::get('articles/circle-angles', [ArticlesController::class, 'circleAngles'])
        ->name('web.articles.circle-angles');
    Route::get('articles/probability-basics', [ArticlesController::class, 'probabilityBasics'])
        ->name('web.articles.probability-basics');
    Route::get('articles/completing-square', [ArticlesController::class, 'completingSquare'])
        ->name('web.articles.completing-square');
    Route::get('articles/quadratic-max-min', [ArticlesController::class, 'quadraticMaxMin'])
        ->name('web.articles.quadratic-max-min');
    Route::get('articles/quadratic-discriminant', [ArticlesController::class, 'quadraticDiscriminant'])
        ->name('web.articles.quadratic-discriminant');
    Route::get('articles/inequality-sign', [ArticlesController::class, 'inequalitySign'])
        ->name('web.articles.inequality-sign');
    Route::get('articles/trigonometric-ratios', [ArticlesController::class, 'trigonometricRatios'])
        ->name('web.articles.trigonometric-ratios');
    Route::get('articles/unit-circle', [ArticlesController::class, 'unitCircle'])
        ->name('web.articles.unit-circle');
    Route::get('articles/exponent-laws', [ArticlesController::class, 'exponentLaws'])
        ->name('web.articles.exponent-laws');
    Route::get('articles/logarithms', [ArticlesController::class, 'logarithms'])
        ->name('web.articles.logarithms');
    Route::get('articles/permutations-combinations', [ArticlesController::class, 'permutationsCombinations'])
        ->name('web.articles.permutations-combinations');
    Route::get('articles/conditional-probability', [ArticlesController::class, 'conditionalProbability'])
        ->name('web.articles.conditional-probability');
    Route::get('articles/arithmetic-geometric-sequences', [ArticlesController::class, 'arithmeticGeometricSequences'])
        ->name('web.articles.arithmetic-geometric-sequences');
    Route::get('articles/vector-internal-division', [ArticlesController::class, 'vectorInternalDivision'])
        ->name('web.articles.vector-internal-division');
    Route::get('articles/fraction-division', [ArticlesController::class, 'fractionDivision'])
        ->name('web.articles.fraction-division');
    Route::get('articles/factorization-area', [ArticlesController::class, 'factorizationArea'])
        ->name('web.articles.factorization-area');
    Route::get('articles/derivative-meaning', [ArticlesController::class, 'derivativeMeaning'])
        ->name('web.articles.derivative-meaning');
    Route::get('articles/integral-signed-area', [ArticlesController::class, 'integralSignedArea'])
        ->name('web.articles.integral-signed-area');
    Route::get('articles/factorization-study', [ArticlesController::class, 'factorizationStudy'])
        ->name('web.articles.factorization-study');
    Route::get('articles/prime-factorization-study', [ArticlesController::class, 'primeFactorizationStudy'])
        ->name('web.articles.prime-factorization-study');
    Route::get('articles/differential-study', [ArticlesController::class, 'differentialStudy'])
        ->name('web.articles.differential-study');
    Route::get('articles/integration-study', [ArticlesController::class, 'integrationStudy'])
        ->name('web.articles.integration-study');
    Route::get('articles/differential-vs-integration', [ArticlesController::class, 'differentialVsIntegration'])
        ->name('web.articles.differential-vs-integration');
    Route::get('articles/factorization-vs-prime-factorization', [ArticlesController::class, 'factorizationVsPrimeFactorization'])
        ->name('web.articles.factorization-vs-prime-factorization');
    Route::get('articles/factorization-vs-expansion', [ArticlesController::class, 'factorizationVsExpansion'])
        ->name('web.articles.factorization-vs-expansion');
    Route::get('articles/gcd-vs-lcm', [ArticlesController::class, 'gcdVsLcm'])
        ->name('web.articles.gcd-vs-lcm');
    Route::get('articles/fraction-reduction-vs-common-denominator', [ArticlesController::class, 'fractionReductionVsCommonDenominator'])
        ->name('web.articles.fraction-reduction-vs-common-denominator');
    Route::get('articles/gcd-basics', [ArticlesController::class, 'gcdBasics'])
        ->name('web.articles.gcd-basics');
    Route::get('articles/lcm-basics', [ArticlesController::class, 'lcmBasics'])
        ->name('web.articles.lcm-basics');
    Route::get('articles/junior-high-math-guide', [ArticlesController::class, 'juniorHighMathGuide'])
        ->name('web.articles.junior-high-math-guide');
    Route::get('articles/high-school-math-guide', [ArticlesController::class, 'highSchoolMathGuide'])
        ->name('web.articles.high-school-math-guide');
    Route::get('articles/about-hitasura-math', [ArticlesController::class, 'aboutHitasuraMath'])
        ->name('web.articles.about-hitasura-math');

    Route::fallback(function () {
        return redirect(route('web.top'));
    });
});
