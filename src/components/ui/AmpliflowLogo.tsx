interface AmpliflowLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official Ampliflow mark & wordmark per https://ampliflow.in/brand:
 * 5 vertical rounded waveform bars + lowercase geometric wordmark
 * ("ampli" bold + "flow" regular) in Ampliflow Blue (#2F37D9) on light surfaces.
 */
export function AmpliflowLogo({
  variant = 'light',
  showWordmark = true,
  className = '',
}: AmpliflowLogoProps) {
  const fill = variant === 'dark' ? '#FFFFFF' : '#2F37D9';
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#2F37D9]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="26"
        height="22"
        viewBox="0 0 26 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="0.5" y="7" width="3.2" height="8" rx="1.6" fill={fill} />
        <rect x="5.9" y="3.5" width="3.2" height="15" rx="1.6" fill={fill} />
        <rect x="11.3" y="0.5" width="3.2" height="21" rx="1.6" fill={fill} />
        <rect x="16.7" y="4.5" width="3.2" height="13" rx="1.6" fill={fill} />
        <rect x="22.1" y="8" width="3.2" height="6" rx="1.6" fill={fill} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-[21px] leading-none tracking-[-0.03em] ${textColor}`}
        >
          <span className="font-bold">ampli</span>
          <span className="font-medium opacity-90">flow</span>
        </span>
      )}
    </span>
  );
}
