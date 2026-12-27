import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

export function FinalCtaSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0C10] px-6 py-16 text-center shadow-[0_32px_80px_-24px_rgba(11,12,16,0.55)] sm:px-12 sm:py-20 lg:px-20">
            {/* Ambient Cobalt Radial Glow & Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_55%,transparent_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-[#2F37D9]/35 blur-[110px]"
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-medium text-[#B3BAFF]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                7-day free trial · Same safety engine on every plan
              </div>

              <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.08]">
                Ready to Make Every LinkedIn Conversation Count?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Connect LinkedIn in minutes, draft personalized campaigns with AI, and
                let Ampliflow run safely in the cloud while you focus on replies.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={AMPLIFLOW_URLS.signup}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#171717] shadow-lg transition-all hover:bg-[#EEF0FE] hover:text-[#2F37D9] active:scale-[0.98] sm:w-auto"
                >
                  Get Started Today
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={AMPLIFLOW_URLS.bookDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.1] sm:w-auto"
                >
                  <Calendar className="h-4 w-4 text-zinc-300" />
                  Book a Demo
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B93FF]" />
                  Founding plans from $19/mo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B93FF]" />
                  Month to month, cancel anytime
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B93FF]" />
                  Free setup call included
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
