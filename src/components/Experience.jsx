import { motion } from 'framer-motion'
import { Briefcase, MapPin, CheckCircle2, TrendingUp } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              02 / Experience
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Career{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                progression
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Hands-on production experience building enterprise Java/Spring Boot backends and React
            web applications — growing from intern to full-time engineer.
          </p>
        </motion.div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, expIdx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: expIdx * 0.08 }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              {/* Company Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                        {exp.company}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          exp.badge === 'Current'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        {exp.badge}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
                      <span>{exp.totalDuration}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {exp.roles.length > 1 && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>Promoted to Full-Time</span>
                  </div>
                )}
              </div>

              {/* Roles Progression Timeline */}
              <div className="mt-6 space-y-8 relative">
                {exp.roles.length > 1 && (
                  <div className="hidden sm:block absolute left-[7px] top-3 bottom-3 w-px bg-[var(--border-strong)]" />
                )}

                {exp.roles.map((role) => (
                  <div
                    key={role.title}
                    className={exp.roles.length > 1 ? 'sm:pl-8 relative' : 'relative'}
                  >
                    {exp.roles.length > 1 && (
                      <span
                        className={`hidden sm:block absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                          role.highlight
                            ? 'border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                        }`}
                      />
                    )}

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h4 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                          {role.title}
                        </h4>
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          {role.type} · {role.duration}
                        </span>
                      </div>
                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                        {role.period}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {role.summary}
                    </p>

                    <ul className="mt-3.5 space-y-2">
                      {role.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
