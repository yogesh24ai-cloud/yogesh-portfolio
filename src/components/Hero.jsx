import { useEffect, useRef } from 'react'
import { ArrowUpRight, FileText, ArrowDown, Sparkles, BrainCircuit } from 'lucide-react'
import heroImage from '../assets/hero.png'
import { PERSONAL_INFO } from '../data/portfolioData'

const Hero = ({ activeProfile }) => {
  const { hero } = activeProfile
  const sectionRef = useRef(null)
  const copyRef = useRef(null)
  const portraitRef = useRef(null)
  const glowLeftRef = useRef(null)
  const glowRightRef = useRef(null)

  /* Gentle mouse parallax (desktop fine pointer only) + scroll-triggered hero exit */
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let rafScroll = null
    let rafMouse = null
    let targetX = 0
    let targetY = 0

    const applyScroll = () => {
      rafScroll = null
      const rect = section.getBoundingClientRect()
      const height = Math.max(rect.height, 1)
      const progress = Math.min(1, Math.max(0, -rect.top / (height * 0.85)))

      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${progress * 32}px, 0)`
        copyRef.current.style.opacity = `${Math.max(0.2, 1 - progress * 0.72)}`
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${targetX * -10}px, ${
          progress * -24 + targetY * -10
        }px, 0) scale(${1 - progress * 0.04})`
        portraitRef.current.style.opacity = `${Math.max(0.25, 1 - progress * 0.6)}`
      }
      if (glowLeftRef.current) {
        glowLeftRef.current.style.transform = `translate3d(${targetX * 18}px, ${
          progress * 45 + targetY * 14
        }px, 0)`
      }
      if (glowRightRef.current) {
        glowRightRef.current.style.transform = `translate3d(${targetX * -16}px, ${
          progress * -35 + targetY * -12
        }px, 0)`
      }
    }

    const onScroll = () => {
      if (rafScroll === null) rafScroll = window.requestAnimationFrame(applyScroll)
    }

    const onMouseMove = (event) => {
      const rect = section.getBoundingClientRect()
      targetX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2
      targetY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2
      if (rafMouse === null) {
        rafMouse = window.requestAnimationFrame(() => {
          rafMouse = null
          applyScroll()
        })
      }
    }

    const onMouseLeave = () => {
      targetX = 0
      targetY = 0
      if (rafMouse === null) {
        rafMouse = window.requestAnimationFrame(() => {
          rafMouse = null
          applyScroll()
        })
      }
    }

    applyScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (canHover) {
      section.addEventListener('mousemove', onMouseMove, { passive: true })
      section.addEventListener('mouseleave', onMouseLeave, { passive: true })
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (canHover) {
        section.removeEventListener('mousemove', onMouseMove)
        section.removeEventListener('mouseleave', onMouseLeave)
      }
      if (rafScroll !== null) window.cancelAnimationFrame(rafScroll)
      if (rafMouse !== null) window.cancelAnimationFrame(rafMouse)
    }
  }, [activeProfile.id])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:min-h-screen lg:pb-20"
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="cinema-grid pointer-events-none absolute inset-0 opacity-35" />
      <div
        ref={glowLeftRef}
        className="animate-glow pointer-events-none absolute -left-32 top-16 h-[28rem] w-[28rem] rounded-full bg-[#b6ff5c]/[0.08] blur-[140px] will-change-transform"
      />
      <div
        ref={glowRightRef}
        className="pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#78e64c]/[0.06] blur-[140px] will-change-transform"
      />

      {/* Subtle diagonal neon-green light sweep */}
      <div
        aria-hidden="true"
        className="hero-sweep-layer pointer-events-none absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-transparent via-[#b6ff5c]/[0.055] to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080a08] to-transparent" />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Introduction Copy (Staggered Reveal) */}
        <div ref={copyRef} className="will-change-transform lg:col-span-7">
          <div
            style={{ '--hero-delay': '40ms' }}
            className="hero-text-mask mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/[0.06] px-4 py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#b6ff5c]" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#b6ff5c]">
              {hero.badge}
            </span>
          </div>

          <div
            style={{ '--hero-delay': '120ms' }}
            className="hero-text-mask mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#a0aaa0]"
          >
            <span className="rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[10px] font-bold text-[#f5f7f2]">
              {activeProfile.label.toUpperCase()} VIEW
            </span>
            <span>{PERSONAL_INFO.role}</span>
          </div>

          <h1
            style={{ '--hero-delay': '200ms' }}
            className="hero-text-mask mt-3 font-[Space_Grotesk] text-5xl font-bold leading-[1.04] tracking-tight text-[#f5f7f2] sm:text-7xl xl:text-[5.5rem]"
          >
            {PERSONAL_INFO.name}
            <span className="gradient-text">.</span>
          </h1>

          <h2
            style={{ '--hero-delay': '300ms' }}
            className="hero-text-mask mt-5 max-w-2xl font-[Space_Grotesk] text-2xl font-semibold leading-snug text-[#f5f7f2] sm:text-3xl lg:text-4xl"
          >
            {hero.headlineTop}{' '}
            <span className="gradient-text">{hero.headlineAccent}</span>
          </h2>

          {/* Profile metadata strip */}
          <div
            style={{ '--hero-delay': '380ms' }}
            className="hero-text-mask mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#c5d0c0]"
          >
            <span className="rounded bg-[#b6ff5c]/15 px-2.5 py-1 text-[#b6ff5c]">
              INTRODUCTION
            </span>
            {hero.stats.map((stat, idx) => (
              <span key={stat} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span
                    className="h-1 w-1 rounded-full bg-[#697369]"
                    aria-hidden="true"
                  />
                )}
                <span>{stat}</span>
              </span>
            ))}
          </div>

          <p
            style={{ '--hero-delay': '460ms' }}
            className="hero-text-mask mt-6 max-w-xl text-base leading-8 text-[#a0aaa0] sm:text-lg"
          >
            {hero.summary}
          </p>

          {/* Primary Portfolio CTAs */}
          <div
            style={{ '--hero-delay': '540ms' }}
            className="hero-text-mask mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={hero.primaryCta.target}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#b6ff5c] px-7 py-3.5 text-sm font-bold text-[#080a08] shadow-[0_0_32px_rgba(182,255,92,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5f7f2] hover:shadow-[0_0_40px_rgba(182,255,92,0.35)]"
            >
              {hero.primaryCta.label}
              <ArrowUpRight size={16} />
            </a>

            <a
              href={hero.secondaryCta.target}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-7 py-3.5 text-sm font-semibold text-[#f5f7f2] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b6ff5c]/60 hover:text-[#b6ff5c]"
            >
              <FileText size={16} />
              {hero.secondaryCta.label}
            </a>
          </div>

          <a
            href="#continue-exploring"
            style={{ '--hero-delay': '640ms' }}
            className="hero-text-mask mt-10 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#697369] transition-colors hover:text-[#b6ff5c]"
          >
            <ArrowDown size={15} className="animate-bounce text-[#b6ff5c]" />
            EXPLORE MY PORTFOLIO
          </a>
        </div>

        {/* Right Spotlight Portrait */}
        <div
          ref={portraitRef}
          className="relative mx-auto w-full max-w-[380px] will-change-transform lg:col-span-5 lg:max-w-[430px]"
        >
          <div className="pointer-events-none absolute inset-0 scale-95 rounded-full bg-[#b6ff5c]/14 blur-[105px]" />

          <div className="animate-float relative">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-[#b6ff5c]/20" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#b6ff5c]/30 bg-[#0c110c] shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#162812] via-[#0d140c] to-[#080a08]" />

              <img
                src={heroImage}
                alt="Yogesh R — Aspiring Software Developer and AI & ML student"
                className="hero-portrait-enter portrait-cinema-filter portrait-spotlight-mask relative z-10 h-full w-full object-cover object-top"
              />

              {/* Dark green atmospheric wash & spotlight */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#080a08] via-[#080a08]/15 to-[#0b150a]/30" />
              <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_72%_18%,rgba(182,255,92,0.18),transparent_55%)]" />
              <div
                aria-hidden="true"
                className="hero-sweep-layer pointer-events-none absolute inset-y-0 left-0 z-20 w-32 bg-gradient-to-r from-transparent via-[#b6ff5c]/[0.12] to-transparent"
              />

              <div className="absolute inset-x-5 bottom-5 z-30 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.26em] text-[#b6ff5c]">
                    PORTFOLIO OF
                  </p>
                  <p className="mt-1 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-xs text-[#a0aaa0]">KGF, Karnataka</p>
                </div>
                <span className="rounded-lg border border-[#b6ff5c]/30 bg-[#080a08]/80 px-2.5 py-1 text-[10px] font-bold tracking-widest text-[#b6ff5c] backdrop-blur-md">
                  2024–28
                </span>
              </div>
            </div>

            <div className="absolute -right-3 top-10 z-30 hidden rounded-2xl border border-[#b6ff5c]/20 bg-[#121812]/90 p-3 shadow-xl backdrop-blur-xl sm:block">
              <Sparkles size={20} className="text-[#b6ff5c]" />
            </div>

            <div className="absolute -left-3 bottom-24 z-30 hidden rounded-2xl border border-[#b6ff5c]/20 bg-[#121812]/90 p-3 shadow-xl backdrop-blur-xl sm:block">
              <BrainCircuit size={20} className="text-[#b6ff5c]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
