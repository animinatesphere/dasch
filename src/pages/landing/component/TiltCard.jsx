import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import * as m from 'motion/react-m'

const spring = { stiffness: 180, damping: 18 }

// Tilts its content towards the mouse (not on touch screens)
const TiltCard = ({ children }) => {
  const reduced = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), spring)
  const rotateY = useSpring(useMotionValue(0), spring)

  const handleMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 14)
    rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -14)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <m.div style={{ rotateX, rotateY, transformPerspective: 900 }}>{children}</m.div>
    </div>
  )
}

export default TiltCard
