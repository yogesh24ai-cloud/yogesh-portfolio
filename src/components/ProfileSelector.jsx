import { Briefcase, Code2, Sparkles, LayoutDashboard, ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO, PROFILES } from '../data/portfolioData'

const profileIcons = {
  main: LayoutDashboard,
  recruiter: Briefcase,
  developer: Code2,
  creator: Sparkles,
}

const ProfileSelector = ({ activeProfileId, onSelectProfile, onReplaySplash }) => {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080a08] px-6 py-20"
      aria-labelledby="choose-view-title"
    >
      <div className="cinema-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="animate-glow pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6ff5c]/[0.07] blur-[130px]" />

      {/* Header Brand */}
      <button
        type="button"
        onClick={onReplaySplash}
        className="absolute left-6 top-6 font-[Space_Grotesk] text-lg font-bold tracking-tight text-[#f5f7f2] transition-colors hover:text-[#b6ff5c] sm:left-10 sm:top-8 sm:text-xl"
        aria-label="Return to welcome screen"
      >
        {PERSONAL_INFO.name}
        <span className="text-[#b6ff5c]">.</span>
      </button>

      <div className="relative z-10 w-full max-w-5xl text-center">
        <p className="section-label animate-fade-only">
          {PERSONAL_INFO.name} · {PERSONAL_INFO.portfolioSubtitle}
        </p>

        <h1
          id="choose-view-title"
          className="animate-fade-in mt-4 font-[Space_Grotesk] text-4xl font-bold uppercase tracking-tight text-[#f5f7f2] sm:text-6xl"
        >
          Choose Your <span className="text-[#b6ff5c]">View</span>
        </h1>

        <p
          className="animate-fade-in mx-auto mt-4 max-w-xl text-sm text-[#a0aaa0] sm:text-base"
          style={{ animationDelay: '100ms' }}
        >
          Select a portfolio view. Each profile intelligently reorders sections
          and tailors the introduction to what matters most to you.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILES.map((profile, index) => {
            const Icon = profileIcons[profile.id] || LayoutDashboard
            const isSelected = activeProfileId === profile.id

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => onSelectProfile(profile.id)}
                style={{ animationDelay: `${140 + index * 80}ms` }}
                className={`project-card-animation group relative flex flex-col items-center rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#b6ff5c]/70 hover:bg-[#121812] focus-visible:border-[#b6ff5c] ${
                  isSelected
                    ? 'border-[#b6ff5c]/60 bg-[#121812]'
                    : 'border-white/10 bg-[#0e120e]/85'
                }`}
              >
                {/* Avatar Square */}
                <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#b6ff5c]/25 bg-gradient-to-br from-[#182616] via-[#101610] to-[#080a08] shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:border-[#b6ff5c] group-hover:shadow-[0_0_32px_rgba(182,255,92,0.22)] sm:h-28 sm:w-28">
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_25%,rgba(182,255,92,0.22),transparent_65%)] opacity-70 transition-opacity group-hover:opacity-100" />
                  <Icon
                    size={40}
                    style={{ color: profile.accent }}
                    className="relative z-10 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="absolute -bottom-2.5 rounded-full border border-[#b6ff5c]/30 bg-[#080a08] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#b6ff5c]">
                    {profile.badge}
                  </span>
                </div>

                <h2 className="mt-2 font-[Space_Grotesk] text-xl font-bold text-[#f5f7f2] transition-colors group-hover:text-[#b6ff5c]">
                  {profile.label}
                </h2>

                <p className="mt-1 text-xs font-semibold tracking-wider text-[#b6ff5c]/80">
                  {profile.subtitle}
                </p>

                <p className="mt-3 text-xs leading-6 text-[#a0aaa0]">
                  {profile.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#f5f7f2]/70 transition-colors group-hover:text-[#b6ff5c]">
                  OPEN PORTFOLIO
                  <ArrowUpRight size={13} />
                </div>
              </button>
            )
          })}
        </div>

        <p className="mt-10 text-xs text-[#697369]">
          You can switch profiles anytime from the navigation bar.
        </p>
      </div>
    </section>
  )
}

export default ProfileSelector
