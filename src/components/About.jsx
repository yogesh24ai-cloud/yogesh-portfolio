
import { BrainCircuit, Lightbulb, Rocket, GraduationCap, BookOpen } from 'lucide-react'

const highlights = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description: 'Exploring intelligent systems and machine learning concepts.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    description: 'Learning new concepts and finding practical solutions.',
  },
  {
    icon: Rocket,
    title: 'Building Projects',
    description: 'Turning ideas into practical applications through hands-on development.',
  },
]

function About() {
  return (
    <section id="about" className="relative overflow-hidden py-36">
      <div className="section-container">

        <div className="mb-16">
          <p className="section-label">GET TO KNOW ME</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            About <span className="gradient-text">Me.</span>
          </h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          <div>
            <div className="mb-7 flex items-center gap-4">
              <GraduationCap size={24} className="text-[#b6ff5c]" />
              <span className="text-sm font-semibold tracking-widest text-[#b6ff5c]">
                THIRD YEAR AI & ML STUDENT
              </span>
            </div>

            <h3 className="font-[Space_Grotesk] text-3xl font-semibold leading-snug sm:text-4xl">
              Curious Mind.
              <br />
              <span className="gradient-text">Passionate Learner.</span>
            </h3>

            <p className="mt-7 text-base leading-8 text-[#a0aaa0]">
              I'm an AI & Machine Learning student passionate about exploring
              technology, solving problems, and building practical applications.
              I enjoy learning new technologies and turning ideas into projects.
            </p>

            <div className="glass-card mt-8 p-6 sm:p-7">
              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c]">
                  <BookOpen size={23} />
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#b6ff5c]">
                    EDUCATION
                  </p>

                  <h4 className="mt-3 text-lg font-bold text-white">
                    B.E. - Artificial Intelligence & Machine Learning
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#a0aaa0]">
                    Dr T Thimmiah Institute of Technology, KGF
                  </p>

                  <p className="mt-2 text-sm font-medium text-[#b6ff5c]">
                    Affiliated to Visvesvaraya Technological University (VTU)
                  </p>
                </div>

              </div>
            </div>

            <a
              href="#projects"
              className="group mt-9 inline-flex items-center gap-3 font-semibold text-[#b6ff5c] transition-all hover:gap-5"
            >
              Explore My Projects
              <span className="text-xl">↗</span>
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">

            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className={`glass-card group flex flex-col items-center p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#b6ff5c]/40 sm:p-9 ${
                    index === 0 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#b6ff5c]/10 text-[#b6ff5c] transition-all group-hover:bg-[#b6ff5c] group-hover:text-[#080a08]">
                    <Icon size={25} />
                  </div>

                  <h4 className="text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#a0aaa0]">
                    {item.description}
                  </p>
                </div>
              )
            })}

          </div>

        </div>
      </div>
    </section>
  )
}

export default About