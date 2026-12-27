import { useState, useRef, MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Radio,
  ShieldCheck,
  Sparkles,
  Webhook,
  CheckCircle2,
} from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { AmpliflowLogo } from '../ui/AmpliflowLogo';
import {
  VERIFIED_INTEGRATIONS,
  OPERATIONAL_GUARANTEES,
  AMPLIFLOW_URLS,
  VerifiedIntegration,
} from '../../data/ampliflowData';

type FilterGroup = 'all' | 'core' | 'mcp' | 'dev';

interface EnrichedIntegration extends VerifiedIntegration {
  group: Exclude<FilterGroup, 'all'>;
  protocol: string;
  endpoint: string;
  summary: string;
}

const ENRICHED_INTEGRATIONS: EnrichedIntegration[] = [
  {
    ...VERIFIED_INTEGRATIONS[0],
    group: 'core',
    protocol: 'Cloud Engine',
    endpoint: 'Hosted session · 24/7',
    summary: 'Runs your visits, invites, and messages from Ampliflow cloud servers inside your working hours.',
  },
  {
    ...VERIFIED_INTEGRATIONS[1],
    group: 'core',
    protocol: 'Lead Import',
    endpoint: 'Up to 2,000 leads/day',
    summary: 'Paste any Sales Navigator search or lead list URL to import targeted prospects cleanly.',
  },
  {
    ...VERIFIED_INTEGRATIONS[2],
    group: 'core',
    protocol: 'Real-Time Alerts',
    endpoint: 'Webhook · All plans',
    summary: 'Receive instant Slack notifications whenever a prospect accepts or replies to a sequence.',
  },
  {
    ...VERIFIED_INTEGRATIONS[3],
    group: 'mcp',
    protocol: 'Native MCP',
    endpoint: 'mcp.ampliflow.in · 24 tools',
    summary: 'Triage waiting replies, inspect analytics, and draft campaigns straight inside Claude.',
  },
  {
    ...VERIFIED_INTEGRATIONS[4],
    group: 'mcp',
    protocol: 'Native MCP',
    endpoint: 'Business / Enterprise / Edu',
    summary: 'Connect ChatGPT to your real Ampliflow workspace with separate read, edit, and send scopes.',
  },
  {
    ...VERIFIED_INTEGRATIONS[5],
    group: 'mcp',
    protocol: 'Developer MCP',
    endpoint: 'Claude Code · Cursor · Codex',
    summary: 'Trigger all 24 Ampliflow MCP tools directly from your AI coding environment.',
  },
  {
    ...VERIFIED_INTEGRATIONS[6],
    group: 'dev',
    protocol: 'Signed Events',
    endpoint: 'Reply & Accept triggers',
    summary: 'Stream real-time reply and connection-accepted events into your CRM via Zapier.',
  },
  {
    ...VERIFIED_INTEGRATIONS[7],
    group: 'dev',
    protocol: 'Signed Events',
    endpoint: 'Make & n8n workflows',
    summary: 'Automate enrichment, CRM updates, and team routing using signed Ampliflow webhooks.',
  },
  {
    ...VERIFIED_INTEGRATIONS[8],
    group: 'dev',
    protocol: 'REST API + CSV',
    endpoint: 'POST /api/v1/leads',
    summary: 'Push leads programmatically into campaigns or export tagged prospect data via CSV.',
  },
];

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All (9)' },
  { id: 'core', label: 'LinkedIn & Slack' },
  { id: 'mcp', label: 'AI via MCP' },
  { id: 'dev', label: 'Webhooks & API' },
];

interface TiltCardProps {
  item: EnrichedIntegration;
  isSelected: boolean;
  onSelect: () => void;
}

function Integration3DCard({ item, isSelected, onSelect }: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 260,
    damping: 22,
  });
  const glareX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(mouseY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 900 }} className="min-w-0">
      <motion.button
        ref={cardRef}
        type="button"
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.985 }}
        className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-shadow duration-300 ${
          isSelected
            ? 'border-[#6F78FF]/65 bg-gradient-to-b from-[#1A1D2D] to-[#12141F] shadow-[0_20px_40px_-14px_rgba(47,55,217,0.55),0_1px_0_rgba(255,255,255,0.18)_inset]'
            : 'border-white/10 bg-gradient-to-b from-[#171924] to-[#11131B] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.75),0_1px_0_rgba(255,255,255,0.09)_inset] hover:border-white/25 hover:shadow-[0_22px_42px_-16px_rgba(47,55,217,0.4),0_1px_0_rgba(255,255,255,0.14)_inset]'
        }`}
      >
        {/* Dynamic specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(220px circle at ${x} ${y}, rgba(140, 148, 255, 0.16), transparent 70%)`
            ),
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Extruded 3D bottom bevel accent */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-opacity ${
            isSelected
              ? 'bg-gradient-to-r from-transparent via-[#6F78FF] to-transparent opacity-100'
              : 'bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100'
          }`}
        />

        {/* Top row: 3D extruded icon cube + plan badge */}
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative flex items-center justify-between gap-2"
        >
          <span
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.35)_inset]"
            style={{
              background: `linear-gradient(145deg, ${item.accent}, #0B0D14 145%)`,
            }}
          >
            {item.monogram}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${
              item.planNote === 'All plans'
                ? 'border border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                : 'border border-[#6F78FF]/30 bg-[#2F37D9]/25 text-[#B4BBFF]'
            }`}
          >
            {item.planNote === 'All plans' ? 'All plans' : 'Pro & Agency'}
          </span>
        </div>

        {/* Bottom text floating on Z-layer */}
        <div style={{ transform: 'translateZ(14px)' }} className="relative mt-4">
          <p className="truncate font-display text-sm font-bold text-white">
            {item.name}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-zinc-400">
            {item.category}
          </p>
          <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSelected ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-zinc-600 group-hover:bg-[#8B93FF]'
              }`}
            />
            <span className="truncate">{item.protocol}</span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}

export function TrustSection() {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [selectedName, setSelectedName] = useState<string>('Claude (MCP)');

  const handleFilterChange = (nextFilter: FilterGroup) => {
    setFilter(nextFilter);
    if (nextFilter !== 'all') {
      const visible = ENRICHED_INTEGRATIONS.filter((i) => i.group === nextFilter);
      if (!visible.some((i) => i.name === selectedName) && visible[0]) {
        setSelectedName(visible[0].name);
      }
    }
  };

  const filteredItems =
    filter === 'all'
      ? ENRICHED_INTEGRATIONS
      : ENRICHED_INTEGRATIONS.filter((i) => i.group === filter);

  const selectedItem =
    ENRICHED_INTEGRATIONS.find((i) => i.name === selectedName) ??
    ENRICHED_INTEGRATIONS[3];

  return (
    <section
      id="trust"
      aria-label="Native ecosystem, verified integrations and operational guarantees"
      className="border-b border-zinc-200/80 bg-[#FAFAFB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3D Architectural Ecosystem Stage */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-900/90 bg-[#0B0D14] p-5 shadow-[0_32px_90px_-28px_rgba(11,13,20,0.65),0_1px_0_rgba(255,255,255,0.08)_inset] sm:p-8 lg:p-10">
            {/* 3D Perspective Grid Floor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-72 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(111,120,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(111,120,255,0.16) 1px, transparent 1px)',
                backgroundSize: '42px 42px',
                transform: 'perspective(650px) rotateX(62deg) scale(1.4)',
                transformOrigin: 'center bottom',
                maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)',
              }}
            />

            {/* Ambient Volumetric Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#2F37D9]/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-[280px] w-[360px] rounded-full bg-indigo-500/15 blur-[95px]"
            />

            {/* Top Header Row */}
            <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
              <div className="lg:max-w-lg">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#6F78FF]/30 bg-[#2F37D9]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B4BBFF]">
                  <Radio className="h-3.5 w-3.5 text-[#8B93FF]" />
                  Native Ecosystem & Verified Integrations
                </div>
                <h2 className="mt-3 text-balance font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl lg:text-[32px] lg:leading-[1.15]">
                  Connected to your stack — with one safety engine at the core
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap">
                <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1 sm:flex-nowrap">
                  {FILTER_TABS.map((tab) => {
                    const active = filter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleFilterChange(tab.id)}
                        className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#2F37D9] text-white shadow-[0_6px_16px_-4px_rgba(47,55,217,0.7)]'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={AMPLIFLOW_URLS.integrations}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#6F78FF]/50 hover:text-white"
                >
                  All docs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* 3D Core Hub + Interactive Spatial Grid */}
            <div className="relative mt-8 grid items-center gap-7 lg:grid-cols-12">
              {/* Left: 3D Extruded Ampliflow Core Monolith + Live Inspector */}
              <div className="min-w-0 lg:col-span-4">
                <div className="relative rounded-2xl border border-white/12 bg-gradient-to-b from-[#171A28] to-[#0F111A] p-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.14)_inset]">
                  {/* Animated Orbital Signal Rings + 3D Core Tile */}
                  <div className="relative flex flex-col items-center justify-center py-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#6F78FF]/20"
                      style={{
                        transform: 'perspective(500px) rotateX(68deg)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-[#6F78FF]/15"
                      style={{
                        transform: 'perspective(500px) rotateX(68deg)',
                      }}
                    />

                    {/* Stacked 3D Floating Isometric Core Block */}
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative z-10"
                    >
                      {/* Extruded 3D shadow slab */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-2 -bottom-2.5 h-6 rounded-2xl bg-[#2F37D9]/45 blur-md"
                      />
                      {/* Lower bevel layer */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-1.5 h-full rounded-2xl border border-[#4E56F0]/40 bg-[#1B206A]"
                      />
                      {/* Top ceramic-glass face */}
                      <div className="relative flex flex-col items-center rounded-2xl border border-white/25 bg-gradient-to-b from-[#2F37D9] via-[#2830C4] to-[#1D2399] px-6 py-4 shadow-[0_1px_0_rgba(255,255,255,0.4)_inset,0_16px_32px_-12px_rgba(47,55,217,0.85)]">
                        <AmpliflowLogo variant="dark" />
                        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#D6DAFF] ring-1 ring-white/15">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Cloud Core · 6 Safety Checks
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Selected Integration Live Inspector */}
                  <div className="mt-3 rounded-xl border border-white/10 bg-black/35 p-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedItem.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                            {selectedItem.group === 'mcp' ? (
                              <Cpu className="h-3.5 w-3.5 text-[#8B93FF]" />
                            ) : selectedItem.group === 'dev' ? (
                              <Webhook className="h-3.5 w-3.5 text-[#8B93FF]" />
                            ) : (
                              <Sparkles className="h-3.5 w-3.5 text-[#8B93FF]" />
                            )}
                            {selectedItem.name}
                          </span>
                          <span className="font-mono text-[10px] text-emerald-300">
                            {selectedItem.planNote}
                          </span>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                          {selectedItem.summary}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#A5AEFF]">
                          <span className="truncate">{selectedItem.endpoint}</span>
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="mt-3 text-center text-[11px] text-zinc-400">
                    Hover or click any 3D node to inspect its connection
                  </p>
                </div>
              </div>

              {/* Right: 3D Interactive Tilt Cards Matrix */}
              <div className="min-w-0 lg:col-span-8">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {filteredItems.map((item) => (
                    <Integration3DCard
                      key={item.name}
                      item={item}
                      isSelected={selectedItem.name === item.name}
                      onSelect={() => setSelectedName(item.name)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Elevated 3D Tactile Operational Guarantees Strip */}
        <Reveal delay={0.08}>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATIONAL_GUARANTEES.map((item) => (
              <div
                key={item.label}
                className="group relative rounded-2xl border border-zinc-200/90 border-b-[3px] border-b-zinc-300/90 bg-white p-5 shadow-[0_12px_28px_-16px_rgba(23,23,23,0.12),0_1px_0_rgba(255,255,255,0.9)_inset] transition-all duration-200 hover:-translate-y-1 hover:border-[#2F37D9]/35 hover:border-b-[#2F37D9] hover:shadow-[0_18px_36px_-16px_rgba(47,55,217,0.22)] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums text-[#171717]">
                    {item.value}
                  </p>
                  <ShieldCheck className="h-4 w-4 text-[#2F37D9]/70 transition-colors group-hover:text-[#2F37D9]" />
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#2F37D9]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
