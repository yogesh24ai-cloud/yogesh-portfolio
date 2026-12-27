
import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Sparkles,
  X,
  Target,
  Lightbulb,
  Code2,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'ProjectSHIELD',
    category: 'AI & ML · PROJECT MANAGEMENT',
    description:
      'An intelligent AI-powered project risk prediction and monitoring application designed to help project teams identify potential risks, monitor progress, and manage project activities more effectively.',
    technologies: [
      'Python',
      'Machine Learning',
      'Flask',
      'Flutter',
      'Android Studio',
      'MySQL',
      'Render',
      'Git',
    ],
    status: 'Featured Project',
    objectives: [
      'Predict Project Risks',
      'Improve Project Monitoring',
    ],
    features: [
      'AI-based project risk prediction',
      'Project progress monitoring',
      'Team collaboration and task management',
      'Individual and team performance tracking',
    ],
  },
  {
    number: '02',
    title: 'Tamil Movie Explorer',
    category: 'WEB DEVELOPMENT · LEARNING PROJECT',
    description:
      'A React-based movie discovery interface created as a hands-on learning project to explore reusable components, interactive interfaces, and modern frontend development.',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Vite'],
    status: 'Learning Project',
    objectives: [
      'Explore React Development',
      'Build an Interactive Interface',
    ],
    features: [
      'Movie information display',
      'Reusable React components',
      'Interactive user interface',
      'Practice with props, state, and arrays',
    ],
  },
  {
    number: '03',
    title: 'CodeMentorAI',
    category: 'AI · HOBBY PROJECT',
    description:
      'An AI-powered Python code correction and learning assistant. Users can paste incorrect Python code and receive suggested corrections, explanations of mistakes, coding guidance, and recommendations for improvement using the Gemini API.',
    technologies: [
      'Python',
      'HTML',
      'CSS',
      'Gemini API',
      'Render',
      'Git',
    ],
    status: 'Hobby Project',
    objectives: [
      'Identify and Correct Coding Errors',
      'Help Users Learn from Mistakes',
    ],
    features: [
      'Python code analysis',
      'AI-generated code corrections',
      'Explanations of coding mistakes',
      'Suggestions for better coding practices',
    ],
  },
  {
    number: '04',
    title: 'Event Management System',
    category: 'WEB DEVELOPMENT · DATABASE PROJECT',
    description:
      'A web-based platform designed to simplify event creation, booking, and management. It provides a centralized way to organize event information and maintain booking records using a MySQL database.',
    technologies: [
      'Python',
      'MySQL',
      'HTML',
      'CSS',
      'Render',
      'Git',
    ],
    status: 'Web Application',
    objectives: [
      'Simplify Event Creation and Booking',
      'Centralize Booking Management',
    ],
    features: [
      'Event creation and management',
      'Event booking',
      'Booking record management',
      'MySQL database integration',
    ],
  },
]

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  return (
    <section id="projects" className="relative py-28">
      <div className="section-container">

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label">MY RECENT WORK</p>

            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Featured <span className="gradient-text">Projects.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#a0aaa0]">
              A collection of projects where I explore ideas,
              apply my knowledge and develop practical skills.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-[#b6ff5c]">
            <Sparkles size={18} />
            <span>Learning through building</span>
          </div>
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setSelectedProject(project)
                }
              }}
              style={{
                animationDelay: `${Number(project.number) * 120}ms`,
              }}
              className="project-card-animation glass-card group relative flex cursor-pointer flex-col items-center overflow-hidden p-9 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#b6ff5c]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b6ff5c] sm:p-11"
            >
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b6ff5c]/[0.04] blur-[80px] transition-all duration-500 group-hover:bg-[#b6ff5c]/[0.10]" />

              <div className="relative flex w-full items-center justify-center gap-6">
                <span className="font-[Space_Grotesk] text-4xl font-bold text-white/10">
                  {project.number}
                </span>

                <span className="rounded-full border border-[#b6ff5c]/20 bg-[#b6ff5c]/[0.06] px-4 py-2 text-xs font-semibold text-[#b6ff5c]">
                  {project.status}
                </span>
              </div>

              <div className="relative mt-12 w-full flex-1">
                <p className="text-xs font-bold tracking-[2px] text-[#b6ff5c]">
                  {project.category}
                </p>

                <h3 className="mt-4 font-[Space_Grotesk] text-xl font-bold text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#a0aaa0]">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-2">
                  {project.technologies.map((technology, index) => (
                    <span
                      key={`${technology}-${index}`}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#c0c9bd]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-10 flex w-full items-center justify-center gap-4 border-t border-white/10 pt-6">
                <span className="text-sm font-semibold text-[#b6ff5c]">
                  View Project Details
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b6ff5c]/30 text-[#b6ff5c] transition-all duration-300 group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                  <ArrowUpRight size={21} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="popup-background-animation fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="popup-content-animation relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#b6ff5c]/20 bg-[#101610] p-7 shadow-2xl shadow-black/50 sm:p-12"
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#a0aaa0] transition-all hover:border-[#b6ff5c] hover:bg-[#b6ff5c] hover:text-[#080a08]"
            >
              <X size={20} />
            </button>

            <div className="pr-12">
              <p className="text-xs font-bold tracking-[2px] text-[#b6ff5c]">
                PROJECT {selectedProject.number} · {selectedProject.category}
              </p>

              <h2
                id="project-modal-title"
                className="mt-5 font-[Space_Grotesk] text-3xl font-bold text-white sm:text-4xl"
              >
                {selectedProject.title}
              </h2>

              <p className="mt-6 max-w-3xl text-base leading-8 text-[#a0aaa0]">
                {selectedProject.description}
              </p>
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.025] p-7 sm:p-9">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c]">
                  <Lightbulb size={23} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Project Objectives
                </h3>
              </div>

              <div className="space-y-6">
                {selectedProject.objectives.map((objective, index) => (
                  <div key={index} className="flex items-center gap-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b6ff5c]/10 text-sm font-bold text-[#b6ff5c]">
                      {index + 1}
                    </span>

                    <h4 className="text-base font-semibold leading-7 text-white">
                      {objective}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c]">
                  <Target size={23} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Key Features
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {selectedProject.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5"
                  >
                    <Code2
                      size={19}
                      className="shrink-0 text-[#b6ff5c]"
                    />

                    <span className="text-sm leading-7 text-[#c0c9bd]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <h3 className="mb-6 text-xl font-bold text-white">
                Technologies Used
              </h3>

              <div className="flex flex-wrap gap-3">
                {selectedProject.technologies.map((technology, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-[#b6ff5c]/20 bg-[#b6ff5c]/[0.06] px-4 py-3 text-sm font-medium text-[#b6ff5c]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-8 pb-2 text-center">
              <p className="text-sm leading-7 text-[#a0aaa0]">
                Project screenshots and additional links will be added soon.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
