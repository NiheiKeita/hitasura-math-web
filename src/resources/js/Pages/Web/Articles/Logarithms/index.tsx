import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { logarithms } from '../lessons/logarithms'

export const Logarithms = React.memo(function Logarithms() {
    return <MathLesson lesson={logarithms} />
})

export default Logarithms
