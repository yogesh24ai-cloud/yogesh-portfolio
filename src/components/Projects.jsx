import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ImageIcon,
  Layers,
  Lightbulb,
  Server,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import Reveal from './Reveal'
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData'

const MODAL_EXIT_MS = 220

const ProjectPoster = ({ project }) => {
  const [loaded, setLoaded] = useState(false)

  if (project.screenshot) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0f0b] shadow-lg shadow-black/40 transition-all duration-500 group-hover:border-[#b6ff5c]/55 group-hover:shadow-[0_0_28px_rgba(182,255,92,0.18)]">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#121812] via-[#182217] to-[#0e120e]"
          />
        )}

        <img
          src={project.screenshot}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`tilt-inner-parallax h-full w-full object-cover object-center ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle bottom vignette so the outlined rank numeral stays crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a08]/70 via-transparent to-[#080a08]/10 transition-opacity duration-500 group-hover:from-[#080a08]/45" />

        {/* Soft diagonal neon-green light sweep on hover */}
        <div
          aria-hidden="true"
          className="card-light-sweep pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-transparent via-[#b6ff5c]/[0.18] to-transparent"
        />

        <span className="pointer-events-none absolute right-3 top-3 rounded border border-[#b6ff5c]/30 bg-[#080a08]/75 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#b6ff5c] backdrop-blur-md">
          {project.posterCode}
        </span>

        {project.screenshots.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080a08]/80 px-2.5 py-1 text-[10px] font-semibold text-[#f5f7f2] backdrop-blur-md">
            <ImageIcon size={11} className="text-[#b6ff5c]" />
            {project.screenshots.length} Views
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      className={`relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-[#b6ff5c]/15 bg-gradient-to-br ${project.accentTone} p-5 transition-all duration-500 group-hover:border-[#b6ff5c]/45`}
    >
      <div className="cinema-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded border border-[#b6ff5c]/25 bg-[#080a08]/70 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#b6ff5c] backdrop-blur-sm">
          {project.posterCode}
        </span>
      </div>
      <div className="relative z-10">
        <p className="font-[Space_Grotesk] text-2xl font-bold leading-tight tracking-tight text-[#f5f7f2]">
          {project.title}
        </p>
        <p className="mt-1 line-clamp-1 text-xs text-[#a0aaa0]">
          {project.subtitle}
        </p>
      </div>
    </div>
  )
}

const ProjectCard = ({ project, index, onOpen }) => {
  const cardRef = useRef(null)
  const rafRef = useRef(null)

  const handlePointerMove = (event) => {
    const node = cardRef.current
    if (!node) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }

    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
    const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5

    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null
      node.style.setProperty('--rx', `${(-y * 3.8).toFixed(2)}deg`)
      node.style.setProperty('--ry', `${(x * 3.8).toFixed(2)}deg`)
      node.style.setProperty('--px', `${(-x * 10).toFixed(1)}px`)
      node.style.setProperty('--py', `${(-y * 8).toFixed(1)}px`)
    })
  }

  const handlePointerLeave = () => {
    const node = cardRef.current
    if (!node) return
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--px', '0px')
    node.style.setProperty('--py', '0px')
  }

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <Reveal variant="frame" delay={index * 70}>
      <article
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={(event) => onOpen(project, event)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen(project, event)
          }
        }}
        className="tilt-card-surface glass-card group relative flex h-full cursor-pointer flex-col overflow-hidden p-5 hover:border-[#b6ff5c]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_32px_rgba(182,255,92,0.08)] sm:p-6"
      >
        {/* Poster Header + Rank Numeral */}
        <div className="relative">
          <ProjectPoster project={project} />
          <span
            aria-hidden="true"
            className="rank-numeral pointer-events-none absolute -bottom-4 left-3 z-10 text-6xl sm:text-7xl"
          >
            {project.number}
          </span>
        </div>

        {/* Card Body */}
        <div className="mt-8 flex flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#b6ff5c]">
              {project.category}
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                project.usesFlask
                  ? 'border-[#b6ff5c]/30 bg-[#b6ff5c]/10 text-[#b6ff5c]'
                  : 'border-white/15 bg-white/[0.04] text-[#d5ff9b]'
              }`}
            >
              {project.usesFlask ? <Server size={11} /> : <Layers size={11} />}
              {project.usesFlask ? 'Python Flask' : 'React Only · No Flask'}
            </span>
          </div>

          <h3 className="mt-3 font-[Space_Grotesk] text-2xl font-bold text-[#f5f7f2] transition-colors group-hover:text-[#b6ff5c]">
            {project.title}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-7 text-[#a0aaa0]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={`${project.id}-${tech}`}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                  tech === 'Flask'
                    ? 'border-[#b6ff5c]/35 bg-[#b6ff5c]/10 text-[#b6ff5c]'
                    : 'border-white/10 bg-white/[0.03] text-[#c0c9bd]'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs font-semibold text-[#697369]">
              {project.status}
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#b6ff5c]">
              View Details
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b6ff5c]/30 transition-all duration-300 group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isClosing, setIsClosing] = useState(false)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const triggerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const savedScrollYRef = useRef(0)
  const closeTimerRef = useRef(null)

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(activeFilter))

  const openProjectModal = useCallback((project, event) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    triggerRef.current = event?.currentTarget || null
    savedScrollYRef.current = window.scrollY

    const defaultIndex =
      typeof project.defaultModalScreenshotIndex === 'number' &&
      project.defaultModalScreenshotIndex < project.screenshots.length
        ? project.defaultModalScreenshotIndex
        : 0

    setIsClosing(false)
    setActiveSlideIndex(defaultIndex)
    setSelectedProject(project)
  }, [])

  const closeProjectModal = useCallback(() => {
    if (!selectedProject || isClosing) return
    setIsClosing(true)

    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : MODAL_EXIT_MS

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      setSelectedProject(null)
      setIsClosing(false)
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }))
      }
    }, delay)
  }, [selectedProject, isClosing])

  const showPrevSlide = () => {
    if (!selectedProject || selectedProject.screenshots.length < 2) return
    setActiveSlideIndex((prev) =>
      prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1,
    )
  }

  const showNextSlide = () => {
    if (!selectedProject || selectedProject.screenshots.length < 2) return
    setActiveSlideIndex((prev) =>
      prev === selectedProject.screenshots.length - 1 ? 0 : prev + 1,
    )
  }

  /* Keyboard shortcuts while modal is open */
  useEffect(() => {
    if (!selectedProject) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeProjectModal()
      } else if (
        event.key === 'ArrowLeft' &&
        selectedProject.screenshots.length > 1
      ) {
        setActiveSlideIndex((prev) =>
          prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1,
        )
      } else if (
        event.key === 'ArrowRight' &&
        selectedProject.screenshots.length > 1
      ) {
        setActiveSlideIndex((prev) =>
          prev === selectedProject.screenshots.length - 1 ? 0 : prev + 1,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject, closeProjectModal])

  /* Lock scroll via fixed body & restore exact scrollY when closing modal */
  useEffect(() => {
    if (!selectedProject) return undefined

    const scrollY = savedScrollYRef.current
    const prevPosition = document.body.style.position
    const prevTop = document.body.style.top
    const prevWidth = document.body.style.width
    const prevOverflow = document.body.style.overflow

    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      document.body.style.position = prevPosition
      document.body.style.top = prevTop
      document.body.style.width = prevWidth
      document.body.style.overflow = prevOverflow
      window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' })
    }
  }, [selectedProject])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  const activeShot =
    selectedProject?.screenshots?.[activeSlideIndex] ||
    selectedProject?.screenshots?.[0] ||
    null

  return (
    <section id="projects" className="relative py-16 sm:py-20">
      <div className="section-container">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="up">
              <p className="section-label">PROJECTS</p>
            </Reveal>
            <Reveal variant="mask" delay={80}>
              <h2 className="mt-3 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-5xl">
                Featured <span className="gradient-text">Projects.</span>
              </h2>
            </Reveal>
            <Reveal variant="up" delay={140}>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a0aaa0] sm:text-base">
                Four real builds — three powered by{' '}
                <span className="font-semibold text-[#f5f7f2]">Python Flask</span>{' '}
                (ProjectShield, CodeMentorAI, Event Management System) and one{' '}
                <span className="font-semibold text-[#f5f7f2]">React + Vite</span>{' '}
                frontend explorer (Tamil Movie Explorer, no Flask).
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" delay={160}>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#b6ff5c]">
              <Sparkles size={15} />
              <span>REAL PROJECT SHOWCASE</span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Pills */}
        <Reveal variant="up" delay={180}>
          <div
            className="mb-10 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter projects by stack"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold tracking-wide transition-all duration-300 ${
                    active
                      ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08]'
                      : 'border-white/10 bg-white/[0.03] text-[#a0aaa0] hover:border-[#b6ff5c]/50 hover:text-[#b6ff5c]'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Top 4 Ranked Featured Projects Grid */}
        <div className="grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={openProjectModal}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal (adapted clean obsidian display frame, scroll-preserving) */}
      {selectedProject && (
        <div
          className={`fixed inset-0 z-[110] flex items-center justify-center bg-black/84 p-3 backdrop-blur-md sm:p-6 ${
            isClosing ? 'popup-background-exit' : 'popup-background-animation'
          }`}
          onClick={closeProjectModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#b6ff5c]/25 bg-[#0e140e] shadow-2xl shadow-black/75 ${
              isClosing ? 'popup-content-exit' : 'popup-content-animation'
            }`}
          >
            {/* Top Banner */}
            <div
              className={`relative overflow-hidden border-b border-white/10 bg-gradient-to-br ${selectedProject.accentTone} p-7 sm:p-10`}
            >
              <div className="cinema-grid pointer-events-none absolute inset-0 opacity-40" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project details"
                className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080a08]/75 text-[#f5f7f2] backdrop-blur-md transition-all hover:border-[#b6ff5c] hover:bg-[#b6ff5c] hover:text-[#080a08]"
              >
                <X size={20} />
              </button>

              <div className="relative z-10 pr-12">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded bg-[#b6ff5c] px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-[#080a08]">
                    PROJECT {selectedProject.number}
                  </span>
                  <span className="rounded-full border border-[#b6ff5c]/30 bg-[#080a08]/60 px-3 py-0.5 text-[11px] font-semibold text-[#b6ff5c]">
                    {selectedProject.architecture}
                  </span>
                </div>

                <h2
                  id="project-modal-title"
                  className="mt-4 font-[Space_Grotesk] text-3xl font-bold text-[#f5f7f2] sm:text-4xl"
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#d5ff9b]">
                  {selectedProject.subtitle}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#c0c9bd] sm:text-base">
                  {selectedProject.description}
                </p>
              </div>
            </div>

            <div className="space-y-8 p-6 sm:p-10">
              {/* Interactive Screenshot Showcase inside a sleek Display Bezel */}
              {activeShot && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="section-label">PROJECT PREVIEW</p>
                      <p className="mt-1 text-sm font-semibold text-[#f5f7f2]">
                        {activeShot.label}
                      </p>
                    </div>

                    {selectedProject.screenshots.length > 1 && (
                      <span className="rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/10 px-3 py-1 text-xs font-bold text-[#b6ff5c]">
                        {activeSlideIndex + 1} / {selectedProject.screenshots.length}
                      </span>
                    )}
                  </div>

                  {/* Adapted dark display-screen frame (using real screenshots, no fake video) */}
                  <div className="overflow-hidden rounded-2xl border border-[#b6ff5c]/25 bg-[#080b08] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                    <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0e130e] px-4 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#b6ff5c]/65" />
                      </div>
                      <span className="truncate px-3 font-[Space_Grotesk] text-[10px] font-semibold tracking-[0.18em] text-[#a0aaa0]">
                        {selectedProject.title.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-semibold text-[#697369]">
                        16:9
                      </span>
                    </div>

                    <div className="group/frame relative aspect-video w-full overflow-hidden bg-[#080a08]">
                      <img
                        key={activeShot.src}
                        src={activeShot.src}
                        alt={activeShot.alt}
                        className="screenshot-reveal h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover/frame:scale-[1.02]"
                      />

                      {selectedProject.screenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={showPrevSlide}
                            aria-label="Previous screenshot"
                            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080a08]/80 text-[#f5f7f2] backdrop-blur-md transition-all hover:border-[#b6ff5c] hover:bg-[#b6ff5c] hover:text-[#080a08]"
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <button
                            type="button"
                            onClick={showNextSlide}
                            aria-label="Next screenshot"
                            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080a08]/80 text-[#f5f7f2] backdrop-blur-md transition-all hover:border-[#b6ff5c] hover:bg-[#b6ff5c] hover:text-[#080a08]"
                          >
                            <ChevronRight size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Interactive Image Switcher Controls */}
                  {selectedProject.screenshots.length > 1 && (
                    <div className="space-y-3">
                      <div
                        className="flex flex-wrap gap-2"
                        role="tablist"
                        aria-label={`${selectedProject.title} screenshot switcher`}
                      >
                        {selectedProject.screenshots.map((shot, idx) => {
                          const isCurrent = idx === activeSlideIndex
                          return (
                            <button
                              key={shot.src}
                              type="button"
                              role="tab"
                              aria-selected={isCurrent}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`rounded-full border px-4 py-2 text-xs font-bold transition-all duration-300 ${
                                isCurrent
                                  ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08] shadow-[0_0_20px_rgba(182,255,92,0.22)]'
                                  : 'border-white/10 bg-white/[0.03] text-[#a0aaa0] hover:border-[#b6ff5c]/50 hover:text-[#f5f7f2]'
                              }`}
                            >
                              {shot.label}
                            </button>
                          )
                        })}
                      </div>

                      <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                        {selectedProject.screenshots.map((shot, idx) => {
                          const isCurrent = idx === activeSlideIndex
                          return (
                            <button
                              key={`thumb-${shot.src}`}
                              type="button"
                              onClick={() => setActiveSlideIndex(idx)}
                              aria-label={`View ${shot.label}`}
                              className={`relative aspect-video overflow-hidden rounded-xl border transition-all duration-300 ${
                                isCurrent
                                  ? 'border-[#b6ff5c] shadow-[0_0_18px_rgba(182,255,92,0.25)]'
                                  : 'border-white/10 opacity-60 hover:border-[#b6ff5c]/50 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={shot.src}
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                className="h-full w-full object-cover object-center"
                              />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Objectives */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c]">
                    <Lightbulb size={20} />
                  </div>
                  <h3 className="font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                    Project Objectives
                  </h3>
                </div>
                <div className="space-y-4">
                  {selectedProject.objectives.map((objective, idx) => (
                    <div key={objective} className="flex items-center gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b6ff5c]/12 text-xs font-bold text-[#b6ff5c]">
                        {idx + 1}
                      </span>
                      <p className="text-sm font-semibold text-[#f5f7f2] sm:text-base">
                        {objective}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c]">
                    <Target size={20} />
                  </div>
                  <h3 className="font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                    Key Features
                  </h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <Code2 size={17} className="shrink-0 text-[#b6ff5c]" />
                      <span className="text-sm text-[#c0c9bd]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="mb-4 font-[Space_Grotesk] text-lg font-bold text-[#f5f7f2]">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#b6ff5c]/25 bg-[#b6ff5c]/[0.07] px-4 py-2 text-xs font-semibold text-[#b6ff5c]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
