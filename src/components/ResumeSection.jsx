import { useState } from 'react'
import {
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  Target,
  Code2,
  FolderGit2,
  Heart,
} from 'lucide-react'
import GithubIcon from './GithubIcon'
import Reveal from './Reveal'
import {
  EDUCATION_SEASONS,
  PERSONAL_INFO,
  PERSONAL_INTERESTS,
  PROJECTS,
  RESUME_SKILL_GROUPS,
} from '../data/portfolioData'

const TABS = [
  { id: 'overview', label: 'Overview', icon: FileText },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'objective', label: 'Objective', icon: Target },
  { id: 'interests', label: 'Interests', icon: Heart },
]

const ResumeSection = ({ activeProfile }) => {
  const [activeTab, setActiveTab] = useState(
    activeProfile?.defaultResumeTab || 'overview',
  )

  const resumeHref = `${import.meta.env.BASE_URL}${PERSONAL_INFO.resumeDownloadFile}`
  const educationChrono = [...EDUCATION_SEASONS].reverse()

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="section-container">
        {/* Heading */}
        <div className="no-print mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="up">
              <p className="section-label">RESUME · PROFESSIONAL SUMMARY</p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="mt-3 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-5xl">
                Interactive <span className="gradient-text">Resume.</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={140}>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a0aaa0] sm:text-base">
                Built directly from{' '}
                <span className="font-semibold text-[#f5f7f2]">
                  Yogesh_Resume.docx
                </span>
                . Browse by section or download the original document anytime.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={resumeHref}
              download={PERSONAL_INFO.resumeDownloadFile}
              className="inline-flex items-center gap-2 rounded-full bg-[#b6ff5c] px-6 py-3 text-sm font-bold text-[#080a08] shadow-[0_0_28px_rgba(182,255,92,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5f7f2]"
            >
              <Download size={16} />
              Download Resume (.docx)
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#f5f7f2] transition-colors hover:border-[#b6ff5c] hover:text-[#b6ff5c]"
            >
              <Printer size={16} />
              Print
            </button>
          </div>
        </div>

        {/* Interactive Resume Sheet */}
        <Reveal variant="frame" delay={100}>
          <div className="print-sheet glass-card overflow-hidden">
          {/* Resume Header Banner */}
          <div className="border-b border-white/10 bg-gradient-to-r from-[#131d11] via-[#0e140e] to-[#0b0e0b] p-6 sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2] sm:text-4xl">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#b6ff5c] sm:text-base">
                  {PERSONAL_INFO.role}
                </p>
              </div>

              <div className="grid gap-2 text-xs text-[#c0c9bd] sm:grid-cols-2 sm:gap-x-6">
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
                >
                  <Phone size={13} className="text-[#b6ff5c]" />
                  {PERSONAL_INFO.phone}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} className="text-[#b6ff5c]" />
                  {PERSONAL_INFO.location}
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
                >
                  <Mail size={13} className="text-[#b6ff5c]" />
                  {PERSONAL_INFO.email}
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
                >
                  <GithubIcon size={13} className="text-[#b6ff5c]" />
                  {PERSONAL_INFO.githubHandle}
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.collegeEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c] sm:col-span-2"
                >
                  <Mail size={13} className="text-[#78e64c]" />
                  {PERSONAL_INFO.collegeEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div
            className="no-print no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 bg-[#0c100c] px-5 py-3 sm:px-8"
            role="tablist"
            aria-label="Resume sections"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08]'
                      : 'border-white/10 bg-transparent text-[#a0aaa0] hover:border-[#b6ff5c]/40 hover:text-[#f5f7f2]'
                  }`}
                >
                  <Icon size={13} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="season-enter p-6 sm:p-9" key={activeTab}>
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h4 className="section-label">PROFESSIONAL SUMMARY</h4>
                  <p className="mt-3 text-sm leading-8 text-[#c0c9bd] sm:text-base">
                    {PERSONAL_INFO.professionalSummary}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <p className="text-[10px] font-bold tracking-widest text-[#b6ff5c]">
                      CURRENT DEGREE
                    </p>
                    <p className="mt-2 font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                      B.E. CSE (AI &amp; ML)
                    </p>
                    <p className="mt-1 text-xs text-[#a0aaa0]">2024–2028 · VTU</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <p className="text-[10px] font-bold tracking-widest text-[#b6ff5c]">
                      PUC (PCMB)
                    </p>
                    <p className="mt-2 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2]">
                      90.5%
                    </p>
                    <p className="mt-1 text-xs text-[#a0aaa0]">2022–2024 · KGF</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <p className="text-[10px] font-bold tracking-widest text-[#b6ff5c]">
                      SSLC
                    </p>
                    <p className="mt-2 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2]">
                      96.8%
                    </p>
                    <p className="mt-1 text-xs text-[#a0aaa0]">2022 · KGF</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <p className="text-[10px] font-bold tracking-widest text-[#b6ff5c]">
                      PROJECTS
                    </p>
                    <p className="mt-2 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2]">
                      4 Builds
                    </p>
                    <p className="mt-1 text-xs text-[#a0aaa0]">
                      3 Flask · 1 React
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="section-label">CAREER OBJECTIVE</h4>
                  <p className="mt-3 rounded-2xl border border-[#b6ff5c]/20 bg-[#b6ff5c]/[0.05] p-5 text-sm leading-7 text-[#f5f7f2]">
                    {PERSONAL_INFO.careerObjective}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                <h4 className="section-label mb-4">EDUCATION TIMELINE</h4>
                {educationChrono.map((item) => (
                  <div
                    key={item.code}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-base font-bold text-[#f5f7f2]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-[#a0aaa0]">
                        {item.institution} · {item.location}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <span className="rounded-full border border-[#b6ff5c]/30 bg-[#b6ff5c]/10 px-3 py-1 text-xs font-bold text-[#b6ff5c]">
                        {item.highlight}
                      </span>
                      <span className="text-xs font-medium text-[#697369]">
                        {item.period}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {RESUME_SKILL_GROUPS.map((group) => (
                  <div
                    key={group.group}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                  >
                    <h4 className="text-xs font-bold tracking-[0.18em] text-[#b6ff5c]">
                      {group.group.toUpperCase()}
                    </h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-[#121812] px-3 py-1.5 text-xs font-semibold text-[#f5f7f2]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                        {project.title}
                      </h4>
                      <span className="rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/10 px-3 py-1 text-[10px] font-bold tracking-wider text-[#b6ff5c]">
                        {project.usesFlask ? 'PYTHON FLASK' : 'REACT · NO FLASK'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[#a0aaa0]">
                      {project.description}
                    </p>
                    <p className="mt-3 text-xs text-[#d5ff9b]">
                      <span className="font-bold">Technologies:</span>{' '}
                      {project.technologies.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'objective' && (
              <div className="space-y-6">
                <div>
                  <h4 className="section-label">CAREER OBJECTIVE</h4>
                  <p className="mt-4 rounded-2xl border border-[#b6ff5c]/25 bg-[#b6ff5c]/[0.06] p-6 text-base leading-8 text-[#f5f7f2]">
                    {PERSONAL_INFO.careerObjective}
                  </p>
                </div>
                <div>
                  <h4 className="section-label">PROFESSIONAL SUMMARY</h4>
                  <p className="mt-3 text-sm leading-8 text-[#c0c9bd] sm:text-base">
                    {PERSONAL_INFO.professionalSummary}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'interests' && (
              <div>
                <h4 className="section-label mb-4">PERSONAL INTERESTS</h4>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {PERSONAL_INTERESTS.map((interest) => (
                    <div
                      key={interest.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                    >
                      <p className="font-[Space_Grotesk] text-base font-bold text-[#f5f7f2]">
                        {interest.label}
                      </p>
                      <p className="mt-2 text-xs leading-6 text-[#a0aaa0]">
                        {interest.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ResumeSection
