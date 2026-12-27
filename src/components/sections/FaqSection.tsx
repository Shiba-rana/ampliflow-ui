import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, ArrowUpRight, Mail } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { VERIFIED_FAQS, AMPLIFLOW_URLS } from '../../data/ampliflowData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-zinc-200/80 bg-[#FAFAFB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Frequently Asked Questions"
          title="Clear answers before you start your trial"
          description="Everything you need to know about account safety, Sales Navigator, Claude/ChatGPT MCP access, and billing."
        />

        <Reveal delay={0.08} className="mt-12">
          <div className="divide-y divide-zinc-200/80 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xs">
            {VERIFIED_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-zinc-50/70 sm:px-7"
                  >
                    <span className="font-display text-base font-bold text-[#171717] sm:text-[17px]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? 'rotate-45 border-[#2F37D9] bg-[#2F37D9] text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pt-0 text-sm leading-relaxed text-zinc-600 sm:px-7 sm:text-[15px]">
                          <p>{item.answer}</p>
                          {item.linkLabel && item.linkHref && (
                            <a
                              href={item.linkHref}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2F37D9] hover:text-[#242BB8]"
                            >
                              {item.linkLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Direct Help Footer */}
        <Reveal delay={0.12} className="mt-8 text-center">
          <p className="text-sm text-zinc-600">
            Have a specific workflow or team question?{' '}
            <a
              href={AMPLIFLOW_URLS.email}
              className="inline-flex items-center gap-1 font-semibold text-[#2F37D9] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              hi@ampliflow.in
            </a>{' '}
            or{' '}
            <a
              href={AMPLIFLOW_URLS.bookDemo}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#171717] underline decoration-zinc-300 underline-offset-4 hover:text-[#2F37D9]"
            >
              book a demo
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
