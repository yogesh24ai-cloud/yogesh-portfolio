
import { ArrowUp, ArrowUpRight } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { name: 'Home', to: '#home' },
    { name: 'About', to: '#about' },
    { name: 'Skills', to: '#skills' },
    { name: 'Projects', to: '#projects' },
    { name: 'Services', to: '#services' },
    { name: 'Contact', to: '#contact' },
  ]

  return (
    <footer className="border-t border-white/[0.06] bg-[#080a08]">
      <div className="section-container py-10 sm:py-12">

        <div className="flex flex-col items-center gap-7 text-center">

          <a
            href="#home"
            className="font-[Space_Grotesk] text-2xl font-bold tracking-tight"
            aria-label="Back to homepage"
          >
            YOGESH R<span className="text-[#b6ff5c]">.</span>
          </a>

          <p className="max-w-md text-sm leading-7 text-[#a0aaa0]">
            AI & ML student building useful projects while learning
            modern software development.
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.to}
                className="text-sm font-medium text-[#a0aaa0] transition-colors duration-300 hover:text-[#b6ff5c]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-7">
            <a
              href="mailto:yogeshyogesh0307@gmail.com"
              className="group flex items-center gap-2 text-sm text-[#a0aaa0] transition-colors duration-300 hover:text-[#b6ff5c]"
            >
              Email
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://github.com/yogesh24ai-cloud"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 text-sm text-[#a0aaa0] transition-colors duration-300 hover:text-[#b6ff5c]"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-center text-sm text-[#697369]">
            © {currentYear} Yogesh R. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm font-medium text-[#a0aaa0] transition-colors duration-300 hover:text-[#b6ff5c]"
          >
            Back to top
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 hover:border-[#b6ff5c]">
              <ArrowUp size={16} />
            </span>
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
