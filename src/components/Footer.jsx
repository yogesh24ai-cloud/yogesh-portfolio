import { ArrowUp, ArrowUpRight, RotateCcw, Users } from 'lucide-react'
import { NAV_SECTION_META, PERSONAL_INFO } from '../data/portfolioData'

const Footer = ({ activeProfile, onOpenProfileSelector, onWatchAgain }) => {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: 'Home', href: '#home' },
    ...activeProfile.sectionOrder.map((key) => ({
      label: NAV_SECTION_META[key].label,
      href: NAV_SECTION_META[key].href,
    })),
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="border-t border-white/[0.06] bg-[#080a08]">
      <div className="section-container py-12">
        <div className="flex flex-col items-center gap-7 text-center">
          <a
            href="#home"
            className="font-[Space_Grotesk] text-2xl font-bold tracking-tight text-[#f5f7f2]"
            aria-label="Back to homepage"
          >
            {PERSONAL_INFO.name}
            <span className="text-[#b6ff5c]">.</span>
          </a>

          <p className="max-w-md text-sm leading-7 text-[#a0aaa0]">
            {PERSONAL_INFO.role} · Building practical projects while continuously
            learning modern software development.
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#a0aaa0] transition-colors duration-200 hover:text-[#b6ff5c]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-[#a0aaa0] transition-colors hover:text-[#b6ff5c]"
            >
              Email
              <ArrowUpRight size={14} />
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#a0aaa0] transition-colors hover:text-[#b6ff5c]"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              onClick={onOpenProfileSelector}
              className="inline-flex items-center gap-1.5 text-[#a0aaa0] transition-colors hover:text-[#b6ff5c]"
            >
              <Users size={14} />
              Switch Profile
            </button>
            <button
              type="button"
              onClick={onWatchAgain}
              className="inline-flex items-center gap-1.5 text-[#b6ff5c] transition-colors hover:text-[#f5f7f2]"
            >
              <RotateCcw size={14} />
              Back to Home
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-center text-xs text-[#697369]">
            © {currentYear} {PERSONAL_INFO.name}. Active view:{' '}
            <span className="text-[#a0aaa0]">{activeProfile.label}</span>.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#a0aaa0] transition-colors hover:text-[#b6ff5c]"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-[#b6ff5c]">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
