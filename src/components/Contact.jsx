import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, Copy, Check, ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { DoodleUnderline } from './Doodles'

const TOPICS = ['Full-Time Role', 'Freelance / Project', 'Collaboration', 'Just Saying Hi']

export default function Contact({ onCopyEmail, copied }) {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [pandaWave, setPandaWave] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[${form.topic}] Portfolio Message from ${form.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Hi Himanshu,\n\n${form.message}\n\n---\nFrom: ${form.name}\nEmail: ${form.email}`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="pt-24 pb-12 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            06 / Get In Touch
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Let&apos;s build something{' '}
            <span className="relative inline-block font-serif italic font-normal text-[var(--accent)]">
              meaningful
              <DoodleUnderline className="absolute -bottom-2 left-0 w-full text-[var(--accent)]/80" />
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[var(--text-secondary)]">
            Whether it&apos;s a challenging backend problem, a full-stack product, or a great
            engineering conversation — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                onClick={onCopyEmail}
                className="shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)]/50 transition-colors cursor-pointer"
                title="Copy email"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Phone
                </p>
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Interactive Message Form with Peeking Caped Panda Mascot */}
          <div className="lg:col-span-7 relative mt-10 lg:mt-0">
            {/* Cute Peeking Panda Perched on Top-Right Edge */}
            <motion.button
              type="button"
              onClick={() => setPandaWave((v) => !v)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4, scale: 1.04 }}
              transition={{ duration: 0.5 }}
              aria-label="Cute caped panda mascot"
              className="group absolute -top-20 sm:-top-24 right-4 sm:right-8 z-20 cursor-pointer focus:outline-none"
            >
              <span
                className={`pointer-events-none absolute -top-9 right-2 whitespace-nowrap rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] shadow-lg transition-all duration-200 ${
                  pandaWave
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                }`}
              >
                {pandaWave ? 'Ready to ship code! 🚀' : 'Say hi to Himanshu! 🐼'}
              </span>
              <img
                src="/panda-mascot.png"
                alt="Cute caped panda mascot peeking over contact card"
                className="w-32 sm:w-40 h-auto drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] select-none"
              />
            </motion.button>

            <form
              onSubmit={handleSubmit}
              className="relative z-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
            >
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                What&apos;s this about?
              </label>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic) => {
                  const active = form.topic === topic
                  return (
                    <button
                      type="button"
                      key={topic}
                      onClick={() => setForm({ ...form, topic })}
                      className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                        active
                          ? 'bg-[var(--accent)] text-[#0B0C0E] border-[var(--accent)] font-semibold'
                          : 'bg-[var(--bg-elevated)]/50 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent)]/50'
                      }`}
                    >
                      {topic}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/50 px-4 py-3 sm:py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your.email@domain.com"
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/50 px-4 py-3 sm:py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message, project details, or opportunity here..."
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/50 px-4 py-3 sm:py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[var(--text-muted)]">
                Opens your email client pre-addressed to Himanshu.
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#0B0C0E] hover:brightness-110 transition-all shadow-md cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold text-[var(--accent)]">{PROFILE.initials}</span>
            <span>·</span>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Crafted with React &amp; Tailwind.
            </span>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </footer>
      </div>
    </section>
  )
}
