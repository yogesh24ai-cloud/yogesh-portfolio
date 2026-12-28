import { useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowUpRight, ChevronDown, Users } from 'lucide-react'
import {
  NAV_SECTION_META,
  PERSONAL_INFO,
  PROFILES,
} from '../data/portfolioData'

const Navbar = ({
  activeProfile,
  onSwitchProfile,
  onOpenProfileSelector,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const dropdownRef = useRef(null)

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    ...activeProfile.sectionOrder.map((key) => ({
      id: key,
      label: NAV_SECTION_META[key].label,
      href: NAV_SECTION_META[key].href,
    })),
  ]

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', ...activeProfile.sectionOrder, 'contact']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [activeProfile.sectionOrder])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false)
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.07] bg-[#080a08]/92 backdrop-blur-xl shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-[#080a08]/90 via-[#080a08]/45 to-transparent'
      }`}
    >
      <div className="section-container flex h-20 items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 font-[Space_Grotesk] text-xl font-bold tracking-tight text-[#f5f7f2] sm:text-2xl"
        >
          <span>
            {PERSONAL_INFO.name}
            <span className="text-[#b6ff5c]">.</span>
          </span>
          <span className="hidden rounded border border-[#b6ff5c]/25 bg-[#b6ff5c]/[0.08] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.2em] text-[#b6ff5c] xl:inline-block">
            {PERSONAL_INFO.portfolioSubtitle}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 hover:text-[#b6ff5c] ${
                  isActive ? 'text-[#b6ff5c]' : 'text-[#a0aaa0]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#b6ff5c]" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Desktop Controls */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Profile Switcher Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen((prev) => !prev)}
              aria-expanded={isProfileMenuOpen}
              aria-haspopup="menu"
              aria-label={`Active profile: ${activeProfile.label}. Switch profile`}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121812]/80 px-3 py-1.5 text-xs font-semibold text-[#f5f7f2] transition-all hover:border-[#b6ff5c]/50"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b6ff5c] text-[10px] font-extrabold text-[#080a08]">
                {activeProfile.initials}
              </span>
              <span>{activeProfile.label}</span>
              <ChevronDown
                size={14}
                className={`text-[#a0aaa0] transition-transform ${
                  isProfileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isProfileMenuOpen && (
              <div
                role="menu"
                className="popup-content-animation absolute right-0 mt-2.5 w-60 rounded-2xl border border-[#b6ff5c]/20 bg-[#0e120e]/98 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl"
              >
                <p className="px-3 py-2 text-[10px] font-bold tracking-[0.2em] text-[#697369]">
                  SWITCH PROFILE VIEW
                </p>
                {PROFILES.map((profile) => {
                  const selected = profile.id === activeProfile.id
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onSwitchProfile(profile.id)
                        setIsProfileMenuOpen(false)
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? 'bg-[#b6ff5c]/12 text-[#b6ff5c]'
                          : 'text-[#f5f7f2] hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                          selected
                            ? 'bg-[#b6ff5c] text-[#080a08]'
                            : 'border border-white/10 bg-[#121812] text-[#a0aaa0]'
                        }`}
                      >
                        {profile.initials}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">{profile.label}</span>
                        <span className="block truncate text-[11px] text-[#a0aaa0]">
                          {profile.subtitle}
                        </span>
                      </span>
                    </button>
                  )
                })}
                <div className="my-1.5 h-px bg-white/10" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsProfileMenuOpen(false)
                    onOpenProfileSelector()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#a0aaa0] transition-colors hover:bg-white/[0.05] hover:text-[#b6ff5c]"
                >
                  <Users size={14} />
                  Choose Your View
                </button>
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#b6ff5c] px-5 py-2.5 text-sm font-bold text-[#080a08] transition-all duration-300 hover:bg-[#f5f7f2] hover:shadow-[0_0_24px_rgba(182,255,92,0.28)]"
          >
            Let&apos;s Talk
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121812]/80 text-[#f5f7f2] md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-t border-white/[0.08] bg-[#0e120e]/98 px-6 py-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium transition-colors hover:text-[#b6ff5c] ${
                  activeId === link.id ? 'text-[#b6ff5c]' : 'text-[#a0aaa0]'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="my-1 h-px bg-white/10" />

            <p className="text-[10px] font-bold tracking-[0.2em] text-[#697369]">
              ACTIVE VIEW: {activeProfile.label.toUpperCase()}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PROFILES.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => {
                    onSwitchProfile(profile.id)
                    setIsOpen(false)
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    profile.id === activeProfile.id
                      ? 'border-[#b6ff5c] bg-[#b6ff5c]/15 text-[#b6ff5c]'
                      : 'border-white/10 bg-white/[0.03] text-[#a0aaa0]'
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#b6ff5c] px-5 py-3 text-sm font-bold text-[#080a08]"
            >
              Let&apos;s Talk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
