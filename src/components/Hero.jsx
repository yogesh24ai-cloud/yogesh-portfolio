
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Sparkles,
} from 'lucide-react'

import heroImage from '../assets/hero.png'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-32 sm:pb-28 sm:pt-36"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#b6ff5c]/[0.06] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#78e64c]/[0.06] blur-[140px]" />

      <div className="section-container relative z-10 grid items-center gap-20 lg:grid-cols-2">

        <div className="animate-fade-in">

          <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-[#b6ff5c]/20 bg-[#b6ff5c]/[0.05] px-5 py-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#b6ff5c]" />
            <span className="text-xs font-semibold tracking-widest text-[#b6ff5c]">
              ASPIRING AI & ML ENGINEER
            </span>
          </div>

          <p className="mb-5 text-lg font-medium text-[#a0aaa0]">
            Hello, I'm
          </p>

          <h1 className="font-[Space_Grotesk] text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl xl:text-8xl">
            YOGESH <span className="gradient-text">R</span>
          </h1>

          <h2 className="mt-9 max-w-xl text-2xl font-semibold leading-snug sm:text-4xl">
            Exploring <span className="gradient-text">Artificial Intelligence.</span>
            <br />
            Building What's Next.
          </h2>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#a0aaa0] sm:text-lg">
            I'm an Artificial Intelligence and Machine Learning student
            passionate about exploring intelligent technologies, solving
            problems, and turning ideas into meaningful projects.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-5">

            <a
              href="#projects"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#b6ff5c] px-8 py-4 font-bold text-[#080a08] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Explore My Work
              <ArrowUpRight size={19} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#b6ff5c]/40 bg-transparent px-8 py-4 font-semibold text-[#b6ff5c] transition-all duration-300 hover:-translate-y-1 hover:bg-[#b6ff5c] hover:text-[#080a08]"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </a>

          </div>

          <a
            href="#about"
            className="mt-20 flex items-center gap-4 text-sm text-[#697369] transition-colors hover:text-[#b6ff5c]"
          >
            <ArrowDown size={17} className="animate-bounce text-[#b6ff5c]" />
            <span className="tracking-widest">SCROLL TO EXPLORE</span>
          </a>

        </div>

        <div className="relative mx-auto w-full max-w-[430px] lg:mt-8">

          <div className="absolute inset-0 scale-90 rounded-full bg-[#b6ff5c]/10 blur-[110px]" />

          <div className="animate-float relative mx-auto w-full max-w-[370px]">

            <div className="absolute -inset-3 rotate-3 rounded-[2rem] border border-[#b6ff5c]/20" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#b6ff5c]/30 bg-[#121812] shadow-[0_0_60px_rgba(182,255,92,0.10)]">

              <img
                src={heroImage}
                alt="Yogesh - AI and ML Student"
                className="h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080a08]/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xs font-semibold tracking-[3px] text-[#b6ff5c]">
                  ASPIRING AI & ML ENGINEER
                </p>
                <p className="mt-2 font-[Space_Grotesk] text-2xl font-bold text-white">
                  YOGESH R
                </p>
              </div>

            </div>

            <div className="absolute -right-5 top-12 rounded-2xl border border-white/10 bg-[#121812]/90 p-4 shadow-xl backdrop-blur-xl">
              <Sparkles size={24} className="text-[#b6ff5c]" />
            </div>

            <div className="absolute -left-5 bottom-24 rounded-2xl border border-white/10 bg-[#121812]/90 p-4 shadow-xl backdrop-blur-xl">
              <BrainCircuit size={24} className="text-[#b6ff5c]" />
            </div>

            <div className="absolute -bottom-7 right-3 flex items-center gap-2 rounded-xl border border-[#b6ff5c]/20 bg-[#121812]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
              <Code2 size={18} className="text-[#b6ff5c]" />
              <p className="text-xs font-bold tracking-wider text-white">
                THINK SMART · BUILD SMART
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
