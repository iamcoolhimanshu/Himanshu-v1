import { useState, useEffect } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import EducationCerts from './components/EducationCerts'
import Contact from './components/Contact'
import FloatingAvatarWidget from './components/FloatingAvatarWidget'
import CommandPalette from './components/CommandPalette'
import { PROFILE } from './data/portfolioData'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('hv-theme') || 'dark'
  })
  const [copied, setCopied] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('hv-theme', theme)
    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0B0C0E' : '#F7F5F0')
    }
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-[#0B0C0E]">
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent)] z-[60]"
        />

        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
          copied={copied}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main>
          <Hero theme={theme} onCopyEmail={handleCopyEmail} copied={copied} />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <EducationCerts />
          <Contact onCopyEmail={handleCopyEmail} copied={copied} />
        </main>

        <FloatingAvatarWidget onCopyEmail={handleCopyEmail} copied={copied} />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
        />
      </div>
    </MotionConfig>
  )
}
