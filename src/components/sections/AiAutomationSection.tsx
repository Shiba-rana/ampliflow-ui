import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Lock,
  MessageSquareText,
  Cpu,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

const MCP_SCENARIOS = [
  {
    id: 'triage',
    label: 'Triage waiting replies',
    client: 'Claude Desktop',
    prompt: 'Who replied this week, and draft personalized responses for each waiting lead.',
    toolCall: 'ampliflow.get_inbox_threads(filter="needs_reply", include_ai_summary=true)',
    lines: [
      '3 waiting threads across 2 active campaigns:',
      '• Nadia Rhodes (Umberfield Freight) — Asked for 3-seat pricing → Drafted Agency breakdown',
      '• Samantha Johnson (Arcway) — Asked about Sales Navigator → Drafted 2,000/day import answer',
      '• Derek Forbes (Northwind) — Asked about client isolation → Drafted 1-click workspace summary',
    ],
    permissionNote: 'Send permission is separate — reply "Approve all" to queue within daily caps.',
  },
  {
    id: 'draft',
    label: 'Draft a new campaign',
    client: 'ChatGPT / Cursor',
    prompt: 'Draft a 3-step LinkedIn campaign targeting B2B SaaS CTOs using a calm, peer tone.',
    toolCall: 'ampliflow.draft_campaign(audience="B2B SaaS CTOs", tone="peer", steps=3)',
    lines: [
      'Campaign draft created (Launch Guard: 1 custom placeholder to review):',
      '• Step 1: Profile visit + connection note (184 chars, no pitch)',
      '• Step 2: Wait 2 working days → Branch on Accepted → Technical question opener (A/B split)',
      '• Step 3: Wait 4 working days → Final nudge (auto-pauses on any reply)',
    ],
    permissionNote: 'Campaign saved as Draft — launch stays locked until you review and approve.',
  },
  {
    id: 'analytics',
    label: 'Audit A/B winners',
    client: 'Codex / MCP Client',
    prompt: 'Which campaign step has the highest reply rate over the last 30 days?',
    toolCall: 'ampliflow.get_campaign_analytics(window="30d", breakdown="step")',
    lines: [
      'Top performer: "Founders — Seed/Series A" · Step 2 (Variant A)',
      '• Acceptance rate: 41.2% (+4.8% vs workspace average)',
      '• Reply rate: 16.4% on Variant A vs 10.2% on Variant B',
      '• Account safety score: 96/100 (0 warnings, 19/25 daily invites used)',
    ],
    permissionNote: 'Read-only scope — zero account actions triggered.',
  },
];

export function AiAutomationSection() {
  const [scenarioId, setScenarioId] = useState<string>('triage');
  const scenario =
    MCP_SCENARIOS.find((s) => s.id === scenarioId) ?? MCP_SCENARIOS[0];

  return (
    <section
      id="ai-automation"
      className="relative overflow-hidden bg-[#0B0C10] py-20 text-white sm:py-28"
    >
      {/* Subtle architectural dark grid & cobalt glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#2F37D9]/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="AI Automation & Native MCP"
          title="Run your entire LinkedIn outreach from Ampliflow — or straight from Claude and ChatGPT"
          description="AI drafts your campaigns, summarizes every conversation in your inbox, and connects to your favorite AI assistant via our hosted MCP server at mcp.ampliflow.in."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Left 3 AI Pillar Cards */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {[
              {
                icon: Sparkles,
                title: 'One-sentence AI campaign drafting',
                body: 'Describe your ideal buyer. AI asks up to 3 focused questions, then writes your audience criteria, safe sequence timing, and tailored messages — editable step by step.',
                tag: 'Pro & Agency',
              },
              {
                icon: MessageSquareText,
                title: 'AI inbox summaries & bulk reply drafting',
                body: 'Every thread with back-and-forth gets a crisp summary and next-step recommendation. Draft answers to every waiting lead and approve them together with one yes.',
                tag: 'Summaries on all plans',
              },
              {
                icon: Cpu,
                title: '24-tool MCP server (mcp.ampliflow.in)',
                body: 'Connect Claude, ChatGPT (Business/Enterprise/Edu), Cursor, Claude Code, or Codex. Separate scopes for viewing, editing, and sending keep humans firmly in control.',
                tag: 'Pro & Agency',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors hover:border-[#6F78FF]/40 hover:bg-white/[0.05]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2F37D9]/25 text-[#9BA3FF]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right Interactive MCP Console */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#12141C] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]">
              {/* Console Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#8B93FF]" />
                  <span className="font-mono text-xs font-semibold text-white">
                    mcp.ampliflow.in
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  24 tools · Same safety engine
                </span>
              </div>

              {/* Prompt Selector Pills */}
              <div className="border-b border-white/10 px-5 py-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Try an MCP assistant workflow
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {MCP_SCENARIOS.map((item) => {
                    const active = item.id === scenario.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setScenarioId(item.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? 'bg-[#2F37D9] text-white shadow-[0_0_20px_rgba(47,55,217,0.45)]'
                            : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Simulated Execution */}
              <div className="min-h-[300px] p-5 font-mono text-xs">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scenario.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                        {scenario.client} · Prompt
                      </span>
                      <div className="mt-1.5 rounded-xl border border-white/10 bg-white/[0.05] p-3.5 text-zinc-100">
                        “{scenario.prompt}”
                      </div>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-[#2F37D9]/35 bg-[#2F37D9]/[0.08] px-3.5 py-2.5 text-[11px] text-[#A5AEFF]">
                      <span className="break-all sm:break-normal">↳ {scenario.toolCall}</span>
                    </div>

                    <div className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-4 leading-relaxed text-zinc-300">
                      {scenario.lines.map((line, i) => (
                        <p key={i} className={i === 0 ? 'font-semibold text-white' : ''}>
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.08] px-3.5 py-2.5 text-[11px] text-emerald-200">
                      <span className="inline-flex items-center gap-2">
                        <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        {scenario.permissionNote}
                      </span>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer link */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-3.5 text-xs">
                <span className="inline-flex items-center gap-2 text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-[#8B93FF]" />
                  Works with Claude, ChatGPT, Cursor, Claude Code & Codex
                </span>
                <a
                  href={AMPLIFLOW_URLS.ai}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#9BA3FF] hover:text-white"
                >
                  Connect your assistant
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
