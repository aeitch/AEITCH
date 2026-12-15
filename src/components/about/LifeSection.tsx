import React from 'react';
import { motion } from 'framer-motion';
import { ACCENTS, LIFE_MOMENTS, type LifeMoment } from '../../data/about';
import { AboutSection, Reveal, SectionHeader, withAlpha } from './SectionHeader';

const MetaRow: React.FC<{ m: LifeMoment; color: string }> = ({ m, color }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span
      className="font-mono text-[11px] tracking-widest uppercase px-2 py-1 rounded-md"
      style={{ color, backgroundColor: withAlpha(color, 0.1), border: `1px solid ${withAlpha(color, 0.3)}` }}
    >
      {m.kind}
    </span>
    {m.when && <span className="font-mono text-[11.5px] tracking-wider text-white/55">{m.when}</span>}
    {m.location && (
      <span className="inline-flex items-center gap-1 font-poppins text-[12px] text-white/55">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 1 1 13 0c0 5.3-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.3" />
        </svg>
        {m.location}
      </span>
    )}
  </div>
);

const ComingSoonPhotos: React.FC<{ color: string }> = ({ color }) => (
  <div
    className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
    style={{
      background: `radial-gradient(70% 60% at 50% 40%, ${withAlpha(color, 0.16)}, transparent 70%), repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 10px, transparent 10px 20px)`,
    }}
  >
    <span
      className="w-12 h-12 rounded-2xl flex items-center justify-center bg-black/60"
      style={{ border: `1px solid ${withAlpha(color, 0.45)}`, boxShadow: `0 0 24px ${withAlpha(color, 0.3)}` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.6">
        <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    </span>
    <span className="font-mono text-[11.5px] tracking-widest uppercase" style={{ color }}>
      Photos coming soon
    </span>
  </div>
);

const Photo: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className = '' }) => (
  <div className={`relative overflow-hidden rounded-xl bg-black ${className}`}>
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover scale-[1.01] group-hover:scale-[1.05] transition-transform duration-700 ease-out"
    />
  </div>
);

/** 1 photo → full; 2 → side by side; 3+ → one large + two stacked. */
const PhotoGrid: React.FC<{ photos: LifeMoment['photos'] }> = ({ photos }) => {
  if (photos.length === 1)
    return (
      <div className="absolute inset-1.5 grid">
        <Photo {...photos[0]} />
      </div>
    );
  if (photos.length === 2)
    return (
      <div className="absolute inset-1.5 grid grid-cols-2 gap-1.5">
        {photos.map((p) => <Photo key={p.src} {...p} />)}
      </div>
    );
  return (
    <div className="absolute inset-1.5 grid grid-cols-[3fr_2fr] grid-rows-2 gap-1.5">
      <Photo {...photos[0]} className="row-span-2" />
      <Photo {...photos[1]} />
      <Photo {...photos[2]} />
    </div>
  );
};

const MomentCard: React.FC<{ m: LifeMoment }> = ({ m }) => {
  const c = ACCENTS[m.accent];
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative h-full rounded-2xl border border-white/10 hover:border-white/20 bg-white/[0.02] overflow-hidden flex flex-col transition-colors duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {m.photos.length > 0 ? <PhotoGrid photos={m.photos} /> : <ComingSoonPhotos color={c} />}
      </div>
      <div className="relative p-5 sm:p-6 flex flex-col gap-3 flex-1">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `radial-gradient(400px circle at top left, ${withAlpha(c, 0.1)}, transparent 70%)` }}
          aria-hidden="true"
        />
        <div className="relative"><MetaRow m={m} color={c} /></div>
        <h3 className="relative font-sans font-normal text-[20px] sm:text-[22px] text-white tracking-tight">{m.title}</h3>
        <p className="relative font-poppins text-[14px] text-white/65 leading-relaxed">{m.body}</p>
      </div>
    </motion.article>
  );
};

const FeaturedTrip: React.FC<{ m: LifeMoment }> = ({ m }) => {
  const c = ACCENTS[m.accent];
  const [main, ...rest] = m.photos;
  return (
    <article className="relative rounded-[24px] border border-white/10 bg-white/[0.02] overflow-hidden">
      <div className="grid grid-cols-1 desktop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* Photo mosaic */}
        <div className="grid grid-cols-2 grid-rows-[auto_auto] desktop:grid-rows-2 gap-1.5 p-1.5">
          {main && (
            <div className="relative col-span-2 aspect-[16/9] desktop:aspect-auto desktop:min-h-[300px] rounded-[18px] overflow-hidden group">
              <img
                src={main.src}
                alt={main.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
              />
            </div>
          )}
          {rest.slice(0, 2).map((p) => (
            <div key={p.src} className="relative aspect-[4/3] desktop:aspect-auto desktop:min-h-[220px] rounded-[18px] overflow-hidden group">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />
            </div>
          ))}
        </div>

        {/* Copy */}
        <div className="relative p-6 sm:p-8 desktop:p-10 flex flex-col justify-center gap-4">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(70% 60% at 100% 0%, ${withAlpha(c, 0.12)}, transparent 70%)` }}
            aria-hidden="true"
          />
          <div className="relative"><MetaRow m={m} color={c} /></div>
          <h3 className="relative font-sans font-normal text-[26px] sm:text-[34px] text-white tracking-[-0.02em] leading-tight">
            {m.title}
          </h3>
          <p className="relative font-poppins text-[14.5px] sm:text-[16px] text-white/70 leading-relaxed">{m.body}</p>
          <div
            className="relative mt-2 inline-flex self-start items-center gap-2.5 rounded-full border border-dashed px-4 py-2"
            style={{ borderColor: withAlpha(c, 0.35) }}
          >
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full animate-ping opacity-60" style={{ backgroundColor: c }} />
              <span className="relative w-2 h-2 rounded-full" style={{ backgroundColor: c }} />
            </span>
            <span className="font-poppins text-[13px] text-white/75">More expeditions coming soon</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export const LifeSection: React.FC = () => {
  const featured = LIFE_MOMENTS.find((m) => m.kind === 'Trip' && m.photos.length > 0);
  const others = LIFE_MOMENTS.filter((m) => m !== featured);

  return (
    <AboutSection id="life" labelledBy="life-title">
      <SectionHeader
        id="life-title"
        eyebrow="Life at AEITCH"
        accent={ACCENTS.blue}
        title={
          <>
            Trips, events <span className="text-white/60">&amp; the moments in between</span>
          </>
        }
        lead="We ship hard and celebrate harder. A few of the days that brought the team closer."
      />

      <div className="mt-12 sm:mt-16 flex flex-col gap-5 sm:gap-6">
        {featured && (
          <Reveal>
            <FeaturedTrip m={featured} />
          </Reveal>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-5 sm:gap-6">
          {others.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.08} className="h-full">
              <MomentCard m={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </AboutSection>
  );
};

export default LifeSection;
