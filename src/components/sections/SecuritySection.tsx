import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Wifi,
  PauseOctagon,
  MessageSquareOff,
  Clock,
  Gauge,
  Timer,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

const SIX_CHECKS = [
  {
    number: '01',
    title: 'Healthy connection',
    description:
      'Verifies your LinkedIn session before every task. If LinkedIn asks to reconnect or flags anything, campaigns pause automatically.',
    icon: Wifi,
  },
  {
    number: '02',
    title: 'Master pause switch',
    description:
      'One click in Settings halts every outgoing action across your workspace immediately — nothing queues silently behind your back.',
    icon: PauseOctagon,
  },
  {
    number: '03',
    title: 'No reply yet',
    description:
      'Stops a lead’s sequence the instant they answer, and never opens a second thread with someone you have already messaged.',
    icon: MessageSquareOff,
  },
  {
    number: '04',
    title: 'Your working hours',
    description:
      'Sends strictly on the days and hours you configure in your own timezone, so activity matches a real human workday.',
    icon: Clock,
  },
  {
    number: '05',
    title: 'Today’s daily cap',
    description:
      'Hard-capped at 25 connection requests per day per account on every plan — varied slightly day to day and reset at local midnight.',
    icon: Gauge,
  },
  {
    number: '06',
    title: 'Randomized human gap',
    description:
      'Waits 30–75 seconds for profile views and 1.5–4 minutes between invites or messages. Zero robotic bursts or fixed-interval timers.',
    icon: Timer,
  },
];

type PacingPreset = 'gentle' | 'balanced' | 'overlimit';

const PACING_PRESETS: Record<
  PacingPreset,
  {
    label: string;
    invites: string;
    hours: string;
    gaps: string;
    score: number;
    status: string;
    tone: 'emerald' | 'indigo' | 'amber';
    note: string;
  }
> = {
  gentle: {
    label: 'Warm-up (15/day)',
    invites: '15 invites / day',
    hours: 'Mon–Fri · 9:00 AM–5:00 PM',
    gaps: '2.0–4.0 min random gaps',
    score: 98,
    status: 'Safe to run',
    tone: 'emerald',
    note: 'Ideal for newer LinkedIn profiles or accounts returning from an outreach pause.',
  },
  balanced: {
    label: 'Standard Max (25/day)',
    invites: '25 invites / day (hard cap)',
    hours: 'Mon–Fri · 9:00 AM–5:30 PM',
    gaps: '1.5–4.0 min random gaps',
    score: 94,
    status: 'Safe to run',
    tone: 'indigo',
    note: 'Ampliflow’s ceiling across every plan — naturally varied slightly from day to day.',
  },
  overlimit: {
    label: 'Unchecked Burst (60/day)',
    invites: 'Blocked at 25 / day',
    hours: '24/7 continuous sending',
    gaps: 'Fixed 10s intervals',
    score: 38,
    status: 'Blocked by Safety Engine',
    tone: 'amber',
    note: 'Ampliflow refuses unsafe burst configs — plans scale messages and views, never reckless invite spikes.',
  },
};

export function SecuritySection() {
  const [preset, setPreset] = useState<PacingPreset>('balanced');
  const activePreset = PACING_PRESETS[preset];

  return (
    <section id="security" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Narrative + Interactive Safety Gauge */}
          <div className="min-w-0 lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="Account Safety & Responsible Automation"
              title="Built to protect your LinkedIn account — on every plan"
              description="Plans change your volume limits, never your protection. Every account runs on the same cloud safety engine designed to behave like a careful human."
            />

            {/* Honest Risk Statement */}
            <Reveal delay={0.08} className="mt-6">
              <div className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFB] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Our honest stance on LinkedIn safety
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                  “No tool can promise zero risk, and we will not pretend otherwise.
                  Ampliflow is built to behave like a careful person — running inside
                  your working hours, leaving random gaps, and stopping the moment
                  someone replies.”
                </p>
                <a
                  href={AMPLIFLOW_URLS.safety}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2F37D9] hover:text-[#242BB8]"
                >
                  Read our full safety architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            {/* Interactive Safety Score Inspector */}
            <Reveal delay={0.12} className="mt-5">
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#171717]">
                    Live Safety Score Preview (0–100)
                  </p>
                  <span className="text-[11px] text-zinc-500">Select a pacing profile</span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50 p-1">
                  {(Object.keys(PACING_PRESETS) as PacingPreset[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreset(key)}
                      className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                        preset === key
                          ? 'bg-[#171717] text-white'
                          : 'text-zinc-600 hover:text-[#171717]'
                      }`}
                    >
                      {key === 'gentle'
                        ? 'Warm-up'
                        : key === 'balanced'
                        ? 'Standard'
                        : 'Burst'}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      {activePreset.tone === 'amber' ? (
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />
                      )}
                      <span
                        className={`text-xs font-bold ${
                          activePreset.tone === 'amber'
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {activePreset.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#171717]">
                      {activePreset.invites}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {activePreset.hours} · {activePreset.gaps}
                    </p>
                  </div>

                  <div className="text-right">
                    <motion.span
                      key={preset}
                      initial={{ scale: 0.9, opacity: 0.5 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-bold tabular-nums ring-1 ${
                        activePreset.tone === 'amber'
                          ? 'bg-amber-50 text-amber-700 ring-amber-200'
                          : 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                      }`}
                    >
                      {activePreset.score}
                    </motion.span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                  {activePreset.note}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right 6 Pre-Action Safety Checks Grid */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <div className="flex items-center justify-between pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  6 Automated Checks Before Every Single Action
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" /> Cloud enforced
                </span>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {SIX_CHECKS.map((check, index) => {
                const Icon = check.icon;
                return (
                  <Reveal key={check.number} delay={index * 0.05}>
                    <div className="group h-full rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-200 hover:border-[#2F37D9]/35 hover:shadow-[0_14px_32px_-16px_rgba(23,23,23,0.12)]">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF0FE] text-[#2F37D9] transition-colors group-hover:bg-[#2F37D9] group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs font-bold text-zinc-300">
                          CHECK {check.number}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-[#171717]">
                        {check.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        {check.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
