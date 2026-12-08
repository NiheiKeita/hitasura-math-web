import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { derivativeMeaning } from '../lessons/derivativeMeaning'

export const DerivativeMeaning = React.memo(function DerivativeMeaning() {
    return <MathLesson lesson={derivativeMeaning} />
})

export default DerivativeMeaning
