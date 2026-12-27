import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  GitCommitHorizontal,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import {
  SOLUTION_USE_CASES,
  VERIFIED_CHANGELOG,
  AMPLIFLOW_URLS,
} from '../../data/ampliflowData';

/**
 * NOTE ON TESTIMONIALS & SOCIAL PROOF:
 * Per the live audit of https://ampliflow.in, Ampliflow currently has ZERO verified
 * customer testimonials or customer logos. In strict adherence to factual integrity
 * (never fabricating reviews, quotes, or ratings), this section builds genuine SaaS
 * credibility using verified use cases, real public changelog velocity, and Ampliflow's
 * transparent Founding 100 & founder-led onboarding commitment.
 */
export function TransparencySection() {
  const [activeRole, setActiveRole] = useState<string>('founders');
  const selectedRole =
    SOLUTION_USE_CASES.find((u) => u.id === activeRole) ?? SOLUTION_USE_CASES[0];

  return (
    <section
      id="solutions"
      className="border-y border-zinc-200/80 bg-[#FAFAFB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Built for Real Outbound Teams"
          title="Designed for how you sell — and shipped in the open"
          description="Whether you are a founder winning your first 100 customers or an agency managing client accounts, Ampliflow keeps your outreach steady, isolated, and transparent."
        />

        {/* Interactive Use Cases Switcher */}
        <Reveal delay={0.06} className="mt-12">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex flex-wrap gap-2 border-b border-zinc-100 pb-5">
              {SOLUTION_USE_CASES.map((item) => {
                const isActive = item.id === selectedRole.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveRole(item.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? 'bg-[#171717] text-white shadow-xs'
                        : 'bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200/70 hover:text-[#171717]'
                    }`}
                  >
                    {item.role}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[120px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRole.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid items-center gap-6 lg:grid-cols-12"
                >
                  <div className="lg:col-span-8">
                    <span className="inline-flex items-center rounded-full bg-[#EEF0FE] px-3 py-1 text-xs font-semibold text-[#2F37D9]">
                      {selectedRole.metricBadge}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#171717]">
                      {selectedRole.headline}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {selectedRole.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                    <a
                      href={selectedRole.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2F37D9]/35 hover:text-[#2F37D9]"
                    >
                      Explore for {selectedRole.role}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Bottom 2-Column Verified Proof: Public Changelog + Founding 100 Transparency */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Verified Public Changelog */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F37D9]">
                    <GitCommitHorizontal className="h-4 w-4" />
                    Verified Public Changelog
                  </div>
                  <a
                    href={AMPLIFLOW_URLS.changelog}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 hover:text-[#2F37D9]"
                  >
                    Full changelog
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#171717]">
                  What we’ve shipped recently
                </h3>
                <p className="mt-1 text-sm text-zinc-600">
                  AI drafting, community templates, inbox summaries, and MCP reply
                  workflows — every release is documented publicly.
                </p>

                <div className="mt-5 divide-y divide-zinc-100 border-t border-zinc-100">
                  {VERIFIED_CHANGELOG.map((entry) => (
                    <a
                      key={entry.title}
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-[#2F37D9]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="w-[78px] shrink-0 rounded-md bg-zinc-100 px-2 py-0.5 text-center text-[10px] font-semibold text-zinc-600 group-hover:bg-[#EEF0FE] group-hover:text-[#2F37D9]">
                          {entry.category}
                        </span>
                        <span className="truncate font-medium text-[#171717] group-hover:text-[#2F37D9]">
                          {entry.title}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-zinc-400">
                        {entry.date}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Founding 100 & Honest Transparency Card */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#2F37D9]/20 bg-gradient-to-br from-white via-white to-[#EEF0FE]/60 p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FE] px-3 py-1 text-xs font-semibold text-[#2F37D9]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Founding 100 Cohort · Zero Fake Reviews
                </span>

                <h3 className="mt-4 font-display text-xl font-bold text-[#171717]">
                  Why you won’t see synthetic quotes here
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  Ampliflow launched in 2026 from Bengaluru and San Francisco. Rather
                  than filling this page with made-up testimonials or placeholder star
                  badges, we let you test the real platform free for 7 days and meet the
                  founders directly.
                </p>

                <ul className="mt-5 space-y-2.5 text-xs font-medium text-zinc-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F37D9]" />
                    <span>
                      Free onboarding setup call included on every plan — build your first
                      campaign with a founder.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F37D9]" />
                    <span>
                      First 100 paid customers lock in Founding pricing ($19 Standard /
                      $39 Pro) for life while subscribed.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F37D9]" />
                    <span>
                      Engineered in Bengaluru & San Francisco · Direct support at
                      hi@ampliflow.in.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 border-t border-zinc-200/70 pt-5">
                <a
                  href={AMPLIFLOW_URLS.bookDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2F37D9]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a live demo with a founder
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
