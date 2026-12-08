import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, Check, Copy, ArrowUpRight, Command } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, toggleTheme, onCopyEmail, copied, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = NAV_LINKS.map((l) => l.href.slice(1))
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) current = id
        }
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none"
      style={{ paddingTop: 'max(0.85rem, env(safe-area-inset-top))' }}
    >
      <nav
        className={`mx-auto max-w-6xl pointer-events-auto rounded-2xl transition-all duration-300 border ${
          scrolled
            ? 'bg-[var(--bg-surface)]/85 backdrop-blur-xl border-[var(--border-strong)] shadow-lg shadow-black/10 px-4 sm:px-5 py-2.5'
            : 'bg-transparent border-transparent px-2 py-2'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand with Mini Cartoon Avatar */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Himanshu Vishwakarma Home"
          >
            <span className="h-9 w-9 rounded-full overflow-hidden border-2 border-[var(--accent)]/60 bg-[#F5B82E] transition-transform duration-200 group-hover:scale-105">
              <img
                src="/himanshu-avatar.jpg"
                alt="Himanshu"
                className="h-full w-full object-cover object-top scale-[1.08]"
              />
            </span>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {PROFILE.firstName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                Full Stack Dev
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-1 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative block rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/25"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] transition-all cursor-pointer"
              title="Open Quick Command Palette (Ctrl+K)"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              onClick={onCopyEmail}
              className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] transition-all cursor-pointer"
              title="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Email</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[#0B0C0E] hover:brightness-110 transition-all shadow-sm"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex gap-2">
                <button
                  onClick={() => {
                    onCopyEmail()
                    setMobileOpen(false)
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--accent)] py-2.5 text-xs font-semibold text-[#0B0C0E]"
                >
                  Contact Me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
