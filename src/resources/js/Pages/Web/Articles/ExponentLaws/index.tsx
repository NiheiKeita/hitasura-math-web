import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { exponentLaws } from '../lessons/exponentLaws'

export const ExponentLaws = React.memo(function ExponentLaws() {
    return <MathLesson lesson={exponentLaws} />
})

export default ExponentLaws
