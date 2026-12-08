import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  User,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Copy,
  Github,
  Linkedin,
  X,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function CommandPalette({ open, onClose, theme, toggleTheme, onCopyEmail }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open) setQuery('')
  }, [open])

  const actions = [
    { label: 'Go to About', group: 'Navigate', icon: User, run: () => (window.location.hash = '#about') },
    { label: 'Go to Experience', group: 'Navigate', icon: Briefcase, run: () => (window.location.hash = '#experience') },
    { label: 'Go to Technical Stack', group: 'Navigate', icon: Code2, run: () => (window.location.hash = '#skills') },
    { label: 'Go to Projects', group: 'Navigate', icon: FolderGit2, run: () => (window.location.hash = '#projects') },
    { label: 'Go to Education & Certs', group: 'Navigate', icon: GraduationCap, run: () => (window.location.hash = '#education') },
    { label: 'Go to Contact', group: 'Navigate', icon: Mail, run: () => (window.location.hash = '#contact') },
    {
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      group: 'Quick Actions',
      icon: theme === 'dark' ? Sun : Moon,
      run: toggleTheme,
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      group: 'Quick Actions',
      icon: Copy,
      run: onCopyEmail,
    },
    {
      label: 'Open GitHub Profile',
      group: 'Social',
      icon: Github,
      run: () => window.open(PROFILE.github, '_blank', 'noreferrer'),
    },
    {
      label: 'Open LinkedIn Profile',
      group: 'Social',
      icon: Linkedin,
      run: () => window.open(PROFILE.linkedin, '_blank', 'noreferrer'),
    },
  ]

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-12 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="flex-1 bg-transparent text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                onClick={onClose}
                className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60dvh] sm:max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[var(--text-muted)]">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        item.run()
                        onClose()
                      }}
                      className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 opacity-80" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {item.group}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>Quick Command Palette</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
