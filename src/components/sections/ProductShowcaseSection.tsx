import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  GitBranch,
  Inbox,
  Terminal,
  CheckCircle2,
  Clock,
  Lock,
  Send,
  UserPlus,
  Eye,
  MessageSquare,
  Star,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

type ShowcaseTabId = 'builder' | 'sequences' | 'inbox' | 'mcp';

const TABS: {
  id: ShowcaseTabId;
  label: string;
  tagline: string;
  icon: typeof Sparkles;
}[] = [
  {
    id: 'builder',
    label: 'AI Campaign Builder',
    tagline: 'From one sentence to full campaign',
    icon: Sparkles,
  },
  {
    id: 'sequences',
    label: 'Sequence Builder',
    tagline: 'Branching & A/B testing canvas',
    icon: GitBranch,
  },
  {
    id: 'inbox',
    label: 'Unified Inbox',
    tagline: 'AI summaries & instant auto-pause',
    icon: Inbox,
  },
  {
    id: 'mcp',
    label: 'MCP AI Assistants',
    tagline: 'Claude, ChatGPT & Cursor native',
    icon: Terminal,
  },
];

const INBOX_THREADS = [
  {
    id: 'nadia',
    name: 'Nadia Rhodes',
    role: 'VP Operations · Umberfield Freight',
    status: 'Interested',
    statusStyle: 'bg-emerald-50 text-emerald-700',
    time: '4m ago',
    snippet: 'Timing is good — can you share pricing for a 3-person team?',
    messages: [
      {
        from: 'you',
        text: 'Hi Nadia — noticed Umberfield expanded two regional hubs this quarter. Are you running outbound LinkedIn from founder or rep accounts right now?',
        time: 'Yesterday · 10:14 AM',
      },
      {
        from: 'lead',
        text: 'Timing is good — we want to run outreach from 3 accounts without triggering LinkedIn warnings. Can you share pricing for a 3-person team?',
        time: 'Today · 9:42 AM',
      },
    ],
    summary:
      'High-intent buyer asking for 3-seat pricing with account safety as top priority. Sequence automatically paused on reply.',
    nextStep:
      'Share Agency plan breakdown ($99/mo for 2 seats + $39/mo for 3rd seat, 25 invites/day cap per account) and propose a 15-min walkthrough.',
  },
  {
    id: 'marcus',
    name: 'Marcus Chen',
    role: 'Co-founder · RelayGrid',
    status: 'Booked',
    statusStyle: 'bg-[#EEF0FE] text-[#2F37D9]',
    time: '38m ago',
    snippet: 'Grabbed Tuesday 3:00 PM on your link. Looking forward to it.',
    messages: [
      {
        from: 'you',
        text: 'Hey Marcus — congrats on the seed announcement. Built an AI workflow that drafts & paces LinkedIn outreach in ~90 mins/week for technical founders.',
        time: '2 days ago · 2:15 PM',
      },
      {
        from: 'lead',
        text: 'Grabbed Tuesday 3:00 PM on your link. Looking forward to seeing the Claude MCP integration live.',
        time: 'Today · 9:08 AM',
      },
    ],
    summary:
      'Meeting confirmed for Tuesday at 3:00 PM. Specifically interested in running outreach through Claude via MCP.',
    nextStep:
      'Prepare a 3-minute live demo of mcp.ampliflow.in triage and permission scopes before the call.',
  },
  {
    id: 'samantha',
    name: 'Samantha Johnson',
    role: 'Head of Talent · Arcway',
    status: 'Needs reply',
    statusStyle: 'bg-amber-50 text-amber-800',
    time: '2h ago',
    snippet: 'Does this import directly from a Sales Navigator or Recruiter search?',
    messages: [
      {
        from: 'you',
        text: 'Hi Samantha — saw Arcway is hiring 6 senior backend engineers. Curious how your team is pacing LinkedIn outreach safely right now?',
        time: 'Yesterday · 11:30 AM',
      },
      {
        from: 'lead',
        text: 'Does this import directly from a Sales Navigator search? We hate manually copying URLs.',
        time: 'Today · 7:45 AM',
      },
    ],
    summary:
      'Evaluating lead import workflow. Asking whether Sales Navigator search URLs work natively without manual copy-paste.',
    nextStep:
      'Confirm direct Sales Navigator search & lead list URL import (up to 2,000 leads/day) plus CSV and profile URL options.',
  },
];

export function ProductShowcaseSection() {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('builder');
  const [selectedThreadId, setSelectedThreadId] = useState<string>('nadia');
  const [abVariant, setAbVariant] = useState<'A' | 'B'>('A');

  const selectedThread =
    INBOX_THREADS.find((t) => t.id === selectedThreadId) ?? INBOX_THREADS[0];

  return (
    <section
      id="showcase"
      className="border-y border-zinc-200/80 bg-[#FAFAFB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Product Tour"
          title="Built like a precision workspace, not a clunky Chrome plugin"
          description="Explore how Ampliflow brings AI campaign drafting, visual sequences, unified reply triage, and native MCP assistants into one cloud platform."
        />

        {/* Tab Selector Bar */}
        <Reveal delay={0.06} className="mt-12">
          <div
            role="tablist"
            aria-label="Product feature previews"
            className="mx-auto grid max-w-4xl grid-cols-2 gap-2 rounded-2xl border border-zinc-200/90 bg-white p-1.5 shadow-xs sm:grid-cols-4"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-w-0 flex-col items-start rounded-xl px-2.5 py-3 text-left transition-colors lg:px-3.5 ${
                    isActive ? 'text-white' : 'text-zinc-600 hover:text-[#171717]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcase-active-pill"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                      className="absolute inset-0 rounded-xl bg-[#171717] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2 text-xs font-semibold sm:text-sm">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#8B93FF]' : 'text-zinc-400'
                      }`}
                    />
                    <span className="truncate">{tab.label}</span>
                  </span>
                  <span
                    className={`relative z-10 mt-0.5 hidden text-[11px] sm:block ${
                      isActive ? 'text-zinc-300' : 'text-zinc-400'
                    }`}
                  >
                    {tab.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive Workspace Window */}
        <Reveal delay={0.1} className="mt-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(23,23,23,0.14)]">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-[#FAFAFC] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {activeTab === 'builder' && 'app.ampliflow.in/campaigns/new'}
                  {activeTab === 'sequences' && 'app.ampliflow.in/sequences/classic-outreach'}
                  {activeTab === 'inbox' && 'app.ampliflow.in/inbox'}
                  {activeTab === 'mcp' && 'mcp.ampliflow.in · 24 tools connected'}
                </span>
              </div>
              <a
                href={AMPLIFLOW_URLS.signup}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F37D9] hover:text-[#242BB8]"
              >
                Try in your workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Tab Content Canvas */}
            <div className="min-h-[420px] p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'builder' && (
                  <motion.div
                    key="builder"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-6 lg:grid-cols-12"
                  >
                    {/* Left: Prompt & Clarifying Qs */}
                    <div className="min-w-0 space-y-4 lg:col-span-5">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2F37D9]">
                          Step 1 · Describe your campaign
                        </span>
                        <div className="mt-2 rounded-xl border border-[#2F37D9]/25 bg-[#EEF0FE]/40 p-4 text-sm leading-relaxed text-[#171717]">
                          “Reach technical founders of B2B SaaS startups (10–60 employees)
                          who posted about outbound sales in the past 30 days.”
                        </div>
                      </div>

                      <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4">
                        <p className="text-xs font-semibold text-[#171717]">
                          AI Clarifying Questions (3 of 3 answered)
                        </p>
                        <div className="mt-3 space-y-2.5 text-xs">
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <p className="text-zinc-600">
                              <strong className="text-[#171717]">Goal:</strong> Book 15-min
                              founder discovery calls
                            </p>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <p className="text-zinc-600">
                              <strong className="text-[#171717]">Tone:</strong> Peer-to-peer,
                              concise, zero sales fluff
                            </p>
                          </div>
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <p className="text-zinc-600">
                              <strong className="text-[#171717]">Pacing:</strong> Mon–Fri
                              09:00–17:30 · Max 25 invites/day
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-white px-4 py-3 text-xs">
                        <span className="text-zinc-600">
                          Or start from{' '}
                          <strong className="text-[#171717]">61 reviewed templates</strong>
                        </span>
                        <a
                          href={AMPLIFLOW_URLS.templates}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-[#2F37D9] hover:underline"
                        >
                          Browse library
                        </a>
                      </div>
                    </div>

                    {/* Right: Drafted Campaign Output */}
                    <div className="min-w-0 rounded-2xl border border-zinc-200/80 bg-[#FAFAFC] p-5 lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3.5">
                        <div>
                          <p className="font-display text-base font-bold text-[#171717]">
                            Drafted Campaign: Founder Outbound — Seed/Series A
                          </p>
                          <p className="text-xs text-zinc-500">
                            4 steps · Safe cloud timing · Editable before launch
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                          <Lock className="h-3 w-3" />
                          Launch Guard: Ready
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {[
                          {
                            step: 'Day 1 · Profile Visit + Connection Request',
                            copy: 'Hi {{first_name}}, saw your note on scaling outbound at {{company}}. Would love to connect — building safe cloud workflows for founder-led pipeline.',
                            meta: '198 chars · Personalization resolved',
                          },
                          {
                            step: 'Day 3 · Follow-up (Only if connected & no reply)',
                            copy: 'Thanks for connecting, {{first_name}}. Most founders we speak with spend 6+ hrs/wk chasing LinkedIn threads. Open to a 10-min peek at how Ampliflow paces it from the cloud?',
                            meta: 'A/B variant active · Auto-stops on reply',
                          },
                        ].map((msg) => (
                          <div
                            key={msg.step}
                            className="rounded-xl border border-zinc-200/80 bg-white p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#2F37D9]">
                                {msg.step}
                              </span>
                              <span className="text-[10px] font-medium text-zinc-400">
                                {msg.meta}
                              </span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                              {msg.copy}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'sequences' && (
                  <motion.div
                    key="sequences"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-6 lg:grid-cols-12"
                  >
                    {/* Visual Node Flowchart */}
                    <div className="min-w-0 rounded-2xl border border-zinc-200/80 bg-dot-light bg-[#FAFAFC] p-5 lg:col-span-7">
                      <div className="mx-auto max-w-md space-y-3">
                        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF0FE] text-[#2F37D9]">
                              <Eye className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#171717]">
                                Visit Profile & Like Recent Post
                              </p>
                              <p className="text-[11px] text-zinc-500">
                                Warm touch · 30–75s random delay
                              </p>
                            </div>
                          </div>
                          <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                            Step 1
                          </span>
                        </div>

                        <div className="flex justify-center">
                          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[10px] font-medium text-zinc-500">
                            <Clock className="h-3 w-3 text-[#2F37D9]" /> Wait 1 working day
                          </span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-[#2F37D9]/35 bg-white p-3.5 shadow-xs">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2F37D9] text-white">
                              <UserPlus className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#171717]">
                                Send Connection Request
                              </p>
                              <p className="text-[11px] text-zinc-500">
                                Capped at 25/day · Working hours only
                              </p>
                            </div>
                          </div>
                          <span className="rounded bg-[#EEF0FE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2F37D9]">
                            Step 2
                          </span>
                        </div>

                        {/* Branch Split */}
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <div className="rounded-xl border border-emerald-200 bg-white p-3 shadow-2xs">
                            <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              Branch: Accepted
                            </span>
                            <p className="mt-2 text-xs font-semibold text-[#171717]">
                              A/B Follow-up Message
                            </p>
                            <p className="mt-0.5 text-[11px] text-zinc-500">
                              50/50 split · Stops on reply
                            </p>
                          </div>

                          <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-2xs">
                            <span className="inline-block rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600">
                              Branch: Not Accepted
                            </span>
                            <p className="mt-2 text-xs font-semibold text-[#171717]">
                              If Open Profile → InMail
                            </p>
                            <p className="mt-0.5 text-[11px] text-zinc-500">
                              Otherwise withdraw after 14d
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: A/B Message Inspector */}
                    <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-5 lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display text-base font-bold text-[#171717]">
                            A/B Message Split
                          </p>
                          <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-xs font-semibold">
                            {(['A', 'B'] as const).map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setAbVariant(v)}
                                className={`rounded-md px-2.5 py-1 transition-colors ${
                                  abVariant === v
                                    ? 'bg-[#2F37D9] text-white'
                                    : 'text-zinc-600 hover:text-[#171717]'
                                }`}
                              >
                                Variant {v}
                              </button>
                            ))}
                          </div>
                        </div>

                        <p className="mt-2 text-xs text-zinc-500">
                          Ampliflow splits sends evenly across both variants so you can
                          keep the message that drives real replies.
                        </p>

                        <div className="mt-4 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4 text-xs leading-relaxed text-zinc-700">
                          {abVariant === 'A' ? (
                            <>
                              <span className="mb-2 inline-block rounded bg-[#EEF0FE] px-2 py-0.5 text-[10px] font-semibold text-[#2F37D9]">
                                Variant A · Conversational opener
                              </span>
                              <p>
                                “Thanks for connecting, {'{{first_name}}'}. Are you managing
                                LinkedIn outreach yourself at {'{{company}}'}, or running it
                                across the sales team?”
                              </p>
                            </>
                          ) : (
                            <>
                              <span className="mb-2 inline-block rounded bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-800">
                                Variant B · Direct value hook
                              </span>
                              <p>
                                “Appreciate the connect, {'{{first_name}}'}. We built
                                Ampliflow so teams can run cloud LinkedIn sequences with
                                strict 25/day safety limits and Claude MCP triage. Worth a
                                quick look?”
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 text-xs text-zinc-600">
                        <strong className="text-[#171717]">6 proven starter sequences</strong>{' '}
                        included on every plan — from Classic Outreach to Direct Drip —
                        with safe timing pre-configured.
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'inbox' && (
                  <motion.div
                    key="inbox"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-5 lg:grid-cols-12"
                  >
                    {/* Thread List */}
                    <div className="min-w-0 space-y-2 lg:col-span-4">
                      <div className="flex items-center justify-between pb-1">
                        <span className="text-xs font-semibold text-[#171717]">
                          All Campaigns (3 threads)
                        </span>
                        <span className="text-[11px] text-zinc-500">
                          Click to inspect
                        </span>
                      </div>
                      {INBOX_THREADS.map((thread) => {
                        const selected = thread.id === selectedThread.id;
                        return (
                          <button
                            key={thread.id}
                            type="button"
                            onClick={() => setSelectedThreadId(thread.id)}
                            className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                              selected
                                ? 'border-[#2F37D9]/40 bg-[#EEF0FE]/55 shadow-2xs'
                                : 'border-zinc-200/80 bg-white hover:border-zinc-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#171717]">
                                {thread.name}
                              </span>
                              <span className="text-[10px] text-zinc-400">
                                {thread.time}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                              {thread.role}
                            </p>
                            <p className="mt-1.5 line-clamp-1 text-xs text-zinc-600">
                              {thread.snippet}
                            </p>
                            <span
                              className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${thread.statusStyle}`}
                            >
                              {thread.status}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Conversation + AI Summary */}
                    <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-200/80 bg-[#FAFAFC] p-5 lg:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3.5">
                          <div>
                            <p className="text-sm font-bold text-[#171717]">
                              {selectedThread.name}
                            </p>
                            <p className="text-xs text-zinc-500">
                              {selectedThread.role}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 ring-1 ring-zinc-200">
                              <Star className="h-3 w-3 text-amber-500" /> Starred
                            </span>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                              Sequence auto-paused
                            </span>
                          </div>
                        </div>

                        {/* AI Summary Card */}
                        <div className="mt-4 rounded-xl border border-[#2F37D9]/20 bg-[#EEF0FE]/60 p-3.5">
                          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F37D9]">
                            <Sparkles className="h-3.5 w-3.5" /> AI Summary & Suggested Next Step
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                            {selectedThread.summary}
                          </p>
                          <p className="mt-2 rounded-lg bg-white/90 px-3 py-2 text-xs text-[#171717] ring-1 ring-[#2F37D9]/15">
                            <strong>Next step:</strong> {selectedThread.nextStep}
                          </p>
                        </div>

                        {/* Message History */}
                        <div className="mt-4 space-y-2.5">
                          {selectedThread.messages.map((m, idx) => (
                            <div
                              key={idx}
                              className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                                m.from === 'you'
                                  ? 'ml-auto bg-[#171717] text-white'
                                  : 'bg-white text-zinc-700 ring-1 ring-zinc-200/80'
                              }`}
                            >
                              <p>{m.text}</p>
                              <p
                                className={`mt-1 text-[10px] ${
                                  m.from === 'you' ? 'text-zinc-400' : 'text-zinc-400'
                                }`}
                              >
                                {m.time}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-2">
                          <MessageSquare className="h-3.5 w-3.5 text-[#2F37D9]" />
                          Reply using saved template or AI draft...
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#2F37D9] px-3 py-1.5 text-[11px] font-semibold text-white">
                          <Send className="h-3 w-3" /> Send
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'mcp' && (
                  <motion.div
                    key="mcp"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-6 lg:grid-cols-12"
                  >
                    <div className="min-w-0 space-y-4 lg:col-span-5">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF0FE] px-3 py-1 font-mono text-xs font-semibold text-[#2F37D9]">
                        mcp.ampliflow.in
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#171717]">
                        24 native tools inside Claude, ChatGPT, Cursor & Codex
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-600">
                        Ask who replied this week, inspect campaign metrics, or generate
                        reply drafts across every waiting thread — governed by the exact
                        same daily limits and safety engine.
                      </p>

                      <div className="space-y-2 rounded-xl border border-zinc-200/80 bg-[#FAFAFC] p-4">
                        <p className="text-xs font-semibold text-[#171717]">
                          Granular MCP Permission Scopes
                        </p>
                        {[
                          { scope: 'Read campaigns & inbox', status: 'Enabled' },
                          { scope: 'Draft campaigns & edits', status: 'Enabled' },
                          { scope: 'Send replies & launch', status: 'Explicit yes required' },
                        ].map((perm) => (
                          <div
                            key={perm.scope}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="inline-flex items-center gap-2 text-zinc-600">
                              <Shield className="h-3.5 w-3.5 text-[#2F37D9]" />
                              {perm.scope}
                            </span>
                            <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-zinc-700 ring-1 ring-zinc-200">
                              {perm.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="min-w-0 rounded-2xl border border-zinc-900 bg-[#0F1117] p-5 font-mono text-xs text-zinc-200 lg:col-span-7">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] text-zinc-400">
                        <span>Claude Desktop · Connected to mcp.ampliflow.in</span>
                        <span className="text-emerald-400">● 24 tools ready</span>
                      </div>
                      <div className="mt-4 space-y-3.5">
                        <div className="rounded-xl bg-white/[0.06] p-3 text-zinc-100">
                          <span className="text-[#8B93FF]">You:</span> Who replied in my
                          Founders campaign this week? Draft concise answers for everyone
                          waiting.
                        </div>
                        <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                          <p className="break-all text-[11px] text-emerald-400 sm:break-normal">
                            ↳ called ampliflow.list_waiting_replies(campaign="founders")
                          </p>
                          <p className="text-zinc-300">
                            Found <strong className="text-white">3 waiting replies</strong>.
                            Here are your drafted responses:
                          </p>
                          <div className="space-y-1.5 pl-2 text-[11px] text-zinc-400">
                            <p>1. Nadia Rhodes → Agency 3-seat pricing ($99 + $39)</p>
                            <p>2. Samantha Johnson → Sales Navigator import (2,000/day)</p>
                            <p>3. Derek Forbes → Multi-client workspace isolation</p>
                          </div>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                            <span className="text-[11px] text-amber-300">
                              Awaiting your approval to send 3 drafts
                            </span>
                            <span className="rounded-md bg-[#2F37D9] px-2.5 py-1 text-[11px] font-semibold text-white">
                              Approve & Queue Safely
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
