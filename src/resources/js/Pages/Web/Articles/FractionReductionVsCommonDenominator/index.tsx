import React from 'react'
import { LessonBody } from '@/Components/MathLesson'
import { fractionBasics } from '../lessons/fractionBasics'
import ArticleLayout from '@/Components/ArticleLayout'
import ArticleCta from '@/Components/ArticleCta'
import ArticleSection, { ArticleSubsection } from '@/Components/ArticleSection'
import { useI18n } from '@/i18n'

export const FractionReductionVsCommonDenominator = React.memo(function FractionReductionVsCommonDenominator() {
    const { locale } = useI18n()
    const isEn = locale === 'en'

    return (
        <ArticleLayout
            breadcrumbLabel={isEn ? 'Reducing Fractions vs Common Denominators' : '分数の約分と通分の考え方'}
            eyebrow="Fraction Reduction vs Common Denominator"
            title={
                isEn
                    ? 'Reducing Fractions vs Common Denominators: A Clear Explanation'
                    : fractionBasics.title
            }
            subtitle={isEn ? 'Clear fundamentals for junior high math' : '目盛りの図でわかる・解説つき練習問題あり'}
            description={
                isEn
                    ? 'We organize the difference between reducing and finding common denominators, and how GCD/LCM connects.'
                    : fractionBasics.description
            }
            tags={isEn ? ['reducing fractions', 'common denominators', 'junior high math'] : ['約分 通分 違い', '分数 計算', '中学数学']}
        >
            {isEn ? (
                <>
                    <ArticleSection title="Stuck on reducing vs common denominators?">
                        <ul className="list-inside list-disc space-y-2 text-[#475569]">
                            <li>I don’t know which one to use</li>
                            <li>I can calculate, but the meaning is fuzzy</li>
                            <li>I’m unsure how it connects to GCD/LCM</li>
                        </ul>
                        <p>
                            This is very common. Reducing and finding common denominators are <strong>core hurdles</strong>
                            in junior high fraction math.
                        </p>
                        <p>
                            But don’t worry. The issue isn’t talent — it’s simply <strong>not organizing the ideas</strong>.
                        </p>
                    </ArticleSection>

                    <ArticleSection title="The one-sentence difference">
                        <p>Remember this:</p>
                        <ul className="list-inside list-disc space-y-2 text-[#475569]">
                            <li>
                                <strong>Reducing: simplify the fraction</strong>
                            </li>
                            <li>
                                <strong>Common denominators: match the fraction forms</strong>
                            </li>
                        </ul>
                        <p>The purpose is completely different.</p>
                    </ArticleSection>

                    <ArticleSection title="What is reducing fractions?">
                        <p>
                            Reducing means <strong>dividing numerator and denominator by the same number</strong> to simplify.
                        </p>
                        <p>For example, 12 / 18 becomes 2 / 3 because 12 ÷ 6 = 2 and 18 ÷ 6 = 3.</p>
                        <p>
                            That 6 is the <strong>GCD</strong> of 12 and 18.
                        </p>
                        <p>
                            Think of reducing as <strong>dividing by the GCD</strong>.
                        </p>
                    </ArticleSection>

                    <ArticleSection title="Why reduce fractions?">
                        <ul className="list-inside list-disc space-y-2 text-[#475569]">
                            <li>To make fractions easier to read</li>
                            <li>To reduce calculation mistakes</li>
                            <li>To present the correct final answer</li>
                        </ul>
                        <p>If you don’t reduce, the answer can be marked incorrect even if the value is right.</p>
                    </ArticleSection>

                    <ArticleSection title="What is a common denominator?">
                        <p>
                            Finding a common denominator means <strong>making denominators the same</strong>.
                        </p>
                        <p>For example, to add 1 / 4 and 1 / 6, you can’t add them directly.</p>
                        <p>
                            The <strong>LCM</strong> of 4 and 6 is 12, so 1 / 4 = 3 / 12 and 1 / 6 = 2 / 12.
                        </p>
                        <p>Then you can add: 3 / 12 + 2 / 12 = 5 / 12.</p>
                        <p>
                            Think of common denominators as <strong>using the LCM to match denominators</strong>.
                        </p>
                    </ArticleSection>

                    <ArticleSection title="The decisive differences">
                        <ArticleSubsection title="Purpose">
                            <ul className="list-inside list-disc space-y-2 text-[#475569]">
                                <li>Reducing: make it smaller and simpler</li>
                                <li>Common denominators: make it match for calculation</li>
                            </ul>
                        </ArticleSubsection>
                        <ArticleSubsection title="The number you use">
                            <ul className="list-inside list-disc space-y-2 text-[#475569]">
                                <li>Reducing: GCD</li>
                                <li>Common denominators: LCM</li>
                            </ul>
                        </ArticleSubsection>
                        <ArticleSubsection title="Direction of the operation">
                            <ul className="list-inside list-disc space-y-2 text-[#475569]">
                                <li>Reducing: make it smaller</li>
                                <li>Common denominators: temporarily make it bigger</li>
                            </ul>
                        </ArticleSubsection>
                    </ArticleSection>

                    <ArticleSection title="Why people get confused">
                        <p>
                            Most confusion comes from memorizing steps, not understanding GCD/LCM, and not thinking about
                            the purpose.
                        </p>
                        <p>
                            It’s not about ability — it’s simply <strong>lack of organization</strong>.
                        </p>
                    </ArticleSection>

                    <ArticleSection title="How to decide when you see a problem">
                        <ArticleSubsection title="Use reducing when…">
                            <ul className="list-inside list-disc space-y-2 text-[#475569]">
                                <li>You want the final answer in simplest form</li>
                                <li>You want to make a fraction smaller</li>
                            </ul>
                            <p>
                                <strong>Make it smaller → reduce.</strong>
                            </p>
                        </ArticleSubsection>
                        <ArticleSubsection title="Use common denominators when…">
                            <ul className="list-inside list-disc space-y-2 text-[#475569]">
                                <li>You are adding or subtracting fractions</li>
                                <li>The denominators are different</li>
                            </ul>
                            <p>
                                <strong>Make them match → common denominator.</strong>
                            </p>
                        </ArticleSubsection>
                    </ArticleSection>

                    <ArticleSection title="How to study this topic">
                        <ul className="list-inside list-disc space-y-2 text-[#475569]">
                            <li>Keep GCD and LCM in mind</li>
                            <li>Decide: reduce or match</li>
                            <li>Repeat for 3–5 minutes a day</li>
                        </ul>
                        <p>Repeating the flow makes the decision automatic.</p>
                    </ArticleSection>

                    <ArticleSection title="Why app practice works well">
                        <p>Reducing and matching denominators are error-prone and need repetition.</p>
                        <p>
                            That’s why <strong>app practice is a perfect fit</strong>: you can solve the same patterns
                            quickly and often.
                        </p>
                    </ArticleSection>

                    <ArticleSection title="How to use Hitasura Math">
                        <p>
                            Hitasura Math lets you practice reducing, common denominators, and fraction calculations
                            <strong>with the same core idea and rhythm</strong>.
                        </p>
                        <p>
                            The goal is to <strong>decide instantly: reduce or match?</strong>
                        </p>
                    </ArticleSection>

                    <ArticleSection title="Summary: the most important points">
                        <ul className="list-inside list-disc space-y-2 text-[#475569]">
                            <li>Reducing simplifies a fraction</li>
                            <li>Common denominators match denominators</li>
                            <li>Reducing uses the GCD</li>
                            <li>Common denominators use the LCM</li>
                            <li>Understanding beats memorization</li>
                            <li>Repetition is the shortcut</li>
                        </ul>
                    </ArticleSection>

                    <ArticleSection title="Final note">
                        <p>
                            If you still mix them up, you don’t need a new formula — you need more <strong>decision reps</strong>.
                        </p>
                        <p>Start small and practice choosing between the two quickly and often.</p>
                    </ArticleSection>

                    <ArticleCta
                        eyebrow="Fractions App"
                        title="Learn reducing and common denominators with the app"
                        description="Reducing and common denominators are currently in development (COMING SOON). We’re building a fast, repeatable learning experience."
                    />
                </>
            ) : (
                <LessonBody lesson={fractionBasics} />
            )}
        </ArticleLayout>
    )
})

export default FractionReductionVsCommonDenominator
