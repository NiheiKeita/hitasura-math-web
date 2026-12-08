import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { squareRoots } from '../lessons/squareRoots'

export const SquareRoots = React.memo(function SquareRoots() {
    return <MathLesson lesson={squareRoots} />
})

export default SquareRoots
