import { useEffect, useRef } from 'react'

// A silent looping video that only plays while it is on screen
const LoopVideo = ({ src, label, className }) => {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const video = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { rootMargin: '100px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return <video ref={ref} src={src} muted loop playsInline preload='metadata' role='img' aria-label={label} className={className}/>
}

export default LoopVideo
