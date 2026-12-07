import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight, Layers, Check } from 'lucide-react'
import { PROJECTS, PROFILE } from '../data/portfolioData'

export default function Projects() {
  const featuredProjects = PROJECTS.filter((p) => p.featured)
  const categories = ['All', ...new Set(featuredProjects.map((p) => p.category))]
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="py-24 border-t border-[var(--border-subtle)]">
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
              04 / Selected Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">projects</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Full-stack platforms and AI-powered systems engineered with Spring Boot, React, and
              relational databases.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-[#0B0C0E] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden hover:border-[var(--accent)]/50 transition-all duration-300"
              >
                {/* Architectural Visual Banner */}
                <div className="relative h-40 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-6 flex flex-col justify-between">
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-[65px] opacity-30 transition-opacity duration-300 group-hover:opacity-50"
                    style={{ background: project.accent }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/85 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] backdrop-blur-sm">
                      <Layers className="h-3 w-3" style={{ color: project.accent }} />
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {project.architectureTag}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-[var(--accent)] mb-2">
                      {project.subtitle}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <Check className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[#0B0C0E] hover:brightness-110 transition-all"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore all repositories banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-8 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/60 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Want to explore more code &amp; experiments?
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              25+ repositories including SQL Gen, E-Commerce, URL Shortener, Spring Security demos,
              and more on GitHub.
            </p>
          </div>
          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0"
          >
            <Github className="h-4 w-4" />
            <span>View All GitHub Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
