import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Database, Layers, Smartphone, Wrench, Sparkles } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const ICONS = {
  backend: Code2,
  frontend: Layers,
  database: Database,
  'mobile-ai': Smartphone,
  tools: Wrench,
}

export default function Skills() {
  const [selected, setSelected] = useState('all')

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected)

  return (
    <section id="skills" className="py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              03 / Technical Stack
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Tools &amp;{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                capabilities
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelected('all')}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                selected === 'all'
                  ? 'bg-[var(--accent)] text-[#0B0C0E] border-[var(--accent)] font-semibold'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]/50'
              }`}
            >
              All Stack
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                  selected === cat.id
                    ? 'bg-[var(--accent)] text-[#0B0C0E] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => {
              const Icon = ICONS[cat.id] || Sparkles
              return (
                <motion.div
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--accent)]/40 transition-colors ${
                    cat.id === 'backend' && selected === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {cat.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cat.tagline}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
