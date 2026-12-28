import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// GSAP: ties elements marked with `data-scrub` to the scroll position.
// They start at `from` and settle into place as the section scrolls up.
// Put the returned ref on a parent that doesn't move.
const useScrollScrub = (from, { end = 'top 35%', media = 'all' } = {}) => {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(`${media} and (prefers-reduced-motion: no-preference)`, () => {
      gsap.from('[data-scrub]', {
        ...from,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end, scrub: true },
      })
    })
  }, { scope: ref })

  return ref
}

export default useScrollScrub
