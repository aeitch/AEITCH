import React from 'react';
import { motion } from 'framer-motion';
import { ACCENTS, TEAM_MEMBERS } from '../../data/about';
import { AboutSection, Reveal, SectionHeader, withAlpha } from './SectionHeader';

const SERVICE_DOTS = [ACCENTS.amber, ACCENTS.teal, ACCENTS.coral, ACCENTS.blue];

export const TeamSection: React.FC = () => (
  <AboutSection id="team" labelledBy="team-title">
    <SectionHeader
      id="team-title"
      eyebrow="The Team"
      accent={ACCENTS.teal}
      title={
        <>
          The people <span className="text-white/60">behind AEITCH</span>
        </>
      }
      lead="A small, senior team in Pakistan building for clients across the USA."
    />

    <ul className="mt-12 sm:mt-16 grid grid-cols-1 w560:grid-cols-2 w900:grid-cols-3 w1200:grid-cols-5 gap-4 sm:gap-5">
      {TEAM_MEMBERS.map((m, i) => {
        const c = ACCENTS[m.accent];
        return (
          <li key={m.id}>
            <Reveal delay={i * 0.07} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col transition-colors duration-300"
              >
                {/* Accent border on hover */}
                <span
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  style={{ border: `1px solid ${withAlpha(c, 0.45)}` }}
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden bg-black">
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-top grayscale group-hover:grayscale-0 scale-[1.01] group-hover:scale-[1.05] transition-all duration-700 ease-out"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(80% 70% at 50% 100%, ${withAlpha(c, 0.35)}, transparent 70%)` }}
                    aria-hidden="true"
                  />
                  <div className="absolute left-4 right-4 bottom-4">
                    <h3 className="font-sans font-normal text-[19px] sm:text-[20px] text-white tracking-tight leading-tight">
                      {m.name}
                    </h3>
                    <p className="mt-1.5 flex items-start gap-2 font-poppins text-[12.5px] leading-snug" style={{ color: c }}>
                      <span className="mt-[5px] w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: c }} aria-hidden="true" />
                      {m.role}
                    </p>
                  </div>
                </div>

                <div className="relative p-4 sm:p-5 flex flex-col gap-3 flex-1">
                  <p className="font-poppins text-[13.5px] text-white/65 leading-relaxed">{m.bio}</p>
                  <blockquote
                    className="mt-auto pt-3 border-t border-white/10 font-poppins italic text-[13px] text-white/50 leading-relaxed"
                  >
                    “{m.quote}”
                  </blockquote>
                </div>
              </motion.article>
            </Reveal>
          </li>
        );
      })}

      {/* More faces coming soon */}
      <li>
        <Reveal delay={TEAM_MEMBERS.length * 0.07} className="h-full">
          <div className="relative h-full min-h-[280px] rounded-2xl border border-dashed border-white/15 bg-white/[0.015] overflow-hidden flex flex-col items-center justify-center text-center p-6 gap-5">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(60% 50% at 30% 25%, ${withAlpha(ACCENTS.amber, 0.08)}, transparent 70%), radial-gradient(60% 50% at 70% 75%, ${withAlpha(ACCENTS.blue, 0.08)}, transparent 70%)`,
              }}
              aria-hidden="true"
            />
            <div className="relative flex -space-x-3" aria-hidden="true">
              {SERVICE_DOTS.map((d) => (
                <span
                  key={d}
                  className="w-11 h-11 rounded-full border bg-black flex items-center justify-center"
                  style={{ borderColor: withAlpha(d, 0.5), boxShadow: `0 0 16px ${withAlpha(d, 0.25)}` }}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke={d} strokeWidth="1.5">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 20c1.2-3.6 4-5.5 7-5.5s5.8 1.9 7 5.5" strokeLinecap="round" />
                  </svg>
                </span>
              ))}
            </div>
            <div className="relative">
              <h3 className="font-sans font-normal text-[19px] text-white tracking-tight">More faces coming soon</h3>
              <p className="mt-2 font-poppins text-[13px] text-white/55 leading-relaxed">
                The rest of our engineers are joining this wall shortly.
              </p>
            </div>
          </div>
        </Reveal>
      </li>
    </ul>
  </AboutSection>
);

export default TeamSection;
