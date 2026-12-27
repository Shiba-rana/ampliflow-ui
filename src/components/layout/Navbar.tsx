import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  GitBranch,
  BarChart3,
  ShieldCheck,
  Inbox,
  Sparkles,
  Plug,
  Rocket,
  Users,
  Building2,
  UserSearch,
  BookOpen,
  FileCode2,
  History,
  Wrench,
} from 'lucide-react';
import { AmpliflowLogo } from '../ui/AmpliflowLogo';
import { AMPLIFLOW_URLS } from '../../data/ampliflowData';

type DropdownKey = 'features' | 'solutions' | 'resources' | null;

const FEATURE_LINKS = [
  {
    title: 'Sequence builder',
    description: 'Multi-step LinkedIn sequences with waits & branches.',
    href: '#showcase',
    icon: GitBranch,
  },
  {
    title: 'Campaign analytics',
    description: 'Acceptance rates, replies & per-step conversion.',
    href: '#analytics',
    icon: BarChart3,
  },
  {
    title: 'Unified inbox',
    description: 'Every reply in one place, with AI summaries.',
    href: '#showcase',
    icon: Inbox,
  },
  {
    title: 'AI assistants (MCP)',
    description: 'Run outreach from Claude, ChatGPT & Cursor.',
    href: '#ai-automation',
    icon: Sparkles,
  },
  {
    title: 'Account safety',
    description: 'Human-paced cloud sending on every plan.',
    href: '#security',
    icon: ShieldCheck,
  },
  {
    title: 'Integrations & API',
    description: 'Slack alerts, Zapier, Make, n8n & REST API.',
    href: '#trust',
    icon: Plug,
  },
];

const SOLUTION_LINKS = [
  {
    title: 'For founders',
    description: 'Founder-led pipeline in ~90 minutes a week.',
    href: AMPLIFLOW_URLS.solutions.founders,
    icon: Rocket,
  },
  {
    title: 'For sales teams',
    description: 'Steady, safe outreach on every rep seat.',
    href: AMPLIFLOW_URLS.solutions.salesTeams,
    icon: Users,
  },
  {
    title: 'For agencies',
    description: 'One isolated seat per client, 1-click switch.',
    href: AMPLIFLOW_URLS.solutions.agencies,
    icon: Building2,
  },
  {
    title: 'For recruiters',
    description: 'Candidate outreach that respects your profile.',
    href: AMPLIFLOW_URLS.solutions.recruiters,
    icon: UserSearch,
  },
];

const RESOURCE_LINKS = [
  {
    title: '61 Template library',
    description: 'Reviewed outreach campaigns for 9 goals.',
    href: AMPLIFLOW_URLS.templates,
    icon: BookOpen,
  },
  {
    title: 'Documentation & MCP',
    description: 'Guides for setup, API & mcp.ampliflow.in.',
    href: AMPLIFLOW_URLS.docs,
    icon: FileCode2,
  },
  {
    title: 'Public changelog',
    description: 'Everything we ship, documented openly.',
    href: AMPLIFLOW_URLS.changelog,
    icon: History,
  },
  {
    title: 'Free LinkedIn tools',
    description: 'Formatter, carousel maker & ROI calculator.',
    href: AMPLIFLOW_URLS.tools,
    icon: Wrench,
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openedByHoverRef = useRef<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleMouseEnter = (key: DropdownKey) => {
    openedByHoverRef.current = key;
    setOpenDropdown(key);
  };

  const handleMouseLeave = () => {
    openedByHoverRef.current = null;
    setOpenDropdown(null);
  };

  const toggleDropdown = (key: DropdownKey) => {
    if (openedByHoverRef.current === key) {
      // Keep open even when mouseEnter and click fire in the same tick
      openedByHoverRef.current = null;
      setOpenDropdown(key);
      return;
    }
    openedByHoverRef.current = null;
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-zinc-200/80 bg-white/88 backdrop-blur-xl shadow-[0_1px_12px_rgba(23,23,23,0.04)]'
          : 'border-b border-transparent bg-white/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          aria-label="Ampliflow home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F37D9]"
        >
          <AmpliflowLogo />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <a
            href="#showcase"
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-[#171717]"
          >
            Product
          </a>

          {/* Features Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('features')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('features')}
              aria-expanded={openDropdown === 'features'}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-[#171717]"
            >
              Features
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                  openDropdown === 'features' ? 'rotate-180 text-[#2F37D9]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'features' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-2"
                >
                  <div className="rounded-2xl border border-zinc-200/90 bg-white p-3 shadow-[0_20px_50px_-12px_rgba(23,23,23,0.14)]">
                    <div className="grid grid-cols-2 gap-1.5">
                      {FEATURE_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F6FF]"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-[#2F37D9]/25 group-hover:bg-[#EEF0FE] group-hover:text-[#2F37D9]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-[#171717] group-hover:text-[#2F37D9]">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-zinc-500">
                                {item.description}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('solutions')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('solutions')}
              aria-expanded={openDropdown === 'solutions'}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-[#171717]"
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                  openDropdown === 'solutions' ? 'rotate-180 text-[#2F37D9]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2"
                >
                  <div className="rounded-2xl border border-zinc-200/90 bg-white p-3 shadow-[0_20px_50px_-12px_rgba(23,23,23,0.14)]">
                    <div className="space-y-1">
                      {SOLUTION_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F6FF]"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-[#2F37D9]/25 group-hover:bg-[#EEF0FE] group-hover:text-[#2F37D9]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-[#171717] group-hover:text-[#2F37D9]">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-zinc-500">
                                {item.description}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="mt-2 border-t border-zinc-100 pt-2">
                      <a
                        href={AMPLIFLOW_URLS.bookDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-[#EEF0FE] hover:text-[#2F37D9]"
                      >
                        <span>Not sure where to start? Book a demo with a founder</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#pricing"
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-[#171717]"
          >
            Pricing
          </a>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('resources')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('resources')}
              aria-expanded={openDropdown === 'resources'}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-[#171717]"
            >
              Resources
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                  openDropdown === 'resources' ? 'rotate-180 text-[#2F37D9]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'resources' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute right-0 top-full w-[380px] pt-2"
                >
                  <div className="rounded-2xl border border-zinc-200/90 bg-white p-3 shadow-[0_20px_50px_-12px_rgba(23,23,23,0.14)]">
                    <div className="space-y-1">
                      {RESOURCE_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setOpenDropdown(null)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F6FF]"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-colors group-hover:border-[#2F37D9]/25 group-hover:bg-[#EEF0FE] group-hover:text-[#2F37D9]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-[#171717] group-hover:text-[#2F37D9]">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-zinc-500">
                                {item.description}
                              </span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={AMPLIFLOW_URLS.login}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#171717]"
          >
            Login
          </a>
          <a
            href={AMPLIFLOW_URLS.signup}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#2F37D9] active:scale-[0.98]"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200/90 text-zinc-700 transition-colors hover:bg-zinc-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-zinc-200/80 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {[
                { label: 'Product', href: '#showcase' },
                { label: 'Features', href: '#features' },
                { label: 'How it works', href: '#how-it-works' },
                { label: 'Analytics', href: '#analytics' },
                { label: 'AI & MCP', href: '#ai-automation' },
                { label: 'Account Safety', href: '#security' },
                { label: 'Solutions', href: '#solutions' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-[#2F37D9]"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-zinc-100 pt-4">
                <a
                  href={AMPLIFLOW_URLS.login}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-[#171717] hover:bg-zinc-50"
                >
                  Login
                </a>
                <a
                  href={AMPLIFLOW_URLS.signup}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2F37D9]"
                >
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
