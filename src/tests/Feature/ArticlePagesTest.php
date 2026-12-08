<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ArticlePagesTest extends TestCase
{
    /** @return array<string, array{string, string}> */
    public static function articlePages(): array
    {
        return [
            'index' => ['/articles', 'Web/Articles'],
            'negative-multiplication' => ['/articles/negative-multiplication', 'Web/Articles/NegativeMultiplication'],
            'equation-transposition' => ['/articles/equation-transposition', 'Web/Articles/EquationTransposition'],
            'simultaneous-equations' => ['/articles/simultaneous-equations', 'Web/Articles/SimultaneousEquations'],
            'equation-word-problems' => ['/articles/equation-word-problems', 'Web/Articles/EquationWordProblems'],
            'proportion-inverse' => ['/articles/proportion-inverse', 'Web/Articles/ProportionInverse'],
            'linear-function-slope' => ['/articles/linear-function-slope', 'Web/Articles/LinearFunctionSlope'],
            'linear-intersection' => ['/articles/linear-intersection', 'Web/Articles/LinearIntersection'],
            'square-roots' => ['/articles/square-roots', 'Web/Articles/SquareRoots'],
            'pythagorean-theorem' => ['/articles/pythagorean-theorem', 'Web/Articles/PythagoreanTheorem'],
            'similarity-ratio' => ['/articles/similarity-ratio', 'Web/Articles/SimilarityRatio'],
            'circle-angles' => ['/articles/circle-angles', 'Web/Articles/CircleAngles'],
            'probability-basics' => ['/articles/probability-basics', 'Web/Articles/ProbabilityBasics'],
            'completing-square' => ['/articles/completing-square', 'Web/Articles/CompletingSquare'],
            'quadratic-max-min' => ['/articles/quadratic-max-min', 'Web/Articles/QuadraticMaxMin'],
            'quadratic-discriminant' => ['/articles/quadratic-discriminant', 'Web/Articles/QuadraticDiscriminant'],
            'inequality-sign' => ['/articles/inequality-sign', 'Web/Articles/InequalitySign'],
            'trigonometric-ratios' => ['/articles/trigonometric-ratios', 'Web/Articles/TrigonometricRatios'],
            'unit-circle' => ['/articles/unit-circle', 'Web/Articles/UnitCircle'],
            'exponent-laws' => ['/articles/exponent-laws', 'Web/Articles/ExponentLaws'],
            'logarithms' => ['/articles/logarithms', 'Web/Articles/Logarithms'],
            'permutations-combinations' => ['/articles/permutations-combinations', 'Web/Articles/PermutationsCombinations'],
            'conditional-probability' => ['/articles/conditional-probability', 'Web/Articles/ConditionalProbability'],
            'arithmetic-geometric-sequences' => ['/articles/arithmetic-geometric-sequences', 'Web/Articles/ArithmeticGeometricSequences'],
            'vector-internal-division' => ['/articles/vector-internal-division', 'Web/Articles/VectorInternalDivision'],
            'division' => ['/articles/fraction-division', 'Web/Articles/FractionDivision'],
            'factorization' => ['/articles/factorization-area', 'Web/Articles/FactorizationArea'],
            'derivative' => ['/articles/derivative-meaning', 'Web/Articles/DerivativeMeaning'],
            'integral' => ['/articles/integral-signed-area', 'Web/Articles/IntegralSignedArea'],
            'fractions' => [
                '/articles/fraction-reduction-vs-common-denominator',
                'Web/Articles/FractionReductionVsCommonDenominator',
            ],
            'expansion' => ['/articles/factorization-vs-expansion', 'Web/Articles/FactorizationVsExpansion'],
        ];
    }

    #[DataProvider('articlePages')]
    public function test_article_route_renders_its_page(string $url, string $component): void
    {
        config([
            'app.is_basicauth' => false,
            'app.key' => 'base64:' . base64_encode(str_repeat('a', 32)),
        ]);
        $this->withoutVite();
        $this->assertFileExists(resource_path('js/Pages/' . $component . '/index.tsx'));

        $this->get($url)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component($component, false));
    }
}
