import React from 'react';
import { ACCENTS, ABOUT_STATS, STORY_CHAPTERS } from '../../data/about';
import { AboutSection, Reveal, SectionHeader, withAlpha } from './SectionHeader';

const RAIL_GRADIENT = `linear-gradient(180deg, ${ACCENTS.coral} 0%, ${ACCENTS.amber} 45%, ${ACCENTS.teal} 75%, ${ACCENTS.blue} 100%)`;

export const StorySection: React.FC = () => (
  <AboutSection id="story" labelledBy="story-title">
    <div className="grid grid-cols-1 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 desktop:gap-20">
      {/* Left: header + stats (sticky on desktop) */}
      <div className="desktop:sticky desktop:top-28 self-start flex flex-col gap-10">
        <SectionHeader
          id="story-title"
          align="left"
          eyebrow="Our Story"
          accent={ACCENTS.coral}
          title={
            <>
              From DevOps engineers <br className="hidden sm:block" />
              <span className="text-white/60">to a full-stack product studio</span>
            </>
          }
          lead="AEITCH started in 2021 with one focus: senior DevOps talent. Five years on we run four service lines, ship products for US companies and build our own."
        />

        <Reveal delay={0.1} className="grid grid-cols-2 gap-3 sm:gap-4">
          {ABOUT_STATS.map((s) => {
            const c = ACCENTS[s.accent];
            return (
              <div
                key={s.label}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 overflow-hidden"
              >
                <div
                  className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl pointer-events-none"
                  style={{ background: withAlpha(c, 0.18) }}
                  aria-hidden="true"
                />
                <div
                  className="relative font-sans text-[26px] sm:text-[34px] leading-none tracking-[-0.03em]"
                  style={{ color: c }}
                >
                  {s.value}
                </div>
                <div className="relative mt-2 font-poppins text-[12.5px] sm:text-[13.5px] text-white/60 leading-snug">
                  {s.label}
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>

      {/* Right: timeline */}
      <ol className="relative flex flex-col gap-5 sm:gap-6 pl-8 sm:pl-12">
        <span
          className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px opacity-60"
          style={{ background: RAIL_GRADIENT }}
          aria-hidden="true"
        />
        {STORY_CHAPTERS.map((ch, i) => {
          const main = ACCENTS[ch.accents[0]];
          return (
            <li key={ch.id} className="relative">
              <Reveal delay={i * 0.06}>
                {/* Node on the rail */}
                <span
                  className="absolute -left-8 sm:-left-12 top-6 w-[23px] h-[23px] sm:w-[31px] sm:h-[31px] rounded-full flex items-center justify-center bg-black"
                  style={{ border: `1px solid ${withAlpha(main, 0.5)}`, boxShadow: `0 0 18px ${withAlpha(main, 0.35)}` }}
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: main }} />
                </span>

                <article className="group relative rounded-2xl border border-white/10 hover:border-white/20 bg-white/[0.02] p-5 sm:p-7 overflow-hidden transition-colors duration-300">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: `radial-gradient(500px circle at top left, ${withAlpha(main, 0.1)}, transparent 70%)` }}
                    aria-hidden="true"
                  />
                  <div className="relative flex flex-wrap items-center gap-3 mb-3">
                    <span
                      className="font-mono text-[11.5px] sm:text-[12px] tracking-widest uppercase px-2 py-1 rounded-md"
                      style={{ color: main, backgroundColor: withAlpha(main, 0.08), border: `1px solid ${withAlpha(main, 0.25)}` }}
                    >
                      {ch.when ?? `Chapter 0${i + 1}`}
                    </span>
                    <span className="flex gap-1.5" aria-hidden="true">
                      {ch.accents.map((a) => (
                        <span key={a} className="w-2 h-2 rounded-full" style={{ backgroundColor: ACCENTS[a] }} />
                      ))}
                    </span>
                  </div>
                  <h3 className="relative font-sans font-normal text-[19px] sm:text-[23px] text-white tracking-tight">
                    {ch.title}
                  </h3>
                  <p className="relative mt-2.5 font-poppins text-[14px] sm:text-[15px] text-white/65 leading-relaxed">
                    {ch.body}
                  </p>
                  <ul className="relative mt-4 flex flex-wrap gap-2">
                    {ch.tags.map((t) => (
                      <li
                        key={t}
                        className="font-poppins text-[12px] text-white/70 px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  </AboutSection>
);

export default StorySection;
