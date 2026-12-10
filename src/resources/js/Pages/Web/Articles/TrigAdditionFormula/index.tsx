import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { trigAdditionFormula } from '../lessons/trigAdditionFormula'

export const TrigAdditionFormula = React.memo(function TrigAdditionFormula() {
    return <MathLesson lesson={trigAdditionFormula} />
})

export default TrigAdditionFormula
