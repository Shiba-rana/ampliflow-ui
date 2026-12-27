import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  PauseCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  MessageSquare,
  Send,
  Calendar,
} from 'lucide-react';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

type RangeKey = '7d' | '30d';

const HERO_CHART_DATA: Record<
  RangeKey,
  {
    invitesToday: string;
    acceptance: string;
    acceptanceDelta: string;
    replyRate: string;
    replyDelta: string;
    bars: { label: string; invites: number; accepts: number; replies: number }[];
  }
> = {
  '7d': {
    invitesToday: '19 / 25',
    acceptance: '38.4%',
    acceptanceDelta: '+4.2%',
    replyRate: '14.8%',
    replyDelta: '+2.9%',
    bars: [
      { label: 'Mon', invites: 22, accepts: 9, replies: 3 },
      { label: 'Tue', invites: 24, accepts: 10, replies: 4 },
      { label: 'Wed', invites: 21, accepts: 8, replies: 3 },
      { label: 'Thu', invites: 25, accepts: 11, replies: 5 },
      { label: 'Fri', invites: 23, accepts: 9, replies: 4 },
      { label: 'Sat', invites: 8, accepts: 4, replies: 2 },
      { label: 'Sun', invites: 19, accepts: 7, replies: 3 },
    ],
  },
  '30d': {
    invitesToday: '19 / 25',
    acceptance: '36.1%',
    acceptanceDelta: '+5.8%',
    replyRate: '13.2%',
    replyDelta: '+3.4%',
    bars: [
      { label: 'W1', invites: 18, accepts: 6, replies: 2 },
      { label: 'W2', invites: 21, accepts: 8, replies: 3 },
      { label: 'W3', invites: 23, accepts: 9, replies: 4 },
      { label: 'W4', invites: 25, accepts: 11, replies: 5 },
      { label: 'W5', invites: 24, accepts: 10, replies: 4 },
      { label: 'W6', invites: 22, accepts: 9, replies: 4 },
      { label: 'Now', invites: 25, accepts: 12, replies: 5 },
    ],
  },
};

const ACTIVE_CAMPAIGNS = [
  {
    id: 'founders',
    name: 'B2B SaaS Founders (Seed–A)',
    status: 'Running',
    step: 'Step 2 · Personalized follow-up',
    accepted: '41%',
    replies: 14,
    aiRecipient: 'Danielle Wilson · Founder @ Arclight',
    aiMessage:
      'Hi Danielle — saw Arclight just expanded its engineering hub. Curious how you are handling outbound LinkedIn pipeline without hiring a full SDR pod yet?',
  },
  {
    id: 'agencies',
    name: 'Outbound Agencies — Multi-seat',
    status: 'Running',
    step: 'Step 1 · Connection invite',
    accepted: '35%',
    replies: 9,
    aiRecipient: 'Derek Forbes · Managing Partner @ Northwind',
    aiMessage:
      'Hey Derek — noticed Northwind manages outbound for B2B clients. Happy to share how agencies isolate client LinkedIn limits inside one workspace.',
  },
  {
    id: 'recruiters',
    name: 'Staff Engineers — Remote',
    status: 'Working hrs',
    step: 'Paused · Resumes 9:00 AM',
    accepted: '39%',
    replies: 11,
    aiRecipient: 'Priya Shah · Staff Frontend Engineer',
    aiMessage:
      'Hi Priya — loved your write-up on design system performance. Reaching out directly about a founding frontend lead role with full architecture ownership.',
  },
];

export function HeroSection() {
  const [range, setRange] = useState<RangeKey>('7d');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('founders');

  const chart = HERO_CHART_DATA[range];
  const selectedCampaign =
    ACTIVE_CAMPAIGNS.find((c) => c.id === selectedCampaignId) ?? ACTIVE_CAMPAIGNS[0];

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[540px] w-[540px] rounded-full bg-[#2F37D9]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-[360px] w-[360px] rounded-full bg-indigo-400/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-5">
            <motion.a
              href={AMPLIFLOW_URLS.ampliflow2Blog}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group inline-flex max-w-full items-center gap-2 rounded-full border border-[#2F37D9]/20 bg-[#EEF0FE]/90 px-3 py-1 text-xs font-medium text-[#2F37D9] transition-colors hover:border-[#2F37D9]/35 hover:bg-[#EEF0FE]"
            >
              <span className="rounded-full bg-[#2F37D9] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                New
              </span>
              <span className="truncate">Ampliflow 2.0 · Now with Claude & ChatGPT MCP</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl font-bold tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-[52px] lg:leading-[1.06]"
            >
              Turn LinkedIn Outreach Into Meaningful Conversations.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
            >
              Automate your LinkedIn outreach with AI-powered personalization,
              intelligent follow-ups, and campaign management.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href={AMPLIFLOW_URLS.signup}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(23,23,23,0.35)] transition-all hover:bg-[#2F37D9] hover:shadow-[0_10px_28px_-6px_rgba(47,55,217,0.45)] active:scale-[0.98]"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={AMPLIFLOW_URLS.bookDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] shadow-xs transition-all hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-zinc-500" />
                Book a Demo
              </a>
            </motion.div>

            {/* Verified Micro Trust Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-200/80 pt-6 text-xs font-medium text-zinc-600"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2F37D9]" />
                7-day free trial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="h-3.5 w-3.5 shrink-0 text-[#2F37D9]" />
                24/7 cloud execution
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PauseCircle className="h-3.5 w-3.5 shrink-0 text-[#2F37D9]" />
                Auto-pauses on reply
              </span>
            </motion.div>
          </div>

          {/* Right Highlight: Interactive SaaS Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="relative rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-[0_28px_70px_-20px_rgba(23,23,23,0.16),0_0_0_1px_rgba(47,55,217,0.04)]">
              {/* Outer App Window Chrome */}
              <div className="overflow-hidden rounded-xl border border-zinc-200/80 bg-[#FAFAFC]">
                {/* Top Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-white px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
                    </div>
                    <div className="flex items-center gap-2 rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      app.ampliflow.in/workspace
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                      <ShieldCheck className="h-3 w-3" />
                      Safety 96/100
                    </span>
                    <span className="hidden rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline">
                      Interactive preview
                    </span>
                  </div>
                </div>

                {/* Dashboard Body */}
                <div className="space-y-3.5 p-3.5 sm:p-4">
                  {/* KPI Strip */}
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <div className="rounded-xl border border-zinc-200/80 bg-white p-3">
                      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                        <span>Active Campaigns</span>
                        <TrendingUp className="h-3.5 w-3.5 text-[#2F37D9]" />
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="font-display text-xl font-bold tabular-nums text-[#171717]">
                          3
                        </span>
                        <span className="text-[10px] font-medium text-emerald-600">
                          Cloud live
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200/80 bg-white p-3">
                      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                        <span>Invites Today</span>
                        <Send className="h-3.5 w-3.5 text-[#2F37D9]" />
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="font-display text-xl font-bold tabular-nums text-[#171717]">
                          {chart.invitesToday}
                        </span>
                        <span className="text-[10px] font-medium text-zinc-400">
                          safe cap
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200/80 bg-white p-3">
                      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                        <span>Acceptance Rate</span>
                        <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="font-display text-xl font-bold tabular-nums text-[#171717]">
                          {chart.acceptance}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-600">
                          {chart.acceptanceDelta}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200/80 bg-white p-3">
                      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                        <span>Reply Rate</span>
                        <MessageSquare className="h-3.5 w-3.5 text-violet-600" />
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="font-display text-xl font-bold tabular-nums text-[#171717]">
                          {chart.replyRate}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-600">
                          {chart.replyDelta}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Middle Grid: Analytics Chart + Active Campaigns */}
                  <div className="grid gap-3.5 md:grid-cols-12">
                    {/* Campaign Analytics Bar Chart */}
                    <div className="min-w-0 rounded-xl border border-zinc-200/80 bg-white p-3.5 md:col-span-6">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#171717]">
                            Campaign Analytics
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            Invites, accepts & replies
                          </p>
                        </div>
                        <div className="inline-flex rounded-lg border border-zinc-200/80 bg-zinc-50 p-0.5 text-[11px] font-medium">
                          {(['7d', '30d'] as RangeKey[]).map((key) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setRange(key)}
                              className={`rounded-md px-2 py-0.5 uppercase transition-colors ${
                                range === key
                                  ? 'bg-white text-[#171717] shadow-2xs'
                                  : 'text-zinc-500 hover:text-[#171717]'
                              }`}
                            >
                              {key}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex h-32 items-end justify-between gap-2 px-1">
                        {chart.bars.map((bar) => (
                          <div
                            key={bar.label}
                            className="flex flex-1 flex-col items-center gap-1.5"
                          >
                            <div className="flex h-24 w-full items-end justify-center gap-1">
                              <motion.div
                                key={`${range}-${bar.label}-inv`}
                                initial={{ height: 0 }}
                                animate={{ height: `${(bar.invites / 25) * 100}%` }}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                className="w-2 rounded-t-sm bg-[#2F37D9]/20"
                                title={`${bar.invites} invites`}
                              />
                              <motion.div
                                key={`${range}-${bar.label}-acc`}
                                initial={{ height: 0 }}
                                animate={{ height: `${(bar.accepts / 25) * 100}%` }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                className="w-2 rounded-t-sm bg-[#2F37D9]"
                                title={`${bar.accepts} accepts`}
                              />
                              <motion.div
                                key={`${range}-${bar.label}-rep`}
                                initial={{ height: 0 }}
                                animate={{ height: `${(bar.replies / 25) * 100}%` }}
                                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                className="w-2 rounded-t-sm bg-emerald-500"
                                title={`${bar.replies} replies`}
                              />
                            </div>
                            <span className="text-[10px] font-medium text-zinc-400">
                              {bar.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2 text-[10px] text-zinc-500">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-xs bg-[#2F37D9]/25" />
                          Invites
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-xs bg-[#2F37D9]" />
                          Accepted
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-xs bg-emerald-500" />
                          Replied
                        </span>
                      </div>
                    </div>

                    {/* Active Campaigns Switcher */}
                    <div className="min-w-0 rounded-xl border border-zinc-200/80 bg-white p-3.5 md:col-span-6">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-[#171717]">
                          Active Campaigns
                        </p>
                        <span className="text-[10px] font-medium text-zinc-400">
                          Click to inspect AI draft
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-2">
                        {ACTIVE_CAMPAIGNS.map((campaign) => {
                          const isSelected = campaign.id === selectedCampaign.id;
                          return (
                            <button
                              key={campaign.id}
                              type="button"
                              onClick={() => setSelectedCampaignId(campaign.id)}
                              className={`w-full rounded-lg border p-2.5 text-left transition-all ${
                                isSelected
                                  ? 'border-[#2F37D9]/40 bg-[#EEF0FE]/60 shadow-2xs'
                                  : 'border-zinc-200/70 bg-white hover:border-zinc-300 hover:bg-zinc-50/70'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-xs font-semibold text-[#171717]">
                                  {campaign.name}
                                </span>
                                <span
                                  className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                                    campaign.status === 'Running'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {campaign.status}
                                </span>
                              </div>
                              <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-500">
                                <span className="truncate">{campaign.step}</span>
                                <span className="shrink-0 font-mono tabular-nums text-zinc-600">
                                  {campaign.accepted} acc · {campaign.replies} rep
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Bottom AI-Generated Message Card */}
                  <div className="rounded-xl border border-[#2F37D9]/20 bg-gradient-to-br from-white via-white to-[#EEF0FE]/65 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#2F37D9] text-white">
                          <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#171717]">
                            AI-Generated Message ·{' '}
                            <span className="font-medium text-zinc-500">
                              {selectedCampaign.aiRecipient}
                            </span>
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                        <CheckCircle2 className="h-3 w-3" />
                        Launch Guard verified
                      </span>
                    </div>

                    <motion.p
                      key={selectedCampaign.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-2.5 rounded-lg border border-zinc-200/80 bg-white/95 px-3 py-2.5 text-xs leading-relaxed text-zinc-700"
                    >
                      {selectedCampaign.aiMessage}
                    </motion.p>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-500">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono">
                        <span className="rounded bg-[#EEF0FE] px-1.5 py-0.5 text-[#2F37D9]">
                          {'{{first_name}}'}
                        </span>
                        <span className="rounded bg-[#EEF0FE] px-1.5 py-0.5 text-[#2F37D9]">
                          {'{{company}}'}
                        </span>
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-600">
                          Delay: 2m 18s (randomized)
                        </span>
                      </div>
                      <span className="font-medium text-zinc-500">
                        Auto-stops immediately on reply
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
