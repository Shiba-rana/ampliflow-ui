import { Linkedin, Mail } from 'lucide-react';
import { AmpliflowLogo } from '../ui/AmpliflowLogo';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

interface FooterLink {
  label: string;
  href: string;
  internal?: boolean;
}

const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Sequence builder', href: AMPLIFLOW_URLS.sequences },
      { label: 'Campaign analytics', href: AMPLIFLOW_URLS.analytics },
      { label: 'Unified inbox', href: AMPLIFLOW_URLS.inbox },
      { label: 'AI assistants (MCP)', href: AMPLIFLOW_URLS.ai },
      { label: 'Account safety', href: AMPLIFLOW_URLS.safety },
      { label: 'Integrations', href: AMPLIFLOW_URLS.integrations },
      { label: 'Pricing', href: '#pricing', internal: true },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'For founders', href: AMPLIFLOW_URLS.solutions.founders },
      { label: 'For sales teams', href: AMPLIFLOW_URLS.solutions.salesTeams },
      { label: 'For agencies', href: AMPLIFLOW_URLS.solutions.agencies },
      { label: 'For recruiters', href: AMPLIFLOW_URLS.solutions.recruiters },
      { label: 'For creators', href: AMPLIFLOW_URLS.solutions.creators },
      { label: 'Book a demo', href: AMPLIFLOW_URLS.bookDemo },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: '61 Template library', href: AMPLIFLOW_URLS.templates },
      { label: 'Documentation', href: AMPLIFLOW_URLS.docs },
      { label: 'Help Center', href: AMPLIFLOW_URLS.help },
      { label: 'Blog', href: AMPLIFLOW_URLS.blog },
      { label: 'Changelog', href: AMPLIFLOW_URLS.changelog },
      { label: 'Free LinkedIn tools', href: AMPLIFLOW_URLS.tools },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'Ampliflow vs Dripify', href: AMPLIFLOW_URLS.compare.dripify },
      { label: 'Ampliflow vs Expandi', href: AMPLIFLOW_URLS.compare.expandi },
      { label: 'Ampliflow vs Waalaxy', href: AMPLIFLOW_URLS.compare.waalaxy },
      { label: 'Ampliflow vs HeyReach', href: AMPLIFLOW_URLS.compare.heyreach },
      { label: 'Ampliflow vs Skylead', href: AMPLIFLOW_URLS.compare.skylead },
      { label: 'Best tools of 2026', href: AMPLIFLOW_URLS.compare.bestTools },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: AMPLIFLOW_URLS.about },
      { label: 'Careers', href: AMPLIFLOW_URLS.careers },
      { label: 'Brand guidelines', href: AMPLIFLOW_URLS.brand },
      { label: 'Privacy Policy', href: AMPLIFLOW_URLS.legal.privacy },
      { label: 'Terms of Service', href: AMPLIFLOW_URLS.legal.terms },
      { label: 'DPA & SLA', href: AMPLIFLOW_URLS.legal.dpa },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <a href="#" aria-label="Ampliflow home">
              <AmpliflowLogo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600">
              LinkedIn outreach automation that respects your account. Runs in the
              cloud, at a human pace, for founders, sales teams, recruiters, and
              agencies.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={AMPLIFLOW_URLS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Ampliflow on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-[#2F37D9]/40 hover:bg-[#EEF0FE] hover:text-[#2F37D9]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={AMPLIFLOW_URLS.email}
                aria-label="Email Ampliflow at hi@ampliflow.in"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 transition-colors hover:border-[#2F37D9]/40 hover:bg-[#EEF0FE] hover:text-[#2F37D9]"
              >
                <Mail className="h-3.5 w-3.5" />
                hi@ampliflow.in
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#171717]">
                  {col.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.internal ? undefined : '_blank'}
                        rel={link.internal ? undefined : 'noreferrer'}
                        className="text-sm text-zinc-500 transition-colors hover:text-[#2F37D9] lg:whitespace-nowrap"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Status Strip */}
        <div className="mt-12 border-t border-zinc-200/80 pt-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
              <a
                href={AMPLIFLOW_URLS.status}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-medium text-zinc-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                System status
              </a>
              <a
                href={AMPLIFLOW_URLS.legal.privacy}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#171717]"
              >
                Privacy
              </a>
              <a
                href={AMPLIFLOW_URLS.legal.terms}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#171717]"
              >
                Terms
              </a>
              <a
                href={AMPLIFLOW_URLS.legal.subprocessors}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#171717]"
              >
                Subprocessors
              </a>
              <a
                href={AMPLIFLOW_URLS.legal.reportAbuse}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#171717]"
              >
                Report abuse
              </a>
            </div>
            <p className="text-xs text-zinc-500">© 2026 Ampliflow. All rights reserved.</p>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">
            Ampliflow is an independent product and is not affiliated with, endorsed by
            or sponsored by LinkedIn Corporation. LinkedIn is a registered trademark of
            LinkedIn Corporation.
          </p>
        </div>
      </div>
    </footer>
  );
}
