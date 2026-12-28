import { useEffect, useRef, useState } from 'react'

// Turns true (once) when `threshold` of the element is on screen.
// With `once` set to false it turns false again when the element leaves.
const useInView = (threshold, once = true) => {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
      else if (!once) setInView(false)
      if (entry.isIntersecting && once) observer.disconnect()
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold, once])

  return [ref, inView]
}

export default useInView
