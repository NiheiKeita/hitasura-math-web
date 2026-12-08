import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { permutationsCombinations } from '../lessons/permutationsCombinations'

export const PermutationsCombinations = React.memo(function PermutationsCombinations() {
    return <MathLesson lesson={permutationsCombinations} />
})

export default PermutationsCombinations
