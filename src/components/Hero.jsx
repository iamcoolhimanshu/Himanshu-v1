import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  Copy,
  Check,
  Code2,
  Smile,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import ParticleCanvas from './ParticleCanvas'
import { DoodleUnderline, DoodleArrow, DoodleSparkle } from './Doodles'

const TYPEWRITER_PHRASES = [
  'Java & Spring Boot Architecture',
  'Full Stack React Development',
  'AI-Powered Backend Systems',
  'Android & REST API Engineering',
]

const CODE_TABS = [
  {
    id: 'java',
    filename: 'Developer.java',
    lang: 'Java 21 · Spring Boot',
    lines: [
      { num: 1, content: '@Service', color: 'text-[var(--accent)]' },
      { num: 2, content: 'public class HimanshuVishwakarma {', color: 'text-[var(--text-primary)]' },
      { num: 3, content: '  private final String role = "Jr. Full Stack Developer";', color: 'text-[var(--text-secondary)]' },
      { num: 4, content: '  private final String company = "Real IT Solutions Pune";', color: 'text-[var(--text-secondary)]' },
      { num: 5, content: '  private final List<String> core = List.of(', color: 'text-[var(--text-secondary)]' },
      { num: 6, content: '      "Java", "Spring Boot", "React", "MySQL", "Spring AI"', color: 'text-emerald-500' },
      { num: 7, content: '  );', color: 'text-[var(--text-secondary)]' },
      { num: 8, content: '', color: '' },
      { num: 9, content: '  public SystemDesign buildScalableApp() {', color: 'text-[var(--text-primary)]' },
      { num: 10, content: '    return Architecture.clean().secureWithJWT().ship();', color: 'text-sky-500' },
      { num: 11, content: '  }', color: 'text-[var(--text-primary)]' },
      { num: 12, content: '}', color: 'text-[var(--text-primary)]' },
    ],
  },
  {
    id: 'json',
    filename: 'stack.json',
    lang: 'JSON · Capabilities',
    lines: [
      { num: 1, content: '{', color: 'text-[var(--text-primary)]' },
      { num: 2, content: '  "backend": ["Spring Boot", "Spring Security", "Hibernate"],', color: 'text-emerald-500' },
      { num: 3, content: '  "frontend": ["React.js", "TypeScript", "Tailwind CSS"],', color: 'text-sky-500' },
      { num: 4, content: '  "database": ["MySQL", "PostgreSQL"],', color: 'text-[var(--accent)]' },
      { num: 5, content: '  "mobile": ["Android", "Flutter"],', color: 'text-orange-500' },
      { num: 6, content: '  "ai": ["Spring AI", "Groq AI", "AI Workflows"],', color: 'text-violet-500' },
      { num: 7, content: '  "location": "Varanasi, UP, India"', color: 'text-[var(--text-secondary)]' },
      { num: 8, content: '}', color: 'text-[var(--text-primary)]' },
    ],
  },
  {
    id: 'shell',
    filename: 'status.sh',
    lang: 'Terminal · Live',
    lines: [
      { num: 1, content: '$ whoami --verbose', color: 'text-[var(--accent)]' },
      { num: 2, content: '> Himanshu Vishwakarma (B.Tech CSE · AKTU 2026)', color: 'text-[var(--text-primary)]' },
      { num: 3, content: '$ git log -n 2 --oneline', color: 'text-[var(--accent)]' },
      { num: 4, content: 'a92f4c1 feat: promoted to Jr. Full Stack Dev @ RIS', color: 'text-emerald-500' },
      { num: 5, content: '7e1d0b8 feat: shipping enterprise Spring Boot + React', color: 'text-[var(--text-secondary)]' },
      { num: 6, content: '$ echo $CURRENTLY_EXPLORING', color: 'text-[var(--accent)]' },
      { num: 7, content: '> Android Apps · Spring AI · System Design', color: 'text-sky-500' },
    ],
  },
]

function useTypewriter(phrases) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIdx]
    const speed = deleting ? 32 : 62

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1)
        setText(next)
        if (next === current) {
          setTimeout(() => setDeleting(true), 1700)
        }
      } else {
        const next = current.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setPhraseIdx((prev) => (prev + 1) % phrases.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [text, deleting, phraseIdx, phrases])

  return text
}

export default function Hero({ theme, onCopyEmail, copied }) {
  const typedText = useTypewriter(TYPEWRITER_PHRASES)
  const [viewMode, setViewMode] = useState('avatar') // 'avatar' | 'code'
  const [activeTab, setActiveTab] = useState('java')

  const currentCode = CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0]

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex items-center pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Interactive Constellation Particle Network */}
      <ParticleCanvas theme={theme} />

      {/* Warm Ambient Spotlight */}
      <div
        className="pointer-events-none absolute -top-28 right-1/4 h-[460px] w-[460px] rounded-full blur-[130px] opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-3.5 py-1.5 backdrop-blur-md mb-6 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {PROFILE.headline}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-mono text-sm sm:text-base font-medium text-[var(--accent)] mb-2"
            >
              Hi There, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]"
            >
              {PROFILE.firstName}{' '}
              <span className="relative inline-block font-serif italic font-normal text-[var(--accent)]">
                {PROFILE.lastName}
                <DoodleUnderline className="absolute -bottom-2.5 left-0 w-full text-[var(--accent)]/85" />
              </span>
            </motion.h1>

            {/* Real Typewriter Line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-6 flex flex-wrap items-center gap-2 text-base sm:text-xl font-semibold"
            >
              <span className="text-[var(--text-secondary)]">I Am Into</span>
              <span className="font-mono text-[var(--accent)]">
                {typedText}
                <span className="ml-0.5 inline-block h-5 w-[2px] align-middle bg-[var(--accent)] animate-pulse" />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#about"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 sm:px-6 py-3 text-sm font-semibold text-[#0B0C0E] shadow-lg shadow-[var(--accent-glow)] hover:brightness-110 transition-all"
              >
                About Me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                onClick={onCopyEmail}
                className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 backdrop-blur-sm px-4 py-3 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/60 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="text-emerald-500">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Circular Social Icon Row + Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E] transition-all shadow-sm"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E] transition-all shadow-sm"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E] transition-all shadow-sm"
              >
                <Mail className="h-4 w-4" />
              </a>
              <span className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 font-mono text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{PROFILE.shortLocation}</span>
              </span>
            </motion.div>
          </div>

          {/* Right Stage: Cartoon Avatar <-> Live Code Card Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <AnimatePresence mode="wait">
              {viewMode === 'avatar' ? (
                <motion.div
                  key="avatar-stage"
                  initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, rotate: 2 }}
                  transition={{ duration: 0.35 }}
                  className="relative flex items-center justify-center py-6 px-4"
                >
                  {/* Hand-drawn doodle note + arrow */}
                  <div className="hidden sm:flex items-center gap-1 absolute -top-2 -left-4 text-[var(--accent)]">
                    <span className="font-serif italic text-lg -rotate-6">that&apos;s me!</span>
                    <DoodleArrow className="w-14 h-9 mt-2" />
                  </div>

                  {/* Doodle sparkles */}
                  <DoodleSparkle className="absolute top-6 right-2 w-6 h-6 text-[var(--accent)] animate-pulse" />
                  <DoodleSparkle className="absolute bottom-8 left-2 w-4 h-4 text-[var(--accent)]/70" />

                  {/* Dashed orbital ring (sized safely for 360px+ phones through iPad & desktop) */}
                  <div className="pointer-events-none absolute h-[256px] w-[256px] sm:h-[336px] sm:w-[336px] lg:h-[368px] lg:w-[368px] rounded-full border border-dashed border-[var(--accent)]/35 animate-[spin_40s_linear_infinite]" />

                  {/* Main Circular Cartoon Avatar */}
                  <motion.div
                    whileHover={{ scale: 1.03, rotate: 1.5 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="relative h-56 w-56 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full p-2 bg-gradient-to-br from-[#F5B82E] via-[var(--accent)] to-amber-600 shadow-2xl shadow-[var(--accent-glow)]"
                  >
                    <div className="h-full w-full rounded-full overflow-hidden bg-[#F5B82E] ring-4 ring-[var(--bg-page)]">
                      <img
                        src="/himanshu-avatar.jpg"
                        alt="Himanshu Vishwakarma illustrated developer avatar waving"
                        className="h-full w-full object-cover object-top scale-[1.06]"
                      />
                    </div>
                  </motion.div>

                  {/* Floating Doodle Tech Pills — safe bounds on mobile, offset on tablet/desktop */}
                  <motion.div
                    animate={{ y: [0, -7, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute left-0 sm:-left-6 bottom-3 sm:bottom-8 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[11px] sm:text-xs font-semibold text-[var(--text-primary)] shadow-lg"
                  >
                    ☕ Java &amp; Spring
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                    className="absolute right-0 sm:-right-6 top-6 sm:top-12 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[11px] sm:text-xs font-semibold text-[var(--text-primary)] shadow-lg"
                  >
                    ⚛ React · AI
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="code-stage"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full mt-10 sm:mt-12"
                >
                  {/* Peeking Caped Panda on the Code Card */}
                  <motion.img
                    src="/panda-mascot.png"
                    alt="Caped panda mascot peeking over code card"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -top-16 sm:-top-20 right-4 z-20 w-28 sm:w-32 h-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] select-none"
                  />
                  <div className="relative z-10 w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl shadow-black/25 overflow-hidden">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>{currentCode.lang}</span>
                    </div>
                  </div>

                  <div className="flex border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/30 px-2 pt-2 gap-1">
                    {CODE_TABS.map((tab) => {
                      const active = tab.id === activeTab
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-3 py-1.5 rounded-t-lg font-mono text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--bg-surface)] text-[var(--accent)] border-t border-x border-[var(--border-subtle)]'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {tab.filename}
                        </button>
                      )
                    })}
                  </div>

                  <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto min-h-[258px]">
                    <div className="space-y-1">
                      {currentCode.lines.map((line) => (
                        <div key={line.num} className="flex gap-3">
                          <span className="select-none w-5 text-right text-[var(--text-muted)]/50">
                            {line.num}
                          </span>
                          <span className={`whitespace-pre ${line.color}`}>{line.content}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sleek Avatar <-> Code View Switcher */}
            <div className="mt-5 inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 p-1 backdrop-blur-md shadow-sm">
              <button
                onClick={() => setViewMode('avatar')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                  viewMode === 'avatar'
                    ? 'bg-[var(--accent)] text-[#0B0C0E] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Smile className="h-3.5 w-3.5" />
                <span>Avatar</span>
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                  viewMode === 'code'
                    ? 'bg-[var(--accent)] text-[#0B0C0E] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Code Card</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
