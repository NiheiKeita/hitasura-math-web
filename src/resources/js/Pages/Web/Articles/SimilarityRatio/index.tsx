import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { similarityRatio } from '../lessons/similarityRatio'

export const SimilarityRatio = React.memo(function SimilarityRatio() {
    return <MathLesson lesson={similarityRatio} />
})

export default SimilarityRatio
