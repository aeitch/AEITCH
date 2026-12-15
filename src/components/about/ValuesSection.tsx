import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ACCENTS, CULTURE_VALUES, type CultureValue } from '../../data/about';
import { AboutSection, Reveal, withAlpha } from './SectionHeader';

/* Simple line icons, drawn in the value's accent color. */
const ICONS: Record<CultureValue['icon'], React.ReactNode> = {
  craft: (
    <>
      <path d="M8 7l-5 5 5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M13.5 4l-3 16" />
    </>
  ),
  ownership: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />
      <path d="M8.8 12l2.3 2.3 4.3-4.6" />
    </>
  ),
  learning: (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M10.8 12.2L20 3" />
      <path d="M16.5 6.5l2.5 2.5" />
      <path d="M14 9l2 2" />
    </>
  ),
};

const ValueCard: React.FC<{ v: CultureValue; index: number }> = ({ v, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const c = ACCENTS[v.accent];

  // Cursor-follow glow via CSS variables (no re-renders).
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="group relative h-full rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(0deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Cursor glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), ${withAlpha(c, 0.13)}, transparent 45%)` }}
        aria-hidden="true"
      />
      {/* Accent border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ border: `1px solid ${withAlpha(c, 0.35)}` }}
        aria-hidden="true"
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-px opacity-50 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${c}, transparent)` }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full">
        <div className="flex items-start justify-between mb-8 sm:mb-10">
          <span className="font-mono text-[13px] tracking-widest" style={{ color: c }}>
            0{index + 1}
          </span>
          <span
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-shadow duration-300"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${withAlpha(c, 0.16)} 0%, rgba(0,0,0,0.85) 80%)`,
              border: `1px solid ${withAlpha(c, 0.3)}`,
              boxShadow: `0 0 14px ${withAlpha(c, 0.12)}`,
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-[22px] h-[22px]"
              fill="none"
              stroke={c}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONS[v.icon]}
            </svg>
          </span>
        </div>

        <h3 className="font-sans font-normal text-[21px] sm:text-[22px] leading-tight text-white tracking-tight">
          {v.title}
        </h3>
        <p className="mt-3 mb-6 font-poppins text-[14px] text-white/70 leading-relaxed">{v.line}</p>
        <p className="mt-auto pt-5 font-poppins text-[13px] text-white/45 leading-relaxed border-t border-white/[0.06]">
          {v.detail}
        </p>
      </div>
    </motion.div>
  );
};

export const ValuesSection: React.FC = () => (
  <AboutSection id="values" labelledBy="values-title">
    <Reveal className="flex flex-col desktop:flex-row desktop:items-end desktop:justify-between gap-5 desktop:gap-16">
      <div className="flex flex-col gap-4 max-w-[640px]">
        <span className="font-mono text-[12px] tracking-widest uppercase" style={{ color: ACCENTS.amber }}>
          How we think &amp; build
        </span>
        <h2
          id="values-title"
          className="font-sans font-normal text-[28px] sm:text-[38px] desktop:text-[44px] leading-[1.08] tracking-[-0.03em] text-white"
        >
          The rules we actually work by.
        </h2>
      </div>
      <p className="font-poppins text-white/60 text-[14.5px] sm:text-[15.5px] leading-relaxed max-w-[420px]">
        Four values, one in each of our service colors. We use them in code reviews, client calls and every release.
      </p>
    </Reveal>

    <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-4 gap-4 sm:gap-5">
      {CULTURE_VALUES.map((v, i) => (
        <Reveal key={v.id} delay={i * 0.08} className="h-full">
          <ValueCard v={v} index={i} />
        </Reveal>
      ))}
    </div>
  </AboutSection>
);

export default ValuesSection;
