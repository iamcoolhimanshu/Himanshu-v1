import { motion } from 'framer-motion'
import { GraduationCap, Award, MapPin } from 'lucide-react'
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData'

export default function EducationCerts() {
  return (
    <section id="education" className="py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            05 / Credentials
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education &amp;{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              certifications
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              <span>Academic Background</span>
            </div>

            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--accent)]/40 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-[var(--accent)]">{edu.period}</span>
                  <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {edu.score}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{edu.degree}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3" />
                  {edu.location}
                </p>

                {edu.coursework.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((c) => (
                        <span
                          key={c}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <Award className="h-4 w-4 text-[var(--accent)]" />
              <span>Verified Certifications ({CERTIFICATIONS.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between hover:border-[var(--accent)]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {cert.group}
                    </span>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                      {cert.issuer}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)] leading-snug">
                    {cert.name}
                  </h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
