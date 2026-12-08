<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class ArticlesController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Web/Articles');
    }

    public function negativeMultiplication(): Response
    {
        return Inertia::render('Web/Articles/NegativeMultiplication');
    }

    public function equationTransposition(): Response
    {
        return Inertia::render('Web/Articles/EquationTransposition');
    }

    public function simultaneousEquations(): Response
    {
        return Inertia::render('Web/Articles/SimultaneousEquations');
    }

    public function equationWordProblems(): Response
    {
        return Inertia::render('Web/Articles/EquationWordProblems');
    }

    public function proportionInverse(): Response
    {
        return Inertia::render('Web/Articles/ProportionInverse');
    }

    public function linearFunctionSlope(): Response
    {
        return Inertia::render('Web/Articles/LinearFunctionSlope');
    }

    public function linearIntersection(): Response
    {
        return Inertia::render('Web/Articles/LinearIntersection');
    }

    public function squareRoots(): Response
    {
        return Inertia::render('Web/Articles/SquareRoots');
    }

    public function pythagoreanTheorem(): Response
    {
        return Inertia::render('Web/Articles/PythagoreanTheorem');
    }

    public function similarityRatio(): Response
    {
        return Inertia::render('Web/Articles/SimilarityRatio');
    }

    public function circleAngles(): Response
    {
        return Inertia::render('Web/Articles/CircleAngles');
    }

    public function probabilityBasics(): Response
    {
        return Inertia::render('Web/Articles/ProbabilityBasics');
    }

    public function completingSquare(): Response
    {
        return Inertia::render('Web/Articles/CompletingSquare');
    }

    public function quadraticMaxMin(): Response
    {
        return Inertia::render('Web/Articles/QuadraticMaxMin');
    }

    public function quadraticDiscriminant(): Response
    {
        return Inertia::render('Web/Articles/QuadraticDiscriminant');
    }

    public function inequalitySign(): Response
    {
        return Inertia::render('Web/Articles/InequalitySign');
    }

    public function trigonometricRatios(): Response
    {
        return Inertia::render('Web/Articles/TrigonometricRatios');
    }

    public function unitCircle(): Response
    {
        return Inertia::render('Web/Articles/UnitCircle');
    }

    public function exponentLaws(): Response
    {
        return Inertia::render('Web/Articles/ExponentLaws');
    }

    public function logarithms(): Response
    {
        return Inertia::render('Web/Articles/Logarithms');
    }

    public function permutationsCombinations(): Response
    {
        return Inertia::render('Web/Articles/PermutationsCombinations');
    }

    public function conditionalProbability(): Response
    {
        return Inertia::render('Web/Articles/ConditionalProbability');
    }

    public function arithmeticGeometricSequences(): Response
    {
        return Inertia::render('Web/Articles/ArithmeticGeometricSequences');
    }

    public function vectorInternalDivision(): Response
    {
        return Inertia::render('Web/Articles/VectorInternalDivision');
    }

    public function fractionDivision(): Response
    {
        return Inertia::render('Web/Articles/FractionDivision');
    }

    public function factorizationArea(): Response
    {
        return Inertia::render('Web/Articles/FactorizationArea');
    }

    public function derivativeMeaning(): Response
    {
        return Inertia::render('Web/Articles/DerivativeMeaning');
    }

    public function integralSignedArea(): Response
    {
        return Inertia::render('Web/Articles/IntegralSignedArea');
    }

    public function factorizationStudy(): Response
    {
        return Inertia::render('Web/Articles/FactorizationStudy');
    }

    public function primeFactorizationStudy(): Response
    {
        return Inertia::render('Web/Articles/PrimeFactorizationStudy');
    }

    public function differentialStudy(): Response
    {
        return Inertia::render('Web/Articles/DifferentialStudy');
    }

    public function integrationStudy(): Response
    {
        return Inertia::render('Web/Articles/IntegrationStudy');
    }

    public function differentialVsIntegration(): Response
    {
        return Inertia::render('Web/Articles/DifferentialVsIntegration');
    }

    public function factorizationVsPrimeFactorization(): Response
    {
        return Inertia::render('Web/Articles/FactorizationVsPrimeFactorization');
    }

    public function factorizationVsExpansion(): Response
    {
        return Inertia::render('Web/Articles/FactorizationVsExpansion');
    }

    public function gcdVsLcm(): Response
    {
        return Inertia::render('Web/Articles/GcdVsLcm');
    }

    public function fractionReductionVsCommonDenominator(): Response
    {
        return Inertia::render('Web/Articles/FractionReductionVsCommonDenominator');
    }

    public function gcdBasics(): Response
    {
        return Inertia::render('Web/Articles/GcdBasics');
    }

    public function lcmBasics(): Response
    {
        return Inertia::render('Web/Articles/LcmBasics');
    }

    public function juniorHighMathGuide(): Response
    {
        return Inertia::render('Web/Articles/JuniorHighMathGuide');
    }

    public function highSchoolMathGuide(): Response
    {
        return Inertia::render('Web/Articles/HighSchoolMathGuide');
    }

    public function aboutHitasuraMath(): Response
    {
        return Inertia::render('Web/Articles/AboutHitasuraMath');
    }
}
