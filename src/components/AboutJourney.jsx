import { useState } from 'react'
import {
  BrainCircuit,
  Compass,
  Database,
  Film,
  Globe,
  GraduationCap,
  MapPin,
  Monitor,
  Plane,
  Sparkles,
  Terminal,
  CheckCircle2,
} from 'lucide-react'
import Reveal from './Reveal'
import {
  EDUCATION_SEASONS,
  FOCUS_PILLARS,
  PERSONAL_INFO,
  PERSONAL_INTERESTS,
} from '../data/portfolioData'

const interestIcons = {
  compass: Compass,
  globe: Globe,
  sparkles: Sparkles,
  film: Film,
  plane: Plane,
}

const pillarIcons = {
  brain: BrainCircuit,
  terminal: Terminal,
  monitor: Monitor,
  database: Database,
}

const AboutJourney = ({ activeProfile }) => {
  const [selectedSeasonNum, setSelectedSeasonNum] = useState(
    activeProfile?.defaultSeason || 4,
  )

  const selectedSeason =
    EDUCATION_SEASONS.find((s) => s.season === selectedSeasonNum) ||
    EDUCATION_SEASONS[3]

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24">
      <div className="section-container">
        {/* About Me Intro + Focus Pillars */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <Reveal variant="up">
              <p className="section-label">ABOUT ME</p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="mt-3 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-5xl">
                Curious Mind. <span className="gradient-text">Real Builds.</span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={140}>
              <blockquote className="mt-6 rounded-2xl border border-[#b6ff5c]/20 bg-[#b6ff5c]/[0.05] p-6 text-base leading-8 text-[#f5f7f2] sm:text-lg">
                &ldquo;{PERSONAL_INFO.aboutIntro}&rdquo;
              </blockquote>
            </Reveal>

            <Reveal variant="up" delay={190}>
              <p className="mt-6 text-sm leading-8 text-[#a0aaa0] sm:text-base">
                {PERSONAL_INFO.professionalSummary}
              </p>
            </Reveal>

            {/* Personal Interests */}
            <Reveal variant="up" delay={230}>
              <div className="mt-9">
                <p className="mb-4 text-[11px] font-bold tracking-[0.22em] text-[#b6ff5c]">
                  PERSONAL INTERESTS
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {PERSONAL_INTERESTS.map((interest) => {
                    const Icon = interestIcons[interest.iconKey] || Sparkles
                    return (
                      <span
                        key={interest.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121812] px-4 py-2 text-xs font-semibold text-[#f5f7f2] transition-colors hover:border-[#b6ff5c]/50 hover:text-[#b6ff5c]"
                      >
                        <Icon size={14} className="text-[#b6ff5c]" />
                        {interest.label}
                      </span>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Integrated Areas of Interest / Focus Pillars (from retired Services) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[pillar.iconKey] || BrainCircuit
              return (
                <Reveal key={pillar.code} variant="up" delay={100 + idx * 65}>
                  <div className="glass-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#b6ff5c]/40">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c] transition-colors group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                        <Icon size={22} />
                      </div>
                      <span className="font-[Space_Grotesk] text-2xl font-bold text-white/10">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-5 font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#a0aaa0]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Interactive 4 Education Journey Milestones */}
        <div id="journey" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Reveal variant="up">
                <p className="section-label">EDUCATION</p>
              </Reveal>
              <Reveal variant="mask" delay={80}>
                <h2 className="mt-3 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-4xl">
                  Education <span className="gradient-text">Journey.</span>
                </h2>
              </Reveal>
            </div>

            <Reveal variant="up" delay={120}>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#a0aaa0]">
                <GraduationCap size={16} className="text-[#b6ff5c]" />
                <span>Select a milestone to inspect</span>
              </div>
            </Reveal>
          </div>

          {/* Education Milestone Selector Strip */}
          <div
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label="Education journey milestones"
          >
            {EDUCATION_SEASONS.map((season) => {
              const isSelected = season.season === selectedSeason.season
              return (
                <button
                  key={season.season}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSeasonNum(season.season)}
                  className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#b6ff5c] bg-gradient-to-br from-[#162413] to-[#0e140e] shadow-[0_0_28px_rgba(182,255,92,0.14)]'
                      : 'border-white/10 bg-[#0e120e] hover:border-[#b6ff5c]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold tracking-[0.2em] ${
                        isSelected ? 'text-[#b6ff5c]' : 'text-[#697369]'
                      }`}
                    >
                      {season.code}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-[#c0c9bd]">
                      {season.period}
                    </span>
                  </div>

                  <p className="mt-3 font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                    {season.title}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#b6ff5c]">
                    {season.highlight}
                  </p>

                  {/* Active progress bar */}
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/[0.06]">
                    <div
                      className={`h-full bg-[#b6ff5c] transition-all duration-500 ${
                        isSelected ? 'w-full' : 'w-0 group-hover:w-1/3'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>

          {/* Focused Milestone Panel */}
          <div
            key={selectedSeason.season}
            role="tabpanel"
            className="season-enter glass-card mt-6 overflow-hidden p-7 sm:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded bg-[#b6ff5c] px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#080a08]">
                    {selectedSeason.code}
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-[#b6ff5c]">
                    {selectedSeason.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#a0aaa0]">
                    <MapPin size={13} className="text-[#b6ff5c]" />
                    {selectedSeason.location}
                  </span>
                </div>

                <h3 className="mt-4 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2] sm:text-3xl">
                  {selectedSeason.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#d5ff9b] sm:text-base">
                  {selectedSeason.institution}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-[#a0aaa0] sm:text-base">
                  {selectedSeason.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {selectedSeason.details.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm text-[#c0c9bd]"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-[#b6ff5c]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#b6ff5c]/20 bg-[#0b100b] p-7 text-center lg:col-span-4">
                <p className="text-[10px] font-bold tracking-[0.26em] text-[#a0aaa0]">
                  KEY HIGHLIGHT
                </p>
                <p className="gradient-text mt-3 font-[Space_Grotesk] text-3xl font-bold sm:text-4xl">
                  {selectedSeason.highlight}
                </p>
                <p className="mt-2 text-xs text-[#697369]">
                  Milestone {selectedSeason.season} of {EDUCATION_SEASONS.length}
                </p>
                <div className="mt-5 flex w-full gap-1.5">
                  {EDUCATION_SEASONS.map((s) => (
                    <span
                      key={s.season}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        s.season <= selectedSeason.season
                          ? 'bg-[#b6ff5c]'
                          : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutJourney
