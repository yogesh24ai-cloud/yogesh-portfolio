
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home')

  useEffect(() => {
    const handleHashChange = () => setActiveHash(window.location.hash || '#home')
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navLinks = [
    { name: 'Home', to: '#home' },
    { name: 'About', to: '#about' },
    { name: 'Skills', to: '#skills' },
    { name: 'Projects', to: '#projects' },
    { name: 'Services', to: '#services' },
  ]

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/[0.06] bg-[#080a08]/85 backdrop-blur-xl">
      <div className="section-container flex h-20 items-center justify-between">

        <a href="#home" className="font-[Space_Grotesk] text-2xl font-bold tracking-tight">
          YOGESH R<span className="text-[#b6ff5c]">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.to}
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#b6ff5c] ${
                activeHash === link.to ? 'text-[#b6ff5c]' : 'text-[#a0aaa0]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-[#b6ff5c] px-5 py-3 text-sm font-bold text-[#080a08] transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(182,255,92,0.25)] md:flex"
        >
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/[0.06] bg-[#0e120e] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.to}
                onClick={() => setIsOpen(false)}
                className={`text-base transition-colors hover:text-[#b6ff5c] ${
                  activeHash === link.to ? 'text-[#b6ff5c]' : 'text-[#a0aaa0]'
                }`}
              >
                {link.name}
              </a>
            ))}

              <a
                href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-[#b6ff5c] px-5 py-3 font-bold text-[#080a08]"
            >
              Let's Talk
              <ArrowUpRight size={18} />
              </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
