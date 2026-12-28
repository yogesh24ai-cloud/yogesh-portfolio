import { useEffect } from 'react'
import { Play, FastForward } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'

const SplashScreen = ({ onPlay }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        const tag = event.target?.tagName?.toLowerCase()
        if (tag !== 'button' && tag !== 'a') {
          event.preventDefault()
          onPlay()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onPlay])

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#080a08] px-6 text-center"
      role="region"
      aria-label="Yogesh R My Portfolio introduction"
    >
      {/* Ambient background */}
      <div className="cinema-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="animate-glow pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6ff5c]/[0.10] blur-[140px]" />
      <div className="animate-beam-sweep pointer-events-none absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-transparent via-[#b6ff5c]/[0.09] to-transparent" />

      {/* Top shortcut action */}
      <button
        type="button"
        onClick={onPlay}
        className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold tracking-widest text-[#a0aaa0] transition-colors hover:border-[#b6ff5c]/50 hover:text-[#b6ff5c] sm:right-10 sm:top-8"
      >
        CONTINUE
        <FastForward size={13} />
      </button>

      {/* Main Title Card */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <p className="animate-fade-only mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.38em] text-[#b6ff5c] sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b6ff5c]" />
          ASPIRING SOFTWARE DEVELOPER · AI &amp; ML
          <span className="h-1.5 w-1.5 rounded-full bg-[#b6ff5c]" />
        </p>

        <h1 className="animate-splash-title font-[Space_Grotesk] text-5xl font-bold uppercase tracking-[0.08em] text-[#f5f7f2] sm:text-7xl md:text-8xl">
          {PERSONAL_INFO.name}
          <span className="text-[#b6ff5c]">.</span>
        </h1>

        <div className="animate-splash-line my-6 h-[2px] w-44 origin-center bg-gradient-to-r from-transparent via-[#b6ff5c] to-transparent sm:w-64" />

        <p
          className="animate-fade-in font-[Space_Grotesk] text-sm font-semibold uppercase tracking-[0.48em] text-[#d5ff9b] sm:text-base"
          style={{ animationDelay: '320ms' }}
        >
          {PERSONAL_INFO.portfolioSubtitle}
        </p>

        <p
          className="animate-fade-in mt-5 max-w-md text-sm text-[#a0aaa0] sm:text-base"
          style={{ animationDelay: '460ms' }}
        >
          {PERSONAL_INFO.role}
        </p>

        <div className="animate-fade-in mt-12" style={{ animationDelay: '620ms' }}>
          <button
            type="button"
            onClick={onPlay}
            className="group relative inline-flex items-center gap-3.5 rounded-full bg-[#b6ff5c] px-9 py-4 text-sm font-bold tracking-[0.18em] text-[#080a08] shadow-[0_0_40px_rgba(182,255,92,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5f7f2] hover:shadow-[0_0_55px_rgba(182,255,92,0.45)] sm:px-11 sm:text-base"
          >
            <Play
              size={17}
              className="fill-[#080a08] transition-transform duration-300 group-hover:scale-110"
            />
            EXPLORE PORTFOLIO
          </button>
        </div>

        <p
          className="animate-fade-in mt-8 text-[11px] tracking-[0.22em] text-[#697369]"
          style={{ animationDelay: '780ms' }}
        >
          PRESS ENTER OR CLICK ABOVE TO CHOOSE YOUR VIEW
        </p>
      </div>

      {/* Bottom accent border */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b6ff5c]/25 to-transparent" />
    </div>
  )
}

export default SplashScreen
