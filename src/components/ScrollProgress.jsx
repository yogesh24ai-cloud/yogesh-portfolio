import { useEffect, useRef } from 'react'

/**
 * Ultra-lightweight neon-green scroll progress hairline.
 * Updates transform directly via rAF to avoid React re-renders.
 */
const ScrollProgress = () => {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return undefined

    let rafId = null
    const update = () => {
      rafId = null
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      bar.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-white/[0.04]"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full origin-left bg-gradient-to-r from-[#78e64c] via-[#b6ff5c] to-[#d5ff9b] shadow-[0_0_12px_rgba(182,255,92,0.55)] will-change-transform"
      />
    </div>
  )
}

export default ScrollProgress
