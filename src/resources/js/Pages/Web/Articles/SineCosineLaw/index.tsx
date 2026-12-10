import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { sineCosineLaw } from '../lessons/sineCosineLaw'

export const SineCosineLaw = React.memo(function SineCosineLaw() {
    return <MathLesson lesson={sineCosineLaw} />
})

export default SineCosineLaw
