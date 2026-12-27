
import { useState } from 'react'
import {
  Code2,
  BrainCircuit,
  Database,
  Globe,
  GitBranch,
  Cpu,
  Terminal,
  Layers,
} from 'lucide-react'

const categories = ['All', 'Programming', 'AI & ML', 'Web Development', 'Tools']

const skills = [
  {
    name: 'Python',
    category: 'Programming',
    description: 'Programming and problem solving',
    icon: Terminal,
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    description: 'Interactive web development',
    icon: Code2,
  },
  {
    name: 'Machine Learning',
    category: 'AI & ML',
    description: 'Learning predictive models and algorithms',
    icon: BrainCircuit,
  },
  {
    name: 'Artificial Intelligence',
    category: 'AI & ML',
    description: 'Exploring intelligent technologies',
    icon: Cpu,
  },
  {
    name: 'HTML & CSS',
    category: 'Web Development',
    description: 'Modern web page structure and styling',
    icon: Globe,
  },
  {
    name: 'React',
    category: 'Web Development',
    description: 'Building reusable user interfaces',
    icon: Layers,
  },
  {
    name: 'Git & GitHub',
    category: 'Tools',
    description: 'Version control and collaboration',
    icon: GitBranch,
  },
  {
    name: 'Data Handling',
    category: 'AI & ML',
    description: 'Working with data and datasets',
    icon: Database,
  },
]

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory)

  return (
    <section id="skills" className="relative pt-40 py-28">
      <div className="section-container">

        <div className="mb-14 text-center">
          <p className="section-label">MY TECHNICAL TOOLKIT</p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Skills & <span className="gradient-text">Technologies.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#a0aaa0]">
            Technologies and concepts I'm exploring as I continue
            developing my skills in AI, machine learning and development.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'border-[#b6ff5c] bg-[#b6ff5c] text-[#080a08]'
                  : 'border-white/10 bg-white/[0.03] text-[#a0aaa0] hover:border-[#b6ff5c]/50 hover:text-[#b6ff5c]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon

            return (
              <div
                key={skill.name}
                className="glass-card group flex flex-col items-center p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#b6ff5c]/40 sm:p-11"
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b6ff5c]/10 text-[#b6ff5c] transition-all duration-300 group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {skill.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#a0aaa0]">
                  {skill.description}
                </p>

                <div className="mt-6 h-px w-full bg-white/10 transition-all group-hover:bg-[#b6ff5c]/40" />

                <p className="mt-4 text-xs font-semibold tracking-wider text-[#b6ff5c]">
                  {skill.category.toUpperCase()}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Skills
