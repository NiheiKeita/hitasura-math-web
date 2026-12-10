import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { congruenceProof } from '../lessons/congruenceProof'

export const CongruenceProof = React.memo(function CongruenceProof() {
    return <MathLesson lesson={congruenceProof} />
})

export default CongruenceProof
