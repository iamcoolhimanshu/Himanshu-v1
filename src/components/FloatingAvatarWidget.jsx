import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Check, Mail, Github, Linkedin, ArrowUpRight, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function FloatingAvatarWidget({ onCopyEmail, copied }) {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)

  const handleToggle = () => {
    setOpen((prev) => !prev)
    setSeen(true)
  }

  return (
    <div
      className="fixed z-50 flex flex-col items-end"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        right: 'max(1.25rem, env(safe-area-inset-right))',
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-80 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-xl shadow-2xl shadow-black/30 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-full overflow-hidden border border-[var(--accent)]/60 bg-[#F5B82E]">
                  <img
                    src="/himanshu-avatar.jpg"
                    alt="Himanshu cartoon avatar"
                    className="h-full w-full object-cover object-top scale-[1.08]"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--text-primary)]">{PROFILE.name}</p>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online · {PROFILE.shortLocation}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close quick connect"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] mb-1">
                  <Sparkles className="h-3 w-3" /> Hey there!
                </span>
                <p>
                  Thanks for stopping by my portfolio. I&apos;m currently building enterprise Java,
                  Spring Boot &amp; React systems at <strong>Real IT Solutions Pune</strong>.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={onCopyEmail}
                  className="w-full flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>

                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] py-2 text-xs font-semibold text-[#0B0C0E] hover:brightness-110 transition-all"
                >
                  <span>Send a Message</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Avatar Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggle}
        aria-label="Open quick connect with Himanshu"
        className="relative group flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[#F5B82E] shadow-xl shadow-black/30 cursor-pointer focus:outline-none"
      >
        <div className="h-full w-full rounded-full overflow-hidden">
          <img
            src="/himanshu-avatar.jpg"
            alt="Chat with Himanshu"
            className="h-full w-full object-cover object-top scale-[1.08]"
          />
        </div>
        {!seen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 font-mono text-[10px] font-bold text-white ring-2 ring-[var(--bg-page)]">
            1
          </span>
        )}
        <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Say hi to Himanshu 👋
        </span>
      </motion.button>
    </div>
  )
}
