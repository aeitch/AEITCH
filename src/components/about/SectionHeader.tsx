import React from 'react';
import { motion } from 'framer-motion';

/** Turn `rgb(r, g, b)` (or `#rrggbb`) into `rgba(r, g, b, a)`. */
export const withAlpha = (color: string, alpha: number): string => {
  const rgb = color.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if (rgb) return `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${alpha})`;
  const hex = color.replace('#', '');
  if (hex.length === 6) {
    const n = parseInt(hex, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  return color;
};

/** Scroll-triggered fade + rise. SSR-safe (whileInView only runs in the browser). */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ type: 'spring', duration: 0.7, bounce: 0, delay }}
  >
    {children}
  </motion.div>
);

interface SectionHeaderProps {
  eyebrow: string;
  accent: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'center' | 'left';
  id?: string;
}

/** Same eyebrow pill as ProcessSection, plus title + lead. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  accent,
  title,
  lead,
  align = 'center',
  id,
}) => (
  <Reveal
    className={`flex flex-col gap-4 sm:gap-5 ${
      align === 'center' ? 'items-center text-center mx-auto max-w-[760px]' : 'items-start text-left max-w-[620px]'
    }`}
  >
    <div
      className="inline-flex items-center gap-2 px-2.5 py-1"
      style={{
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: accent, boxShadow: `0 0 10px ${withAlpha(accent, 0.8)}` }}
        aria-hidden="true"
      />
      <span className="text-[12px] font-medium tracking-tight leading-none" style={{ color: accent }}>
        {eyebrow}
      </span>
    </div>
    <h2
      id={id}
      className="font-sans font-normal text-[28px] sm:text-[38px] desktop:text-[46px] leading-[1.08] tracking-[-0.03em] text-white"
    >
      {title}
    </h2>
    {lead && (
      <p className="font-poppins text-white/65 text-[14.5px] sm:text-[16px] leading-relaxed">{lead}</p>
    )}
  </Reveal>
);

/** Wrapper with the site's standard horizontal padding + max width. */
export const AboutSection: React.FC<{
  id: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}> = ({ id, children, className = '', labelledBy }) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={`relative z-10 w-full py-16 sm:py-20 desktop:py-28 px-4 sm:px-6 tablet:px-12 desktop:px-[80px] scroll-mt-24 ${className}`}
  >
    <div className="w-full max-w-[1440px] mx-auto">{children}</div>
  </section>
);
