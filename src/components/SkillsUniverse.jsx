import { useState } from 'react'
import {
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  Orbit,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'
import GithubIcon from './GithubIcon'
import Reveal from './Reveal'
import {
  DEPLOYMENT_PLATFORMS,
  SKILL_CATEGORIES,
  SKILLS,
} from '../data/portfolioData'

const skillIcons = {
  terminal: Terminal,
  cpu: Cpu,
  braces: Braces,
  code: Code2,
  globe: Globe,
  palette: Palette,
  layers: Layers,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  gitBranch: GitBranch,
  github: GithubIcon,
}

const SkillsUniverse = ({ activeProfile }) => {
  const [viewMode, setViewMode] = useState(
    activeProfile?.skillsDefaultMode || 'universe',
  )
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedSkillId, setSelectedSkillId] = useState('python')

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory)

  const selectedSkill =
    SKILLS.find((skill) => skill.id === selectedSkillId) || SKILLS[0]
  const SelectedIcon = skillIcons[selectedSkill.iconKey] || Code2

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="section-container">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="up">
              <p className="section-label">SKILLS · INTERACTIVE TOOLKIT</p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="mt-3 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-5xl">
                Skills <span className="gradient-text">Universe.</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={140}>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a0aaa0] sm:text-base">
                12 core skills across programming, web development, Flask backends,
                SQL databases, machine learning, and version control — plus hands-on
                deployment on Render, Vercel, and Netlify.
              </p>
            </Reveal>
          </div>

          {/* Universe / Grid Toggle */}
          <div className="inline-flex w-fit items-center rounded-full border border-white/10 bg-[#0e120e] p-1">
            <button
              type="button"
              onClick={() => setViewMode('universe')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                viewMode === 'universe'
                  ? 'bg-[#b6ff5c] text-[#080a08]'
                  : 'text-[#a0aaa0] hover:text-[#f5f7f2]'
              }`}
            >
              <Orbit size={14} />
              Universe
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#b6ff5c] text-[#080a08]'
                  : 'text-[#a0aaa0] hover:text-[#f5f7f2]'
              }`}
            >
              <LayoutGrid size={14} />
              Grid
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08]'
                  : 'border-white/10 bg-white/[0.03] text-[#a0aaa0] hover:border-[#b6ff5c]/50 hover:text-[#b6ff5c]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {viewMode === 'universe' ? (
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Orbital Constellation Canvas */}
            <div className="glass-card relative overflow-hidden p-6 sm:p-8 lg:col-span-7">
              <div className="cinema-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6ff5c]/[0.08] blur-[100px]" />

              {/* Desktop / Tablet Orbital Map */}
              <div className="relative mx-auto hidden aspect-square max-w-[500px] sm:block">
                {/* Rings */}
                <div className="pointer-events-none absolute inset-[8%] rounded-full border border-[#b6ff5c]/15" />
                <div className="pointer-events-none absolute inset-[22%] rounded-full border border-dashed border-white/10" />
                <div className="pointer-events-none absolute inset-[36%] rounded-full border border-[#b6ff5c]/10" />

                {/* Central Core */}
                <div className="orbit-core-pulse absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#b6ff5c]/50 bg-[#0d140c] text-center shadow-[0_0_35px_rgba(182,255,92,0.18)]">
                  <Sparkles size={16} className="text-[#b6ff5c]" />
                  <span className="mt-1 font-[Space_Grotesk] text-xs font-bold text-[#f5f7f2]">
                    {filteredSkills.length} Skills
                  </span>
                  <span className="text-[9px] font-semibold tracking-widest text-[#b6ff5c]">
                    {activeCategory === 'All' ? 'CORE' : 'FILTER'}
                  </span>
                </div>

                {/* Skill Nodes */}
                {SKILLS.map((skill) => {
                  const Icon = skillIcons[skill.iconKey] || Code2
                  const isActive = selectedSkill.id === skill.id
                  const isMatched =
                    activeCategory === 'All' || skill.category === activeCategory
                  const rad = (skill.orbit.angle * Math.PI) / 180
                  const dist = 39 * skill.orbit.radius
                  const left = 50 + Math.cos(rad) * dist
                  const top = 50 + Math.sin(rad) * dist

                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      onMouseEnter={() => setSelectedSkillId(skill.id)}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      aria-label={`Inspect ${skill.name}`}
                      aria-pressed={isActive}
                      className={`group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                        isActive
                          ? 'z-30 scale-110 border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08] shadow-[0_0_28px_rgba(182,255,92,0.45)]'
                          : isMatched
                            ? 'border-[#b6ff5c]/25 bg-[#101610]/95 text-[#f5f7f2] hover:scale-105 hover:border-[#b6ff5c]'
                            : 'border-white/5 bg-[#0c100c]/60 text-[#697369] opacity-40 hover:opacity-80'
                      }`}
                    >
                      <Icon
                        size={14}
                        className={isActive ? 'text-[#080a08]' : 'text-[#b6ff5c]'}
                      />
                      <span className="whitespace-nowrap">{skill.name}</span>
                    </button>
                  )
                })}
              </div>

              {/* Compact Mobile Constellation Pills */}
              <div className="relative z-10 flex flex-wrap justify-center gap-2.5 sm:hidden">
                {filteredSkills.map((skill) => {
                  const Icon = skillIcons[skill.iconKey] || Code2
                  const isActive = selectedSkill.id === skill.id
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08]'
                          : 'border-white/10 bg-[#121812] text-[#f5f7f2]'
                      }`}
                    >
                      <Icon size={14} className={isActive ? 'text-[#080a08]' : 'text-[#b6ff5c]'} />
                      {skill.name}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live Skill Inspector Panel */}
            <div className="glass-card flex h-full flex-col justify-between p-7 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="section-label">NODE INSPECTOR</span>
                  <span className="rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/10 px-3 py-1 text-[10px] font-bold tracking-wider text-[#b6ff5c]">
                    {selectedSkill.level.toUpperCase()}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b6ff5c] text-[#080a08] shadow-[0_0_28px_rgba(182,255,92,0.28)]">
                    <SelectedIcon size={28} />
                  </div>
                  <div>
                    <h3 className="font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2] sm:text-3xl">
                      {selectedSkill.name}
                    </h3>
                    <p className="text-xs font-semibold tracking-wider text-[#b6ff5c]">
                      {selectedSkill.category.toUpperCase()}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-7 text-[#a0aaa0] sm:text-base">
                  {selectedSkill.description}
                </p>

                <div className="mt-7">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#697369]">
                    APPLIED IN
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedSkill.usedIn.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-[#f5f7f2]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-white/10 pt-5 text-xs text-[#697369]">
                Hover or tap any orbiting skill node to inspect where it fits in
                Yogesh&apos;s stack.
              </p>
            </div>
          </div>
        ) : (
          /* Accessible Grid View */
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSkills.map((skill, idx) => {
              const Icon = skillIcons[skill.iconKey] || Code2
              return (
                <div
                  key={skill.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="project-card-animation glass-card group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b6ff5c]/45"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c] transition-colors group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                      <Icon size={24} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#a0aaa0]">
                      {skill.level.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[Space_Grotesk] text-xl font-bold text-[#f5f7f2]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-6 text-[#a0aaa0]">
                    {skill.description}
                  </p>

                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="text-[10px] font-bold tracking-widest text-[#b6ff5c]">
                      {skill.category.toUpperCase()}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Deployment Platforms Strip */}
        <Reveal variant="up" delay={100}>
          <div className="mt-14">
          <div className="mb-5 flex items-center gap-2.5">
            <Cloud size={18} className="text-[#b6ff5c]" />
            <h3 className="font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2] sm:text-xl">
              Deployment Platforms
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {DEPLOYMENT_PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="glass-card flex flex-col justify-between p-5 transition-all duration-300 hover:border-[#b6ff5c]/40 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-[Space_Grotesk] text-xl font-bold text-[#f5f7f2]">
                      {platform.name}
                    </span>
                    <span className="rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#b6ff5c]">
                      CLOUD
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#d5ff9b]">
                    {platform.role}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-[#a0aaa0]">
                    {platform.detail}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {platform.usedIn.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#c0c9bd]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default SkillsUniverse
