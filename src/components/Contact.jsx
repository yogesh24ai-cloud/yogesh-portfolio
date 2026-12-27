
import { ArrowUpRight } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="relative py-28">
      <div className="section-container">
        <div className="glass-card relative overflow-hidden px-8 py-20 text-center sm:px-20 sm:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#b6ff5c]/10 blur-[100px]" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#78e64c]/10 blur-[90px]" />

          <div className="relative">
            <p className="section-label">GET IN TOUCH</p>

            <h2 className="mt-5 text-4xl font-bold sm:text-6xl">
              Let's Build Something
              <span className="gradient-text"> Together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#a0aaa0]">
              I'm interested in learning, sharing ideas and connecting with
              people who are passionate about technology, AI and innovation.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:yogeshyogesh0307@gmail.com"
                className="inline-flex w-full items-center justify-center gap-5 rounded-full bg-[#b6ff5c] px-8 py-4 font-bold text-[#080a08] transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(182,255,92,0.25)] sm:w-auto"
                style={{ color: '#080a08' }}
              >
                Say Hello
                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://github.com/yogesh24ai-cloud"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-5 rounded-full border border-white/10 px-8 py-4 font-bold text-[#f5f7f2] transition-all duration-300 hover:border-[#b6ff5c] hover:text-[#b6ff5c] sm:w-auto"
              >
                View GitHub
                <ArrowUpRight size={19} />
              </a>
            </div>

            <a
              href="mailto:yogeshyogesh0307@gmail.com"
              className="mt-8 inline-block text-sm text-[#a0aaa0] transition-colors duration-300 hover:text-[#b6ff5c]"
            >
              yogeshyogesh0307@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
