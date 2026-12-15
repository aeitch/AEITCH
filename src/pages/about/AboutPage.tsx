import React, { useEffect } from 'react';
import { Link } from '../../router/Router';
import { SEOHead } from '../../components/seo/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { StorySection } from '../../components/about/StorySection';
import { ValuesSection } from '../../components/about/ValuesSection';
import { TeamSection } from '../../components/about/TeamSection';
import { LifeSection } from '../../components/about/LifeSection';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-clip select-none">
      <SEOHead
        title="About AEITCH — Engineering Collective Behind Intelligent Systems"
        description="AEITCH SMC PVT LTD is an engineering collective uniting senior software architects with cutting-edge autonomous AI systems to build production-grade architectures."
        canonicalPath="/about"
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
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16 desktop:gap-20">
          {/* Header */}
          <div className="flex flex-col items-center text-center gap-4 sm:gap-6 max-w-[760px] mx-auto">
            <Breadcrumbs align="center" items={[{ label: 'About AEITCH', path: '/about' }]} />

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#F7C059]" />
              <span className="font-poppins font-medium text-[12px] sm:text-[13px] text-white/80">
                AEITCH SMC PVT LTD
              </span>
            </div>

            <h1 className="font-sans font-normal text-[30px] sm:text-[44px] tablet:text-[54px] leading-[1.08] tracking-[-0.03em] text-white">
              The Engineering Collective <br />
              <span className="text-white/80">Behind Intelligent Systems</span>
            </h1>

            <p className="font-poppins text-white/70 text-[14.5px] sm:text-[17px] leading-relaxed">
              AEITCH (legally registered as <strong>AEITCH SMC PVT LTD</strong>) is an enterprise engineering collective architecting autonomous AI agent systems, full-cycle SaaS products, resilient multi-cloud backbones, and bespoke high-throughput software for forward-thinking organizations worldwide.
            </p>

            <nav aria-label="On this page" className="flex flex-wrap justify-center gap-2 pt-1">
              {[
                { href: '#story', label: 'Our Story', color: 'rgb(255, 156, 170)' },
                { href: '#values', label: 'Values', color: 'rgb(247, 192, 89)' },
                { href: '#team', label: 'Team', color: 'rgb(118, 227, 220)' },
                { href: '#life', label: 'Life at AEITCH', color: 'rgb(116, 200, 252)' },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 font-poppins text-[13px] text-white/80 no-underline transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: l.color }} />
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Entity Profile & Corporate Overview Card */}
          <div className="p-5 sm:p-8 desktop:p-10 rounded-2xl border border-white/10 bg-white/[0.02] max-w-[1000px] mx-auto w-full flex flex-col md:flex-row gap-6 sm:gap-8 items-start justify-between">
            <div className="flex flex-col gap-3 max-w-[580px]">
              <span className="text-[12px] font-mono tracking-widest text-[#F7C059] uppercase">Company Profile</span>
              <h2 className="font-sans text-[22px] sm:text-[28px] text-white">
                About AEITCH SMC PVT LTD
              </h2>
              <p className="font-poppins text-white/65 text-[14px] sm:text-[14.5px] leading-relaxed">
                Operating at the intersection of applied machine intelligence and systems engineering, AEITCH unites senior software architects to build production-ready digital architectures. We partner with CTOs, product leaders, and tech founders across the United States to deliver secure, resilient software without bloated retainers or vendor lock-in.
              </p>
            </div>
            <div className="flex flex-col gap-3.5 sm:gap-4 text-[13.5px] sm:text-[14px] font-poppins text-white/70 border-t md:border-t-0 md:border-l border-white/10 pt-5 md:pt-0 md:pl-8 min-w-[240px] w-full md:w-auto">
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Legal Name</span>
                <span className="text-white font-medium">AEITCH SMC PVT LTD</span>
              </div>
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Corporate Contact</span>
                <a href="mailto:hello@aeitch.com" className="text-[#F7C059] hover:underline">hello@aeitch.com</a>
              </div>
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Direct Phone & WhatsApp</span>
                <a href="https://wa.me/923184055723" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">+92 318 4055723</a>
              </div>
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Founded</span>
                <span className="text-white">2022 · Team based in Pakistan</span>
              </div>
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Key Markets Served</span>
                <span className="text-white">United States & Global B2B</span>
              </div>
              <div>
                <span className="block text-white/40 text-[11.5px] sm:text-[12px]">Sister Company</span>
                <span className="text-white">Parkkaro · peer-to-peer parking</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <StorySection />
      <ValuesSection />
      <TeamSection />
      <LifeSection />

      <section className="relative z-10 w-full pt-8 pb-20 sm:pb-24 desktop:pb-28 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto">
          {/* CTA Box */}
          <div className="relative rounded-[24px] sm:rounded-[28px] p-6 sm:p-10 desktop:p-14 border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent text-center flex flex-col items-center gap-5 sm:gap-6 max-w-[900px] mx-auto w-full">
            <h2 className="font-sans font-normal text-[24px] sm:text-[34px] desktop:text-[38px] text-white tracking-tight">
              Ready to Accelerate Your Technical Journey?
            </h2>
            <p className="font-poppins text-white/70 text-[14px] sm:text-[16px] max-w-[560px] leading-relaxed">
              Whether you need an autonomous agent workflow, full-lifecycle product development, multi-cloud Kubernetes, or bespoke backend engineering, our pods are ready.
            </p>
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black font-poppins font-semibold text-[14px] px-7 py-3.5 rounded-full hover:bg-neutral-200 transition-all no-underline shadow-lg"
            >
              <span>Explore Engagement Models</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
