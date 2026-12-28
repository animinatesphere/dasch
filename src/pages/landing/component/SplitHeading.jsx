import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import useInView from './useInView'

gsap.registerPlugin(useGSAP, SplitText)

// GSAP: a heading whose words rise up one by one when it comes on screen
const SplitHeading = ({ as: Tag = 'h2', className, children }) => {
  const [ref, run] = useInView(0.3)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      if (!run) {
        gsap.set(ref.current, { opacity: 0 })
        return
      }
      const { words } = SplitText.create(ref.current, { type: 'words' })
      gsap.from(words, {
        opacity: 0,
        yPercent: 60,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.05,
      })
    })
  }, { dependencies: [run], revertOnUpdate: true })

  return <Tag ref={ref} className={className}>{children}</Tag>
}

export default SplitHeading
