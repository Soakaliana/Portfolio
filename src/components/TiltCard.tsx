'use client'

import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const MAX_TILT = 7
const SPRING = { stiffness: 220, damping: 22 }

/** Carte qui s'incline vers la souris. Reste plate au toucher et en mouvement réduit. */
export default function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), SPRING)
  const rotateY = useSpring(useMotionValue(0), SPRING)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 2 * MAX_TILT)
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 2 * MAX_TILT)
  }
  const onPointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="h-full" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }} className={`h-full ${className}`}>
        {children}
      </motion.div>
    </div>
  )
}
