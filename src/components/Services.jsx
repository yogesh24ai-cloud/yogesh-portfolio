
import {
  BrainCircuit,
  Code2,
  Monitor,
  Database,
  ArrowUpRight,
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description:
      'Exploring machine learning algorithms, intelligent systems and AI-powered solutions through practical projects.',
  },
  {
    number: '02',
    icon: Code2,
    title: 'Python Development',
    description:
      'Building programming solutions using Python, strengthening problem-solving skills and exploring real-world applications.',
  },
  {
    number: '03',
    icon: Monitor,
    title: 'Frontend Development',
    description:
      'Creating responsive and engaging web interfaces using React, JavaScript, HTML and CSS.',
  },
  {
    number: '04',
    icon: Database,
    title: 'Data Exploration',
    description:
      'Working with datasets, understanding data patterns and exploring the foundations of data-driven decision-making.',
  },
]

const Services = () => {
  return (
    <section id="services" className="relative py-28">
      <div className="section-container">

        <div className="mb-16 text-center">
          <p className="section-label">WHAT I'M EXPLORING</p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Areas of <span className="gradient-text">Interest.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#a0aaa0]">
            Technologies and domains I'm exploring through learning,
            experimentation and hands-on development.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.number}
                className="glass-card group relative flex flex-col items-center overflow-hidden p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#b6ff5c]/40 sm:p-12"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#b6ff5c]/[0.04] blur-[70px] transition-all group-hover:bg-[#b6ff5c]/10" />

                <div className="relative flex w-full items-center justify-center gap-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b6ff5c]/10 text-[#b6ff5c] transition-all duration-300 group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                    <Icon size={28} />
                  </div>

                  <span className="font-[Space_Grotesk] text-4xl font-bold text-white/10">
                    {service.number}
                  </span>
                </div>

                <div className="relative mt-10 w-full">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-8 text-[#a0aaa0]">
                    {service.description}
                  </p>
                </div>

                <div className="relative mt-8 flex w-full items-center justify-center gap-3 border-t border-white/10 pt-6">
                  <span className="text-xs font-semibold tracking-widest text-[#b6ff5c]">
                    EXPLORE & LEARN
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-[#b6ff5c] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default Services
