import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react'
import GithubIcon from './GithubIcon'
import Reveal from './Reveal'
import { PERSONAL_INFO } from '../data/portfolioData'

const Contact = ({ onWatchAgain }) => {
  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="section-container">
        <Reveal variant="frame">
          <div className="glass-card relative overflow-hidden px-7 py-16 text-center sm:px-16 sm:py-24">
          {/* Contact ambient glows */}
          <div className="cinema-grid pointer-events-none absolute inset-0 opacity-35" />
          <div className="animate-glow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#b6ff5c]/[0.11] blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#78e64c]/[0.10] blur-[110px]" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="section-label">GET IN TOUCH</p>

            <h2 className="mt-4 font-[Space_Grotesk] text-4xl font-bold leading-tight text-[#f5f7f2] sm:text-6xl">
              Let&apos;s Build Something{' '}
              <span className="gradient-text">Together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#a0aaa0] sm:text-base">
              Open to Software Developer Internships, collaborations, and
              connecting with people passionate about technology, AI, and
              practical software engineering.
            </p>

            {/* Primary Actions */}
            <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#b6ff5c] px-8 py-4 text-sm font-bold text-[#080a08] shadow-[0_0_32px_rgba(182,255,92,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5f7f2] sm:w-auto"
              >
                <Mail size={17} />
                Say Hello
                <ArrowUpRight size={17} />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-bold text-[#f5f7f2] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b6ff5c] hover:text-[#b6ff5c] sm:w-auto"
              >
                <GithubIcon size={17} />
                View GitHub
                <ArrowUpRight size={17} />
              </a>

              <button
                type="button"
                onClick={onWatchAgain}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#b6ff5c]/35 bg-[#b6ff5c]/[0.08] px-7 py-4 text-sm font-bold text-[#b6ff5c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b6ff5c] hover:text-[#080a08] sm:w-auto"
              >
                <RotateCcw size={16} />
                Back to Home
              </button>
            </div>

            {/* Direct Contact Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-white/10 pt-8 text-xs text-[#a0aaa0] sm:text-sm">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
              >
                <Mail size={14} className="text-[#b6ff5c]" />
                {PERSONAL_INFO.email}
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.collegeEmail}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
              >
                <Mail size={14} className="text-[#78e64c]" />
                {PERSONAL_INFO.collegeEmail}
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#b6ff5c]"
              >
                <Phone size={14} className="text-[#b6ff5c]" />
                {PERSONAL_INFO.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-[#b6ff5c]" />
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
