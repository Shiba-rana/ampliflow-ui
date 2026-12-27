import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { PRICING_TIERS, AMPLIFLOW_URLS } from '../../data/ampliflowData';

const COMPARISON_ROWS = [
  { label: 'LinkedIn seats included', standard: '1 seat', pro: '1 seat', agency: '2 seats (+$39/extra)' },
  { label: 'Active campaigns', standard: '5 campaigns', pro: 'Unlimited', agency: 'Unlimited' },
  { label: 'Leads stored', standard: '2,500 leads', pro: '10,000 leads', agency: '50,000 leads' },
  { label: 'Connection requests / day', standard: 'Up to 25', pro: 'Up to 25', agency: 'Up to 25 per seat' },
  { label: 'Messages / day', standard: '25 / day', pro: '50 / day', agency: '80 / day per seat' },
  { label: 'Profile views / day', standard: '50 / day', pro: '80 / day', agency: '100 / day per seat' },
  { label: 'Likes & endorsements / day', standard: '15 / day', pro: '30 / day', agency: '40 / day per seat' },
  { label: 'AI campaign drafting & MCP', standard: '—', pro: 'Included', agency: 'Included' },
  { label: 'Webhooks, REST API & CSV', standard: '—', pro: 'Included', agency: 'Included' },
  { label: 'Analytics retention', standard: '30 days', pro: '90 days', agency: '1 year' },
  { label: 'Safety engine & Unified Inbox', standard: 'Full access', pro: 'Full access', agency: 'Full access + dedupe' },
];

export function PricingSection() {
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Simple, Transparent Pricing"
          title="Founding pricing locked in for as long as you stay subscribed"
          description="Month to month, cancel anytime. Every plan includes a 7-day free trial and the exact same cloud safety engine — no annual lock-in required."
        />

        {/* Founding 100 & Billing Info Pill */}
        <Reveal delay={0.05} className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-zinc-200/90 bg-[#FAFAFB] px-4 py-2.5 text-xs font-medium text-zinc-700">
            <span className="inline-flex items-center gap-1.5 text-[#2F37D9] font-semibold">
              <ShieldCheck className="h-4 w-4" />
              First 100 paid users lock in Founding rates
            </span>
            <span className="hidden h-3.5 w-px bg-zinc-300 sm:block" />
            <span className="inline-flex items-center gap-1.5 text-zinc-600">
              <CreditCard className="h-3.5 w-3.5 text-zinc-400" />
              USD via Dodo Payments · INR via Razorpay (India)
            </span>
          </div>
        </Reveal>

        {/* 3 Pricing Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.06}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 sm:p-8 ${
                  tier.highlighted
                    ? 'border-2 border-[#2F37D9] bg-white shadow-[0_24px_60px_-20px_rgba(47,55,217,0.22)]'
                    : 'border border-zinc-200/90 bg-white hover:border-zinc-300 hover:shadow-[0_16px_40px_-20px_rgba(23,23,23,0.1)]'
                }`}
              >
                {tier.highlighted && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1.5 rounded-t-2xl bg-gradient-to-r from-[#2F37D9] via-indigo-500 to-[#2F37D9]"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#171717]">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          tier.badgeTone === 'brand'
                            ? 'bg-[#2F37D9] text-white'
                            : 'bg-[#EEF0FE] text-[#2F37D9]'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {tier.subtitle}
                  </p>

                  {/* Price Row */}
                  <div className="mt-6 flex items-baseline gap-2.5 border-b border-zinc-100 pb-6">
                    <span className="font-display text-5xl font-bold tracking-[-0.03em] tabular-nums text-[#171717]">
                      ${tier.price}
                    </span>
                    <div className="flex flex-col">
                      {tier.regularPrice && (
                        <span className="text-sm font-medium text-zinc-400 line-through tabular-nums">
                          ${tier.regularPrice}
                        </span>
                      )}
                      <span className="text-xs font-medium text-zinc-500">
                        per month{tier.id === 'agency' ? ' · 2 seats' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                            tier.highlighted
                              ? 'bg-[#EEF0FE] text-[#2F37D9]'
                              : 'bg-zinc-100 text-zinc-700'
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-8 space-y-2.5 pt-4">
                  <a
                    href={tier.ctaHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all active:scale-[0.99] ${
                      tier.highlighted
                        ? 'bg-[#2F37D9] text-white shadow-[0_10px_24px_-8px_rgba(47,55,217,0.5)] hover:bg-[#242BB8]'
                        : 'bg-[#171717] text-white hover:bg-[#2F37D9]'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <p className="text-center text-[11px] text-zinc-500">
                    Not charged today · Cancel anytime in Settings → Billing
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Collapsible Detailed Plan Limits Comparison */}
        <Reveal delay={0.12} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#FAFAFB]">
            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              aria-expanded={showCompare}
              className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-[#171717] transition-colors hover:bg-zinc-100/70"
            >
              <span>Compare daily caps, seats & feature limits across plans</span>
              <ChevronDown
                className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
                  showCompare ? 'rotate-180 text-[#2F37D9]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {showCompare && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-zinc-200/80 bg-white"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-zinc-200/80 bg-[#FAFAFC] text-zinc-500">
                          <th className="px-6 py-3.5 font-semibold">Capability</th>
                          <th className="px-4 py-3.5 font-semibold text-[#171717]">
                            Standard ($19)
                          </th>
                          <th className="px-4 py-3.5 font-semibold text-[#2F37D9]">
                            Pro ($39)
                          </th>
                          <th className="px-4 py-3.5 font-semibold text-[#171717]">
                            Agency ($99)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.label} className="hover:bg-zinc-50/70">
                            <td className="px-6 py-3 font-medium text-zinc-700">
                              {row.label}
                            </td>
                            <td className="px-4 py-3 text-zinc-600">{row.standard}</td>
                            <td className="px-4 py-3 font-medium text-[#171717]">
                              {row.pro}
                            </td>
                            <td className="px-4 py-3 text-zinc-600">{row.agency}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 bg-[#FAFAFC] px-6 py-3.5 text-xs text-zinc-600">
                    <span>Need help picking the right seat configuration?</span>
                    <a
                      href={AMPLIFLOW_URLS.bookDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#2F37D9] hover:underline"
                    >
                      Book a quick demo →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
