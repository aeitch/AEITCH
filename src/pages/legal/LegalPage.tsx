import React, { useEffect } from 'react';
import { SEOHead } from '../../components/seo/SEOHead';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalPageProps {
  title: string;
  seoTitle: string;
  description: string;
  canonicalPath: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export const LegalPage: React.FC<LegalPageProps> = ({
  title,
  seoTitle,
  description,
  canonicalPath,
  lastUpdated,
  intro,
  sections,
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-hidden">
      <SEOHead title={seoTitle} description={description} canonicalPath={canonicalPath} />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none blur-[140px] -z-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #F7C059 0%, rgba(0,0,0,0) 70%)',
        }}
        aria-hidden="true"
      />

      <section className="relative z-10 w-full pt-28 sm:pt-32 desktop:pt-36 pb-16 sm:pb-20 desktop:pb-24 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <article className="w-full max-w-[820px] mx-auto flex flex-col gap-8 sm:gap-10">
          <header className="flex flex-col gap-4">
            <span className="font-poppins text-[12px] font-semibold tracking-widest text-[#F7C059] uppercase">
              Legal
            </span>
            <h1 className="font-sans font-normal text-[30px] sm:text-[44px] leading-[1.08] tracking-[-0.03em] text-white">
              {title}
            </h1>
            <p className="font-poppins text-white/50 text-[13px]">Last updated: {lastUpdated}</p>
            <p className="font-poppins text-white/70 text-[14.5px] sm:text-[16px] leading-relaxed">{intro}</p>
          </header>

          {sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="font-sans font-normal text-[20px] sm:text-[24px] text-white">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="font-poppins text-white/70 text-[14px] sm:text-[15px] leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 flex flex-col gap-1.5">
                  {section.bullets.map((b) => (
                    <li key={b} className="font-poppins text-white/70 text-[14px] sm:text-[15px] leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </section>
    </div>
  );
};
