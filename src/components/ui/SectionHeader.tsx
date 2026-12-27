import { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  action,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <Reveal
      className={`${
        isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'
      }`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${
          dark
            ? 'border-white/12 bg-white/[0.05] text-[#A5AEFF]'
            : 'border-[#2F37D9]/15 bg-[#EEF0FE] text-[#2F37D9]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            dark ? 'bg-[#6F78FF]' : 'bg-[#2F37D9]'
          }`}
        />
        {eyebrow}
      </div>

      <h2
        className={`mt-4 text-balance font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[42px] lg:leading-[1.12] ${
          dark ? 'text-white' : 'text-[#171717]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          {description}
        </p>
      )}

      {action && (
        <div className={`mt-6 flex flex-wrap gap-3 ${isCenter ? 'justify-center' : ''}`}>
          {action}
        </div>
      )}
    </Reveal>
  );
}
