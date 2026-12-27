import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import {
  VERIFIED_INTEGRATIONS,
  OPERATIONAL_GUARANTEES,
  AMPLIFLOW_URLS,
} from '../../data/ampliflowData';

export function TrustSection() {
  return (
    <section
      id="trust"
      aria-label="Integrations and operational guarantees"
      className="border-b border-zinc-200/80 bg-[#FAFAFB] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Verified Ecosystem & Integrations Strip */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Native Ecosystem & Verified Integrations
            </p>
            <a
              href={AMPLIFLOW_URLS.integrations}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F37D9] transition-colors hover:text-[#242BB8]"
            >
              Explore all integrations
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-9">
            {VERIFIED_INTEGRATIONS.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2F37D9]/30 hover:shadow-[0_8px_20px_-10px_rgba(47,55,217,0.2)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.monogram}
                  </span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] font-semibold text-zinc-500">
                    {item.planNote === 'All plans' ? 'All' : 'Pro+'}
                  </span>
                </div>
                <div className="mt-3">
                  <p className="truncate text-xs font-semibold text-[#171717]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                    {item.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Verified Operational Guarantees Strip */}
        <Reveal delay={0.08}>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-200/80 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATIONAL_GUARANTEES.map((item) => (
              <div key={item.label} className="bg-white p-5 sm:p-6">
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[#171717] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2F37D9]">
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
