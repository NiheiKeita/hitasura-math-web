import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { radian } from '../lessons/radian'

export const Radian = React.memo(function Radian() {
    return <MathLesson lesson={radian} />
})

export default Radian
