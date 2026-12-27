import {
  Sparkles,
  GitBranch,
  Wand2,
  Inbox,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Platform"
          title="Everything you need to run safe, high-reply LinkedIn outreach"
          description="Purpose-built workflows that replace brittle browser scripts with AI-assisted campaign drafting, cloud execution, and unified reply management."
        />

        {/* Asymmetric 6-Card Bento Grid */}
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* 1. AI Campaign Builder (Wide 7 cols) */}
          <Reveal className="lg:col-span-7">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF0FE] text-[#2F37D9]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                    61 templates + AI drafting
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  AI Campaign Builder
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
                  Describe who you want to reach in one sentence. AI asks up to three
                  quick questions, then drafts your audience, sequence, and messages —
                  or start from 61 reviewed templates across 9 goals.
                </p>
              </div>

              {/* Mini UI Preview */}
              <div className="mt-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4">
                <div className="flex items-start gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 sm:items-center">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F37D9] sm:mt-0" />
                  <span className="min-w-0 leading-snug sm:truncate">
                    “Reach VP Sales at 20–100 person SaaS teams hiring SDRs in the US”
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { label: 'Audience criteria', status: 'Drafted' },
                    { label: '4-step sequence', status: 'Safe pacing' },
                    { label: '3 message variants', status: 'A/B ready' },
                  ].map((pill) => (
                    <div
                      key={pill.label}
                      className="rounded-lg border border-zinc-200/80 bg-white px-2.5 py-2"
                    >
                      <p className="truncate text-[11px] font-semibold text-[#171717]">
                        {pill.label}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                        <CheckCircle2 className="h-3 w-3" />
                        {pill.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. Automated LinkedIn Sequences (5 cols) */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                    <GitBranch className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                    Visual canvas
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  Automated LinkedIn Sequences
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Combine profile visits, likes, skill endorsements, invites, messages,
                  InMails, and conditional branches on connected, replied, or open profile.
                </p>
              </div>

              {/* Mini Node Sequence */}
              <div className="mt-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-3.5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs">
                    <span className="font-medium text-[#171717]">1. Visit Profile & Like Post</span>
                    <span className="font-mono text-[10px] text-zinc-400">Day 1</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF0FE] px-2 py-0.5 text-[10px] font-semibold text-[#2F37D9]">
                      <Clock className="h-2.5 w-2.5" /> Wait 1 working day · Branch on Connected
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-2 text-[11px]">
                      <p className="font-semibold text-emerald-800">If accepted</p>
                      <p className="text-emerald-700">Send A/B Follow-up</p>
                    </div>
                    <div className="rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-[11px]">
                      <p className="font-semibold text-zinc-700">If open profile</p>
                      <p className="text-zinc-500">Send Free InMail</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 3. Smart Personalization (5 cols) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Wand2 className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                    <Lock className="h-3 w-3" /> Launch Guard
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  Smart Personalization
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Templates highlight the exact lines only you can write. Launch stays
                  locked until every placeholder is filled, so broken tokens never leave
                  your account.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-3.5 text-xs">
                <p className="leading-relaxed text-zinc-700">
                  Hi{' '}
                  <span className="rounded bg-[#EEF0FE] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#2F37D9]">
                    {'{{first_name}}'}
                  </span>
                  , noticed{' '}
                  <span className="rounded bg-[#EEF0FE] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#2F37D9]">
                    {'{{company}}'}
                  </span>{' '}
                  is scaling outbound — we built a{' '}
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-900">
                    [your_value_prop]
                  </span>
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-zinc-200/70 pt-2.5 text-[11px]">
                  <span className="font-medium text-amber-700">
                    1 custom field remaining
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-zinc-200/70 px-2 py-0.5 font-semibold text-zinc-600">
                    <Lock className="h-3 w-3" /> Launch locked
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4. Unified Inbox (7 cols) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Inbox className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                    AI summaries · Every plan
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  Unified Inbox
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
                  Every reply from every campaign lands in one view. Filter by Needs reply,
                  Interested, Booked, and Done, read an AI thread summary with the next
                  suggested step, and answer in seconds.
                </p>
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#171717]">Nadia Rhodes</p>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Interested
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    “Sounds timely — could you send over pricing for 3 seats?”
                  </p>
                  <p className="mt-2 text-[10px] font-medium text-[#2F37D9]">
                    Sequence auto-paused · Seen 2m ago
                  </p>
                </div>

                <div className="rounded-xl border border-[#2F37D9]/20 bg-[#EEF0FE]/45 p-3.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2F37D9]">
                    <Sparkles className="h-3 w-3" /> AI Thread Summary
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-700">
                    Prospect asked for 3-seat pricing. Suggested next step: share Agency
                    plan ($99 for 2 seats + $39 extra seat) and offer a 15-min call.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 5. Campaign Analytics (6 cols) */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <BarChart3 className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                    Per-step & A/B testing
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  Campaign Analytics
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Track acceptance and reply rates by campaign and by step. Split sends
                  between two message variants and double down on the opener that converts.
                </p>
              </div>

              <div className="mt-6 space-y-2.5 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4">
                {[
                  { label: 'Variant A · Direct question', rate: 16.4, width: '78%', winner: true },
                  { label: 'Variant B · Case study opener', rate: 10.2, width: '48%', winner: false },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#171717]">{row.label}</span>
                      <span className="font-mono font-semibold tabular-nums text-zinc-700">
                        {row.rate}% reply
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200/80">
                      <div
                        className={`h-full rounded-full ${
                          row.winner ? 'bg-[#2F37D9]' : 'bg-zinc-400'
                        }`}
                        style={{ width: row.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 6. Account Safety (6 cols) */}
          <Reveal delay={0.14} className="lg:col-span-6">
            <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#2F37D9]/30 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.12)] sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    Same engine on every plan
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#171717]">
                  Account Safety
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Cloud-based execution with strict 25 invites/day caps, timezone working
                  hours, randomized gaps (30–75s views, 1.5–4m messages), and instant
                  auto-pause on reply.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white font-display text-base font-bold text-emerald-700 shadow-xs ring-1 ring-emerald-200">
                    96
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#171717]">
                      Safe to run · 6/6 checks active
                    </p>
                    <p className="text-[11px] text-zinc-600">
                      Working hours 09:00–17:30 · Master pause ready
                    </p>
                  </div>
                </div>
                <a
                  href="#security"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950"
                >
                  Inspect checks
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
