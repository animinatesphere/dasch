import { useScroll } from 'motion/react'
import * as m from 'motion/react-m'

// Thin bar at the top that fills as you scroll down the page
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()

  return <m.div aria-hidden='true' style={{ scaleX: scrollYProgress }} className='pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[#A9D65C]'/>
}

export default ScrollProgress
