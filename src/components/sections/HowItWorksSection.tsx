import {
  Link2,
  Users,
  Sparkles,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

const STEPS = [
  {
    number: '01',
    title: 'Connect LinkedIn',
    description:
      'Sign up with Google or a 6-digit email code, then connect your LinkedIn account in one click via the Chrome extension or secure hosted sign-in. Nothing needs to stay open on your laptop.',
    badge: 'Runs 24/7 in the cloud',
    icon: Link2,
  },
  {
    number: '02',
    title: 'Define your audience',
    description:
      'Paste a LinkedIn or Sales Navigator search URL (import up to 2,000 people a day), upload a CSV, paste profile URLs, or stream leads programmatically via the REST API.',
    badge: 'Sales Navigator + CSV + API',
    icon: Users,
  },
  {
    number: '03',
    title: 'Generate personalized campaigns',
    description:
      'Describe who you want to reach and let AI draft your sequence and messages — or customize one of 61 reviewed templates with Launch Guard locking unfinished placeholders.',
    badge: 'AI drafting + 61 templates',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Launch and monitor results',
    description:
      'Ampliflow paces every action inside your working hours with random delays, pauses a lead the instant they reply, and streams every thread into your Unified Inbox & Analytics.',
    badge: 'Auto-pauses on reply',
    icon: Activity,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            eyebrow="How It Works"
            title="Up and running in a few minutes"
            description="No week-long setup project. Connect once, review every drafted message before anything sends, and let cloud automation handle the daily follow-through."
          />

          <Reveal delay={0.08} className="shrink-0">
            <a
              href={AMPLIFLOW_URLS.signup}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2F37D9]"
            >
              Start 7-day free trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* 4-Step Connected Grid */}
        <div className="relative mt-14">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-9 hidden h-px bg-gradient-to-r from-[#2F37D9]/20 via-[#2F37D9]/45 to-[#2F37D9]/20 lg:block"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.06}>
                  <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2F37D9]/35 hover:shadow-[0_18px_40px_-20px_rgba(47,55,217,0.22)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#2F37D9]/20 bg-[#EEF0FE] text-[#2F37D9] transition-colors group-hover:bg-[#2F37D9] group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-sm font-bold text-zinc-300 transition-colors group-hover:text-[#2F37D9]">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-lg font-bold leading-snug text-[#171717] lg:min-h-[3.1rem]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-zinc-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2F37D9]" />
                        {step.badge}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
