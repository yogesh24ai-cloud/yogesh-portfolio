import { useRef } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
import { EPISODES } from '../data/portfolioData'

const ContinueExploring = ({
  activeProfile,
  watchedEpisodes,
  onSelectEpisode,
}) => {
  const scrollerRef = useRef(null)

  const scrollShelf = (direction) => {
    if (!scrollerRef.current) return
    const offset = direction === 'left' ? -340 : 340
    scrollerRef.current.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <section
      id="continue-exploring"
      className="relative z-20 -mt-4 pb-16 pt-6 sm:pb-20"
      aria-labelledby="continue-exploring-title"
    >
      <div className="section-container">
        <Reveal variant="up">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label">PORTFOLIO GUIDE · {activeProfile.label.toUpperCase()} VIEW</p>
              <h2
                id="continue-exploring-title"
                className="mt-2 font-[Space_Grotesk] text-2xl font-bold uppercase text-[#f5f7f2] sm:text-3xl"
              >
                Explore My <span className="gradient-text">Portfolio</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-2 hidden text-xs text-[#a0aaa0] sm:inline">
                {watchedEpisodes.length} / {EPISODES.length} visited
              </span>
              <button
                type="button"
                onClick={() => scrollShelf('left')}
                aria-label="Scroll sections left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121812] text-[#a0aaa0] transition-colors hover:border-[#b6ff5c] hover:text-[#b6ff5c]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollShelf('right')}
                aria-label="Scroll sections right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#121812] text-[#a0aaa0] transition-colors hover:border-[#b6ff5c] hover:text-[#b6ff5c]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal variant="up" delay={100}>
          <div
            ref={scrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pt-1"
          >
          {EPISODES.map((ep) => {
            const isWatched = watchedEpisodes.includes(ep.code)
            const isRecommended = activeProfile.recommendedEp === ep.code

            return (
              <a
                key={ep.code}
                href={ep.target}
                onClick={() => onSelectEpisode(ep.code)}
                className={`group relative flex w-[260px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b6ff5c]/60 sm:w-[278px] ${
                  isRecommended
                    ? 'border-[#b6ff5c]/40 bg-gradient-to-br from-[#162214] via-[#101610] to-[#0b0e0b]'
                    : 'border-white/10 bg-gradient-to-br from-[#121812] to-[#0b0e0b]'
                }`}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#b6ff5c]/[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex items-center justify-between gap-2">
                  <span className="font-[Space_Grotesk] text-xs font-bold tracking-[0.2em] text-[#b6ff5c]">
                    {ep.code}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isRecommended && (
                      <span className="rounded-full bg-[#b6ff5c] px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-[#080a08]">
                        RECOMMENDED
                      </span>
                    )}
                    {isWatched ? (
                      <CheckCircle2
                        size={15}
                        className="text-[#b6ff5c]"
                        aria-label="Visited"
                      />
                    ) : (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a0aaa0]">
                        {ep.tag}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative mt-6">
                  <h3 className="font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2] transition-colors group-hover:text-[#b6ff5c]">
                    {ep.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#a0aaa0]">
                    {ep.subtitle}
                  </p>
                </div>

                <div className="relative mt-6 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-[#697369]">{ep.duration}</span>
                  <span className="inline-flex items-center gap-1 text-[#b6ff5c] opacity-85 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100">
                    Open
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                {/* Progress track */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/[0.06]">
                  <div
                    className={`h-full bg-[#b6ff5c] transition-all duration-500 ${
                      isWatched
                        ? 'w-full'
                        : isRecommended
                          ? 'w-2/5'
                          : 'w-0 group-hover:w-1/3'
                    }`}
                  />
                </div>
              </a>
            )
          })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ContinueExploring
