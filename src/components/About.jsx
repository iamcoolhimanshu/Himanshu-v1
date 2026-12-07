import { motion } from 'framer-motion'
import { Server, Layers, Smartphone, Cpu, Globe } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const PILLARS = [
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: 'Spring Boot, Spring Security (JWT & OAuth2), Hibernate/JPA, and optimized MySQL/PostgreSQL schemas.',
  },
  {
    icon: Layers,
    title: 'Full Stack Delivery',
    desc: 'Responsive React & TypeScript interfaces seamlessly wired to clean, well-documented REST APIs.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Expansion',
    desc: 'Actively building Android & Flutter applications connected to scalable backend services.',
  },
  {
    icon: Cpu,
    title: 'AI-Assisted Systems',
    desc: 'Integrating Spring AI, Groq AI, and intelligent automation into real-world business workflows.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            01 / About
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Engineering reliable software from{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              database to interface
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed text-base">
              {PROFILE.aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Metrics & Languages Bento Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PROFILE.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between hover:border-[var(--accent)]/40 transition-colors"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {stat.label}
                </span>
                <div className="mt-3">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{stat.sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Languages Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                <Globe className="h-4 w-4 text-[var(--accent)]" />
                <span>Languages</span>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                {PROFILE.languages.map((lang) => (
                  <span key={lang.name} className="text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">{lang.name}</strong> ·{' '}
                    {lang.level}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4 Engineering Pillars */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 hover:border-[var(--accent)]/40 transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pillar.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
