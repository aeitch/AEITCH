import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from '../../router/Router';
import { SEOHead } from '../../components/seo/SEOHead';
import { CASE_STUDIES, CaseStudyItem } from '../../data/caseStudies';
import { PROTOTYPES } from '../../data/prototypes';

type FilterKey = 'all' | 'client' | 'inhouse' | 'reference' | 'prototypes';

const categoryOf = (item: CaseStudyItem): FilterKey => {
  if (item.badge.startsWith('Client Project')) return 'client';
  if (item.badge.startsWith('In-House')) return 'inhouse';
  return 'reference';
};

export const CaseStudiesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [filter, setFilter] = useState<FilterKey>('all');

  const counts: Record<FilterKey, number> = {
    all: CASE_STUDIES.length + PROTOTYPES.length,
    client: CASE_STUDIES.filter((c) => categoryOf(c) === 'client').length,
    inhouse: CASE_STUDIES.filter((c) => categoryOf(c) === 'inhouse').length,
    reference: CASE_STUDIES.filter((c) => categoryOf(c) === 'reference').length,
    prototypes: PROTOTYPES.length,
  };

  const tabs: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'client', label: 'Client Projects' },
    { key: 'inhouse', label: 'In-House Product' },
    { key: 'reference', label: 'Reference Architectures' },
    { key: 'prototypes', label: 'Prototypes' },
  ];

  const visibleStudies =
    filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => categoryOf(c) === filter);
  const showPrototypes = filter === 'all' || filter === 'prototypes';

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-hidden select-none">
      <SEOHead
        title="Engineering Reference Architectures & Case Studies | AEITCH"
        description="AEITCH client projects, our in-house product ParkKaro, reference architectures and product prototypes across DevOps, cloud, AI and software."
        canonicalPath="/case-studies"
      />
      {/* Top Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none blur-[140px] -z-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #F7C059 0%, rgba(0,0,0,0) 70%)',
        }}
        aria-hidden="true"
      />

      <section className="relative z-10 w-full pt-28 sm:pt-32 desktop:pt-36 pb-16 sm:pb-20 desktop:pb-24 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10 sm:gap-14 desktop:gap-16">
          <div className="flex flex-col items-center text-center gap-4 sm:gap-5 max-w-[760px] mx-auto">
            <span className="font-poppins text-[12px] font-semibold tracking-widest text-[#F7C059] uppercase">
              Proven Impact
            </span>
            <h1 className="font-sans font-normal text-[30px] sm:text-[44px] tablet:text-[52px] leading-[1.08] tracking-[-0.03em] text-white">
              Engineering Case Studies & <br />
              <span className="text-white/90">Reference Architectures</span>
            </h1>
            <p className="font-poppins text-white/70 text-[14.5px] sm:text-[17px] leading-relaxed">
              Explore how AEITCH deploys mission-critical software across autonomous AI, full-stack product development, cloud backbones, and bespoke systems.
            </p>
          </div>

          <div
            className="flex flex-wrap justify-center gap-2 sm:gap-2.5"
            role="group"
            aria-label="Filter case studies"
          >
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  aria-pressed={active}
                  className={`font-poppins text-[13px] sm:text-[13.5px] px-4 py-2 rounded-full border transition-all ${
                    active
                      ? 'bg-white text-black border-white'
                      : 'bg-white/[0.03] text-white/70 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-1.5 font-mono text-[11.5px] ${active ? 'text-black/55' : 'text-white/40'}`}>
                    {counts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          {visibleStudies.length > 0 && (
          <div className="flex flex-col gap-5 sm:gap-6 desktop:gap-8">
            {visibleStudies.map((item) => (
              <motion.div
                key={item.slug}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl p-5 sm:p-8 desktop:p-10 bg-white/[0.02] border transition-all duration-300 flex flex-col desktop:flex-row items-start desktop:items-center justify-between gap-6 sm:gap-8 overflow-hidden shadow-xl"
                style={{ borderColor: item.borderColor }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(800px circle at top left, ${item.color}12, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col gap-3.5 sm:gap-4 max-w-[800px]">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-poppins font-semibold text-[11.5px] sm:text-[12px] tracking-wide uppercase px-3 py-1 rounded-full border"
                      style={{
                        color: item.color,
                        borderColor: item.borderColor,
                        backgroundColor: `${item.color}10`,
                      }}
                    >
                      {item.service}
                    </span>
                    <span className="font-mono text-white/40 text-[11.5px] sm:text-[12px]">{item.caseNumber}</span>
                  </div>

                  <h3 className="font-sans font-normal text-[20px] sm:text-[26px] desktop:text-[30px] text-white">
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="text-white hover:text-white/85 transition-colors no-underline"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="font-poppins text-[15px] text-white/70 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="flex items-center gap-2 text-white/90 font-mono text-[13px] pt-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-semibold" style={{ color: item.color }}>{item.badge}:</span>
                    <span>{item.impact}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-white/70 font-mono text-[11px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 shrink-0">
                  <Link
                    href={`/case-studies/${item.slug}`}
                    className="inline-flex items-center gap-2 bg-white text-black font-poppins font-semibold text-[13.5px] px-6 py-3 rounded-full hover:bg-neutral-200 transition-all no-underline shadow-md"
                  >
                    <span>Read Study & Architecture</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          )}

          {showPrototypes && (
            <div className="flex flex-col gap-6 sm:gap-8" id="prototypes">
              <div className="flex flex-col gap-2 max-w-[760px]">
                <h2 className="font-sans font-normal text-[24px] sm:text-[30px] text-white tracking-tight">
                  Product Prototypes
                </h2>
                <p className="font-poppins text-[14.5px] sm:text-[15px] text-white/60 leading-relaxed">
                  Frontend demonstrations that show product concepts and user flows, running on sample data. The production
                  systems behind them were delivered under NDA and are not shown.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-3 gap-4 sm:gap-5">
                {PROTOTYPES.map((p) => (
                  <div
                    key={p.repo}
                    className="flex flex-col gap-3 rounded-2xl p-5 sm:p-6 bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-poppins font-semibold text-[11px] tracking-wide uppercase text-white/55">
                        {p.industry}
                      </span>
                      <span className="font-mono text-[10.5px] text-white/45 px-2 py-0.5 rounded-full border border-white/10">
                        Frontend demo · NDA
                      </span>
                    </div>
                    <h3 className="font-sans font-normal text-[17px] sm:text-[18px] text-white leading-snug">{p.name}</h3>
                    <p className="font-poppins text-[13.5px] text-white/65 leading-relaxed flex-1">{p.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/10 text-white/60 font-mono text-[10.5px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-poppins text-[13px] text-white/80 hover:text-white no-underline pt-1"
                    >
                      View demo on GitHub
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M7 17L17 7M17 7H8M17 7v9" />
                      </svg>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
