import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  UserCheck,
  MessageSquare,
  CalendarCheck2,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

type PeriodKey = '7d' | '30d' | '90d';

interface AnalyticsDataset {
  label: string;
  invitesSent: number;
  acceptanceRate: string;
  replyRate: string;
  bookedCalls: number;
  series: { label: string; invites: number; accepts: number; replies: number }[];
  funnel: { stage: string; count: number; pct: string; width: string }[];
}

const ANALYTICS_DATA: Record<PeriodKey, AnalyticsDataset> = {
  '7d': {
    label: 'Last 7 days',
    invitesSent: 158,
    acceptanceRate: '38.6%',
    replyRate: '14.5%',
    bookedCalls: 6,
    series: [
      { label: 'Mon', invites: 23, accepts: 9, replies: 3 },
      { label: 'Tue', invites: 25, accepts: 10, replies: 4 },
      { label: 'Wed', invites: 22, accepts: 8, replies: 3 },
      { label: 'Thu', invites: 24, accepts: 10, replies: 4 },
      { label: 'Fri', invites: 25, accepts: 11, replies: 5 },
      { label: 'Sat', invites: 19, accepts: 6, replies: 2 },
      { label: 'Sun', invites: 20, accepts: 7, replies: 2 },
    ],
    funnel: [
      { stage: 'Profiles Visited', count: 312, pct: '100%', width: '100%' },
      { stage: 'Invites Sent', count: 158, pct: '50.6%', width: '68%' },
      { stage: 'Accepted', count: 61, pct: '38.6%', width: '44%' },
      { stage: 'Replied', count: 23, pct: '14.5%', width: '26%' },
      { stage: 'Marked Booked', count: 6, pct: '3.8%', width: '12%' },
    ],
  },
  '30d': {
    label: 'Last 30 days',
    invitesSent: 642,
    acceptanceRate: '36.9%',
    replyRate: '13.4%',
    bookedCalls: 21,
    series: [
      { label: 'W1', invites: 148, accepts: 51, replies: 17 },
      { label: 'W2', invites: 162, accepts: 59, replies: 21 },
      { label: 'W3', invites: 164, accepts: 62, replies: 23 },
      { label: 'W4', invites: 168, accepts: 65, replies: 25 },
    ],
    funnel: [
      { stage: 'Profiles Visited', count: 1290, pct: '100%', width: '100%' },
      { stage: 'Invites Sent', count: 642, pct: '49.8%', width: '66%' },
      { stage: 'Accepted', count: 237, pct: '36.9%', width: '42%' },
      { stage: 'Replied', count: 86, pct: '13.4%', width: '24%' },
      { stage: 'Marked Booked', count: 21, pct: '3.3%', width: '11%' },
    ],
  },
  '90d': {
    label: 'Last 90 days',
    invitesSent: 1890,
    acceptanceRate: '35.8%',
    replyRate: '12.9%',
    bookedCalls: 58,
    series: [
      { label: 'Oct', invites: 610, accepts: 208, replies: 72 },
      { label: 'Nov', invites: 638, accepts: 229, replies: 83 },
      { label: 'Dec', invites: 642, accepts: 240, replies: 89 },
    ],
    funnel: [
      { stage: 'Profiles Visited', count: 3840, pct: '100%', width: '100%' },
      { stage: 'Invites Sent', count: 1890, pct: '49.2%', width: '66%' },
      { stage: 'Accepted', count: 677, pct: '35.8%', width: '41%' },
      { stage: 'Replied', count: 244, pct: '12.9%', width: '23%' },
      { stage: 'Marked Booked', count: 58, pct: '3.1%', width: '10%' },
    ],
  },
};

export function AnalyticsSection() {
  const [period, setPeriod] = useState<PeriodKey>('30d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data = ANALYTICS_DATA[period];
  const maxVal = Math.max(...data.series.map((s) => s.invites));

  return (
    <section
      id="analytics"
      className="border-t border-zinc-200/80 bg-[#FAFAFB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            eyebrow="Campaign Analytics"
            title="Measure every step from profile view to booked call"
            description="See acceptance rates, reply rates, pending invites, and A/B message winners in one view — with 30 days to 1 year of history depending on your plan."
          />
          <Reveal delay={0.08} className="shrink-0">
            <a
              href={AMPLIFLOW_URLS.analytics}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#2F37D9]/35 hover:text-[#2F37D9]"
            >
              Explore Analytics
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        {/* Analytics Workspace Card */}
        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(23,23,23,0.12)]">
            {/* Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 bg-[#FAFAFC] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="font-display text-base font-bold text-[#171717]">
                  Outreach Performance Overview
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500">
                  <Info className="h-3 w-3" /> Interactive sample preview
                </span>
              </div>

              <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 text-xs font-semibold">
                {(['7d', '30d', '90d'] as PeriodKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setPeriod(key);
                      setHoveredIdx(null);
                    }}
                    className={`rounded-lg px-3 py-1.5 transition-colors ${
                      period === key
                        ? 'bg-[#171717] text-white'
                        : 'text-zinc-600 hover:text-[#171717]'
                    }`}
                  >
                    {key === '7d' ? '7 Days' : key === '30d' ? '30 Days' : '90 Days'}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {/* Top 4 Metrics */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: 'Invites Sent',
                    value: data.invitesSent.toLocaleString(),
                    note: 'Within 25/day safety cap',
                    icon: TrendingUp,
                    tone: 'text-[#2F37D9] bg-[#EEF0FE]',
                  },
                  {
                    label: 'Acceptance Rate',
                    value: data.acceptanceRate,
                    note: 'Per-step invite performance',
                    icon: UserCheck,
                    tone: 'text-emerald-700 bg-emerald-50',
                  },
                  {
                    label: 'Reply Rate',
                    value: data.replyRate,
                    note: 'Auto-paused upon answer',
                    icon: MessageSquare,
                    tone: 'text-violet-700 bg-violet-50',
                  },
                  {
                    label: 'Booked Conversations',
                    value: String(data.bookedCalls),
                    note: 'Marked booked in Inbox',
                    icon: CalendarCheck2,
                    tone: 'text-amber-700 bg-amber-50',
                  },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-500">
                          {metric.label}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg ${metric.tone}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <motion.p
                        key={`${period}-${metric.label}`}
                        initial={{ opacity: 0.4, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-2 font-display text-3xl font-bold tabular-nums text-[#171717]"
                      >
                        {metric.value}
                      </motion.p>
                      <p className="mt-1 text-[11px] text-zinc-500">{metric.note}</p>
                    </div>
                  );
                })}
              </div>

              {/* Charts Row */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                {/* Activity Bar Chart */}
                <div className="min-w-0 rounded-2xl border border-zinc-200/80 bg-white p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#171717]">
                        Outreach Activity ({data.label})
                      </h3>
                      <p className="text-xs text-zinc-500">
                        Hover any bar group to inspect invites, accepts, and replies
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-xs bg-[#2F37D9]/25" />
                        Invites
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-xs bg-[#2F37D9]" />
                        Accepted
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" />
                        Replied
                      </span>
                    </div>
                  </div>

                  {/* Interactive Hover Readout */}
                  <div className="mt-4 flex h-8 items-center justify-between rounded-lg bg-[#FAFAFC] px-3 text-xs">
                    {hoveredIdx !== null && data.series[hoveredIdx] ? (
                      <>
                        <span className="font-semibold text-[#171717]">
                          {data.series[hoveredIdx].label}
                        </span>
                        <span className="font-mono tabular-nums text-zinc-600">
                          {data.series[hoveredIdx].invites} invites ·{' '}
                          <span className="text-[#2F37D9]">
                            {data.series[hoveredIdx].accepts} accepted
                          </span>{' '}
                          ·{' '}
                          <span className="text-emerald-600">
                            {data.series[hoveredIdx].replies} replies
                          </span>
                        </span>
                      </>
                    ) : (
                      <span className="text-zinc-500">
                        Consistent daily pacing inside working hours · 30d–1yr retention by plan
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex h-52 items-end justify-between gap-3 border-b border-zinc-100 pb-2 pt-2">
                    {data.series.map((item, idx) => (
                      <div
                        key={`${period}-${item.label}`}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={`flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2 rounded-lg px-1 pt-2 transition-colors ${
                          hoveredIdx === idx ? 'bg-[#EEF0FE]/45' : ''
                        }`}
                      >
                        <div className="flex h-40 w-full items-end justify-center gap-1.5">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(item.invites / maxVal) * 100}%` }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="w-3 rounded-t-md bg-[#2F37D9]/25 sm:w-4"
                          />
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(item.accepts / maxVal) * 100}%` }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="w-3 rounded-t-md bg-[#2F37D9] sm:w-4"
                          />
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(item.replies / maxVal) * 100}%` }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="w-3 rounded-t-md bg-emerald-500 sm:w-4"
                          />
                        </div>
                        <span className="text-xs font-medium text-zinc-500">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conversion Funnel */}
                <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-5 lg:col-span-5">
                  <div>
                    <h3 className="text-sm font-bold text-[#171717]">
                      Step-by-Step Conversion Funnel
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Identify exactly which sequence step earns replies
                    </p>

                    <div className="mt-5 space-y-3.5">
                      {data.funnel.map((row, idx) => (
                        <div key={row.stage}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#171717]">
                              {row.stage}
                            </span>
                            <span className="font-mono tabular-nums text-zinc-600">
                              <strong className="text-[#171717]">
                                {row.count.toLocaleString()}
                              </strong>{' '}
                              ({row.pct})
                            </span>
                          </div>
                          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
                            <motion.div
                              key={`${period}-${row.stage}`}
                              initial={{ width: 0 }}
                              animate={{ width: row.width }}
                              transition={{
                                duration: 0.5,
                                delay: idx * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`h-full rounded-full ${
                                idx === 4
                                  ? 'bg-emerald-500'
                                  : idx >= 2
                                  ? 'bg-[#2F37D9]'
                                  : 'bg-[#2F37D9]/45'
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-3.5 text-xs text-zinc-600">
                    <strong className="text-[#171717]">History by plan:</strong> Standard
                    includes 30 days, Pro includes 90 days, and Agency keeps a full 1 year
                    of per-step campaign analytics.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
