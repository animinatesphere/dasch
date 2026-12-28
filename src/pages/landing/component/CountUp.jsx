import { useEffect, useRef } from 'react'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Counts from 0 to `to` once `run` turns true.
// It writes straight to the page so React doesn't re-render on every frame.
const CountUp = ({ to, run, duration = 1600 }) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!run) return
    const length = prefersReducedMotion() ? 0 : duration
    let start
    let frame = requestAnimationFrame(function tick(now) {
      start ??= now
      const progress = length ? Math.min((now - start) / length, 1) : 1
      ref.current.textContent = Math.round(to * (1 - (1 - progress) ** 3)).toLocaleString('en-US')
      if (progress < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [to, run, duration])

  return <span ref={ref}>0</span>
}

export default CountUp
