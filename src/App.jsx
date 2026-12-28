import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import SplashScreen from './components/SplashScreen'
import ProfileSelector from './components/ProfileSelector'
import ScrollProgress from './components/ScrollProgress'
import SectionDivider from './components/SectionDivider'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ContinueExploring from './components/ContinueExploring'
import AboutJourney from './components/AboutJourney'
import Projects from './components/Projects'
import SkillsUniverse from './components/SkillsUniverse'
import ResumeSection from './components/ResumeSection'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { EPISODES, PROFILES } from './data/portfolioData'

const PROFILE_STORAGE_KEY = 'yogesh_portfolio_profile'
const VIEW_STORAGE_KEY = 'yogesh_portfolio_entered'

const getInitialProfileId = () => {
  try {
    const saved = sessionStorage.getItem(PROFILE_STORAGE_KEY)
    if (saved && PROFILES.some((p) => p.id === saved)) return saved
  } catch {
    /* ignore storage errors */
  }
  return 'main'
}

const getInitialViewPhase = () => {
  try {
    if (sessionStorage.getItem(VIEW_STORAGE_KEY) === 'true') {
      return 'portfolio'
    }
  } catch {
    /* ignore storage errors */
  }
  return 'splash'
}

function App() {
  const [viewPhase, setViewPhase] = useState(getInitialViewPhase)
  const [activeProfileId, setActiveProfileId] = useState(getInitialProfileId)
  const [watchedEpisodes, setWatchedEpisodes] = useState([])

  const activeProfile = useMemo(
    () => PROFILES.find((p) => p.id === activeProfileId) || PROFILES[0],
    [activeProfileId],
  )

  const markEpisodeWatched = useCallback((code) => {
    setWatchedEpisodes((prev) => (prev.includes(code) ? prev : [...prev, code]))
  }, [])

  const handlePlayIntro = useCallback(() => {
    setViewPhase('profiles')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleSelectProfile = useCallback((profileId) => {
    setActiveProfileId(profileId)
    try {
      sessionStorage.setItem(PROFILE_STORAGE_KEY, profileId)
      sessionStorage.setItem(VIEW_STORAGE_KEY, 'true')
    } catch {
      /* ignore storage errors */
    }
    setViewPhase('portfolio')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleSwitchProfile = useCallback((profileId) => {
    setActiveProfileId(profileId)
    try {
      sessionStorage.setItem(PROFILE_STORAGE_KEY, profileId)
    } catch {
      /* ignore storage errors */
    }
  }, [])

  const handleOpenProfileSelector = useCallback(() => {
    setViewPhase('profiles')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleWatchAgain = useCallback(() => {
    setWatchedEpisodes([])
    try {
      sessionStorage.removeItem(VIEW_STORAGE_KEY)
    } catch {
      /* ignore storage errors */
    }
    setViewPhase('splash')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  /* Automatically mark sections visited as user scrolls through portfolio */
  useEffect(() => {
    if (viewPhase !== 'portfolio') return undefined

    const idToEp = {
      about: 'ABOUT',
      journey: 'EDUCATION',
      projects: 'PROJECTS',
      skills: 'SKILLS',
      resume: 'RESUME',
      contact: 'CONTACT',
    }

    const targets = Object.keys(idToEp)
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!targets.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && idToEp[entry.target.id]) {
            markEpisodeWatched(idToEp[entry.target.id])
          }
        })
      },
      { rootMargin: '-15% 0px -45% 0px', threshold: 0.1 },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [viewPhase, activeProfile.sectionOrder, markEpisodeWatched])

  /* Render welcome or Choose Your View gates before main portfolio */
  if (viewPhase === 'splash') {
    return <SplashScreen onPlay={handlePlayIntro} />
  }

  if (viewPhase === 'profiles') {
    return (
      <ProfileSelector
        activeProfileId={activeProfile.id}
        onSelectProfile={handleSelectProfile}
        onReplaySplash={() => setViewPhase('splash')}
      />
    )
  }

  const sectionRegistry = {
    about: (
      <AboutJourney
        key={`about-${activeProfile.id}`}
        activeProfile={activeProfile}
      />
    ),
    projects: <Projects key="projects" />,
    skills: (
      <SkillsUniverse
        key={`skills-${activeProfile.id}`}
        activeProfile={activeProfile}
      />
    ),
    resume: (
      <ResumeSection
        key={`resume-${activeProfile.id}`}
        activeProfile={activeProfile}
      />
    ),
  }

  return (
    <div className="min-h-screen bg-[#080a08] text-[#f5f7f2]">
      <ScrollProgress />

      <Navbar
        activeProfile={activeProfile}
        onSwitchProfile={handleSwitchProfile}
        onOpenProfileSelector={handleOpenProfileSelector}
      />

      <main>
        <Hero activeProfile={activeProfile} />

        <ContinueExploring
          activeProfile={activeProfile}
          watchedEpisodes={watchedEpisodes}
          onSelectEpisode={(code) => {
            if (EPISODES.some((ep) => ep.code === code)) {
              markEpisodeWatched(code)
            }
          }}
        />

        {/* Dynamic Profile-Ordered Sections with visual connectors */}
        {activeProfile.sectionOrder.map((key) => (
          <Fragment key={`${key}-${activeProfile.id}`}>
            <SectionDivider />
            {sectionRegistry[key]}
          </Fragment>
        ))}

        <SectionDivider />
        <Contact onWatchAgain={handleWatchAgain} />
      </main>

      <Footer
        activeProfile={activeProfile}
        onOpenProfileSelector={handleOpenProfileSelector}
        onWatchAgain={handleWatchAgain}
      />
    </div>
  )
}

export default App
