import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Progressive scroll reveal supporting calm bidirectional animation
 * (sliding subtly upward on scroll down, softly downward on scroll up).
 */
const Reveal = ({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as = 'div',
  threshold = 0.08,
}) => {
  const ref = useRef(null)
  const [state, setState] = useState(() => ({
    visible: prefersReducedMotion(),
    dir: 'down',
  }))

  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState({ visible: true, dir: 'down' })
          } else if (entry.intersectionRatio === 0) {
            const rectTop = entry.boundingClientRect.top
            setState({
              visible: false,
              dir: rectTop < 0 ? 'up' : 'down',
            })
          }
        })
      },
      {
        threshold: [0, threshold],
        rootMargin: '0px 0px -6% 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const Tag = as

  return (
    <Tag
      ref={ref}
      data-reveal={state.visible ? 'visible' : 'hidden'}
      data-reveal-variant={variant}
      data-reveal-dir={state.dir}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`reveal-el ${className}`}
    >
      {children}
    </Tag>
  )
}

export default Reveal
