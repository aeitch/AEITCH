import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SERVICES_CONFIG, ServiceDetail } from '../../config/servicesData';
import { Link } from '../../router/Router';
import { SEOHead } from '../../components/seo/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FAQSection } from '../../components/common/FAQSection';
import { SERVICE_FAQS } from '../../data/serviceFaqs';

interface ServicePageProps {
  serviceId: string;
}

const SERVICE_SEO: Record<string, { title: string; description: string; serviceName?: string }> = {
  'product-development': {
    title: 'SaaS Product Development Company & MVP Engineering | AEITCH',
    description: 'Accelerate SaaS product development in 4–8 week sprints. We engineer scalable cloud-native architectures, type-safe full-stack platforms, and intuitive UX.',
  },
  'devops-cloud': {
    title: 'DevOps & Kubernetes Consulting Services | AEITCH',
    description: 'DevOps and Kubernetes consulting for AWS, Google Cloud and Azure: Terraform, CI/CD, GitOps delivery and cloud cost audits. Talk to an AEITCH engineer.',
    serviceName: 'DevOps & Kubernetes Consulting Services',
  },
  'custom-software': {
    title: 'Custom Software Development Company USA | AEITCH',
    description: 'Bespoke enterprise backend engineering in Go and Rust. Event-driven architectures, distributed data pipelines, and microservices built for long-term scale.',
  },
};

export const ServicePage: React.FC<ServicePageProps> = ({ serviceId }) => {
  const service: ServiceDetail = SERVICES_CONFIG[serviceId] ?? SERVICES_CONFIG['ai-automation'];
  const videoRef = useRef<HTMLVideoElement>(null);
  const seo: { title: string; description: string; serviceName?: string } = SERVICE_SEO[serviceId] ?? {
    title: `${service.title} | AEITCH`,
    description: service.shortDescription,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [serviceId]);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden select-none">
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={service.path}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `https://www.aeitch.com${service.path}#service`,
          "name": seo.serviceName ?? service.title,
          "serviceType": service.title,
          "url": `https://www.aeitch.com${service.path}`,
          "provider": {
            "@type": "Organization",
            "@id": "https://www.aeitch.com/#organization",
            "name": "AEITCH",
            "url": "https://www.aeitch.com/"
          },
          "areaServed": "US",
          "description": service.shortDescription
        }}
      />
      {/* Dynamic Background Flare with the exact Service Color */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] opacity-25 pointer-events-none blur-[140px] -z-0"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${service.accentColor} 0%, rgba(0,0,0,0) 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-0"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full pt-24 sm:pt-32 desktop:pt-36 pb-14 sm:pb-18 desktop:pb-24 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-6 sm:gap-8 desktop:gap-10">
          {/* Top Breadcrumb Navigation */}
          <Breadcrumbs
            items={[
              { label: 'Services', path: '/solutions' },
              { label: service.title, path: service.path },
            ]}
          />

          <div className="w-full flex flex-col desktop:flex-row items-center justify-between gap-10 sm:gap-12 desktop:gap-16">
            {/* Left Column: Heading, Badges, Value Prop & CTAs */}
            <motion.div
              key={`hero-${service.id}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center desktop:items-start text-center desktop:text-left gap-5 sm:gap-6 max-w-[680px]"
            >

            {/* Tag Badge */}
            <div
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border backdrop-blur-md"
              style={{
                borderColor: service.tagBorderColor,
                backgroundColor: `${service.accentColor}12`,
              }}
            >
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: service.accentColor }} />
              <span className="font-poppins font-medium text-[12px] sm:text-[13px] tracking-wide" style={{ color: service.accentColor }}>
                {service.tag}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans font-normal text-[32px] sm:text-[46px] tablet:text-[54px] desktop:text-[62px] leading-[1.08] tracking-[-0.03em] text-white">
              {service.heroHeadline}
            </h1>

            {/* Subhead */}
            <p className="font-poppins text-white/75 text-[14.5px] sm:text-[16.5px] leading-relaxed max-w-[580px]">
              {service.heroSubhead}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center desktop:justify-start gap-3.5 sm:gap-4 pt-2 w-full sm:w-auto">
              <Link
                href={`/contact?service=${service.id}#contact-form`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-black font-poppins font-semibold text-[14px] px-6 py-3 rounded-full hover:scale-[1.03] active:scale-[0.98] transition-all no-underline shadow-lg"
                style={{
                  backgroundColor: service.accentColor,
                  boxShadow: `0 0 25px ${service.accentColor}40`,
                }}
              >
                <span>{service.primaryCTA.label}</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              <a
                href="#capabilities"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] text-white/90 border border-white/10 hover:border-white/30 font-poppins font-medium text-[14px] px-6 py-3 rounded-full hover:bg-white/[0.08] transition-all no-underline backdrop-blur-sm"
              >
                <span>View Capabilities</span>
                <svg className="w-4 h-4 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Video Asset & Flare */}
          <motion.div
            key={`visual-${service.id}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center w-full max-w-[420px] sm:max-w-[480px] desktop:max-w-[540px] aspect-square"
          >
            {/* Ambient Backlight Flare */}
            <div
              className="absolute inset-0 w-full h-full rounded-full opacity-60 blur-[60px] pointer-events-none -z-10"
              style={{ background: service.backlightGradient }}
              aria-hidden="true"
            />

            {/* Video Container Card */}
            <div
              className="relative w-full max-w-[320px] sm:max-w-[380px] desktop:max-w-[440px] aspect-square rounded-[24px] sm:rounded-[32px] overflow-hidden bg-black/60 shadow-[0_16px_50px_rgba(0,0,0,0.8)] backdrop-blur-md flex items-center justify-center border"
              style={{ borderColor: service.cardActiveBorder }}
            >
              <video
                ref={videoRef}
                src={service.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transform scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

              {/* Live Badge Overlay */}
              <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-black/70 border border-white/10 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: service.accentColor }} />
                  <span className="font-poppins text-[11px] sm:text-[12px] text-white/90 font-medium">AEITCH {service.title}</span>
                </div>
                <span
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider"
                  style={{ color: service.accentColor }}
                >
                  Active
                </span>
              </div>
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. LIVE METRICS BAR */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full border-y border-white/[0.08] bg-white/[0.015] backdrop-blur-md py-8 sm:py-10 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {service.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-1 sm:gap-1.5 p-2">
              <span
                className="font-sans font-normal text-[28px] sm:text-[38px] desktop:text-[44px] tracking-tight"
                style={{ color: service.accentColor }}
              >
                {metric.value}
              </span>
              <span className="font-poppins text-[12px] sm:text-[14px] text-white/60">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CAPABILITIES MATRIX */}
      {/* ========================================================================= */}
      <section id="capabilities" className="relative z-10 w-full py-16 sm:py-20 desktop:py-28 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10 sm:gap-16">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-3 sm:gap-4 max-w-[720px] mx-auto">
            <span
              className="font-poppins text-[12px] font-semibold tracking-widest uppercase"
              style={{ color: service.accentColor }}
            >
              Core Capabilities
            </span>
            <h2 className="font-sans font-normal text-[28px] sm:text-[38px] desktop:text-[44px] tracking-tight text-white leading-tight">
              Engineered for Production Resilience
            </h2>
            <p className="font-poppins text-white/60 text-[14px] sm:text-[16px] leading-relaxed">
              Every system is purpose-built to eliminate technical debt, maximize uptime, and accelerate time-to-market.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {service.capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl p-5 sm:p-7 desktop:p-8 bg-white/[0.02] border border-white/10 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg"
                style={{
                  borderColor: 'rgba(255, 255, 255, 0.08)',
                }}
              >
                {/* Subtle Themed Hover Background Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(600px circle at top left, ${service.accentColor}15, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col gap-3.5 sm:gap-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${service.accentColor}15`,
                        borderColor: `${service.accentColor}30`,
                        color: service.accentColor,
                      }}
                    >
                      <span className="font-mono font-bold text-[13px] sm:text-[14px]">0{idx + 1}</span>
                    </div>
                    {cap.badge && (
                      <span className="font-poppins text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/70">
                        {cap.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-poppins font-semibold text-[18px] sm:text-[20px] text-white transition-colors"
                  >
                    {cap.title}
                  </h3>

                  <p className="font-poppins text-[13.5px] sm:text-[14.5px] text-white/65 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FOUR-STAGE DELIVERY PROCESS */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full py-16 sm:py-20 desktop:py-28 bg-white/[0.01] border-t border-white/[0.08] px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-10 sm:gap-16">
          <div className="flex flex-col items-center text-center gap-3 sm:gap-4 max-w-[700px] mx-auto">
            <span
              className="font-poppins text-[12px] font-semibold tracking-widest uppercase"
              style={{ color: service.accentColor }}
            >
              Delivery Roadmap
            </span>
            <h2 className="font-sans font-normal text-[28px] sm:text-[38px] desktop:text-[44px] tracking-tight text-white leading-tight">
              How AEITCH Engineers {service.title}
            </h2>
            <p className="font-poppins text-white/60 text-[14px] sm:text-[16px]">
              A disciplined, sprint-based delivery cycle designed for rapid iteration and rock-solid production deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-4 gap-4 sm:gap-6">
            {service.processSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl p-5 sm:p-6 desktop:p-7 bg-white/[0.02] border border-white/10 flex flex-col gap-3.5 sm:gap-4 hover:border-white/20 transition-all"
              >
                <span
                  className="font-mono text-[24px] sm:text-[28px] font-bold tracking-tight"
                  style={{ color: service.accentColor }}
                >
                  {step.number}
                </span>
                <h4 className="font-poppins font-semibold text-[16px] sm:text-[17px] text-white">
                  {step.title}
                </h4>
                <p className="font-poppins text-[13px] sm:text-[13.5px] text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. TECH STACK & INTEGRATION ECOSYSTEM */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full py-14 sm:py-16 desktop:py-20 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col items-center text-center gap-8 sm:gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-poppins text-[12px] font-semibold tracking-widest text-white/40 uppercase">
              Technology Ecosystem
            </span>
            <h3 className="font-poppins font-semibold text-[20px] sm:text-[26px] text-white">
              Hardened Tools & Battle-Tested Frameworks
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-[900px]">
            {service.techStack.map((tech, idx) => (
              <div
                key={idx}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-white/30 transition-all text-white/80 font-poppins text-[12.5px] sm:text-[13.5px]"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FEATURED CASE STUDY BANNER */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full py-12 sm:py-16 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div
            className="relative rounded-[24px] sm:rounded-[28px] p-6 sm:p-10 desktop:p-12 border bg-gradient-to-r from-black via-white/[0.02] to-black overflow-hidden shadow-2xl flex flex-col desktop:flex-row items-center justify-between gap-6 sm:gap-8"
            style={{ borderColor: service.cardActiveBorder }}
          >
            <div
              className="absolute -right-20 -bottom-20 w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none blur-[90px]"
              style={{ backgroundColor: service.accentColor }}
              aria-hidden="true"
            />

            <div className="flex flex-col gap-2.5 sm:gap-3 max-w-[700px] text-center desktop:text-left">
              <span
                className="font-poppins text-[12px] font-semibold uppercase tracking-wider"
                style={{ color: service.accentColor }}
              >
                {service.caseStudyPreview.badge}
              </span>
              <h3 className="font-sans font-normal text-[22px] sm:text-[30px] desktop:text-[34px] text-white tracking-tight">
                {service.caseStudyPreview.title}
              </h3>
              <p className="font-poppins text-white/70 text-[14px] sm:text-[15px] leading-relaxed">
                {service.caseStudyPreview.impact}
              </p>
            </div>

            <Link
              href={service.caseStudyPreview.href}
              className="inline-flex items-center justify-center gap-2 bg-white text-black font-poppins font-semibold text-[13.5px] px-6 py-3 rounded-full hover:bg-neutral-200 transition-all shrink-0 no-underline shadow-md w-full sm:w-auto"
            >
              <span>View Architecture Blueprint</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FAQ SECTION (Visible Copy matches FAQPage Schema exactly) */}
      {/* ========================================================================= */}
      {SERVICE_FAQS[service.id] && SERVICE_FAQS[service.id].length > 0 && (
        <FAQSection
          title={`${service.title} FAQs`}
          subtitle={`Transparent answers regarding engineering methodology, architectural standards, and project deliverables.`}
          items={SERVICE_FAQS[service.id]}
          accentColor={service.accentColor}
        />
      )}

      {/* ========================================================================= */}
      {/* RELATED CAPABILITIES & INTERNAL LINK MESH */}
      {/* ========================================================================= */}
      <section className="relative z-10 w-full py-12 sm:py-16 px-4 sm:px-6 tablet:px-12 desktop:px-[80px] border-t border-white/10">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-2">
            <span
              className="font-poppins text-[12px] font-semibold tracking-widest uppercase"
              style={{ color: service.accentColor }}
            >
              Interconnected Engineering Disciplines
            </span>
            <h3 className="font-sans font-normal text-[22px] sm:text-[28px] desktop:text-[30px] text-white">
              Explore Complementary Engineering Capabilities
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <Link
              href="/services/ai-automation"
              className="p-5 sm:p-6 rounded-xl border border-white/10 hover:border-[#F7C059]/40 bg-white/[0.02] hover:bg-white/[0.04] transition-all no-underline group flex flex-col gap-2.5 sm:gap-3"
            >
              <span className="text-[#F7C059] font-poppins text-[13px] font-medium">Autonomous Intelligence</span>
              <h4 className="font-sans text-[17px] sm:text-[18px] text-white group-hover:text-[#F7C059] transition-colors">
                AI Automation & Autonomous Agents
              </h4>
              <p className="font-poppins text-white/60 text-[13.5px] sm:text-[14px] leading-relaxed">
                Deploy stateful multi-agent swarms with private vector search and automated human-in-the-loop escalations.
              </p>
            </Link>

            <Link
              href="/solutions"
              className="p-5 sm:p-6 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all no-underline group flex flex-col gap-2.5 sm:gap-3"
            >
              <span className="text-white/60 font-poppins text-[13px] font-medium">Enterprise Solutions</span>
              <h4 className="font-sans text-[17px] sm:text-[18px] text-white group-hover:text-white transition-colors">
                Full-Lifecycle Software Solutions
              </h4>
              <p className="font-poppins text-white/60 text-[13.5px] sm:text-[14px] leading-relaxed">
                Discover unified architectures that bridge rapid product velocity with resilient multi-cloud backbones.
              </p>
            </Link>

            <Link
              href="/pricing"
              className="p-5 sm:p-6 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all no-underline group flex flex-col gap-2.5 sm:gap-3"
            >
              <span className="text-white/60 font-poppins text-[13px] font-medium">Engagement Models</span>
              <h4 className="font-sans text-[17px] sm:text-[18px] text-white group-hover:text-white transition-colors">
                Flexible Pods, Sprints & Audits
              </h4>
              <p className="font-poppins text-white/60 text-[13.5px] sm:text-[14px] leading-relaxed">
                Explore fixed-scope MVP sprints, AI PoV pilots, dedicated engineering pods, and managed LLMOps & SRE retainers.
              </p>
            </Link>
          </div>

          {service.relatedReading && (
            <div className="flex flex-col gap-4 pt-4 sm:pt-6">
              <h3 className="font-sans font-normal text-[22px] sm:text-[28px] desktop:text-[30px] text-white">
                {service.title} Guides & Blueprints
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 list-none p-0 m-0">
                {service.relatedReading.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className="h-full p-4 sm:p-5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.04] transition-all no-underline flex items-baseline gap-3"
                    >
                      <span
                        className="shrink-0 w-[68px] font-poppins text-[12px] font-medium"
                        style={{ color: service.accentColor }}
                      >
                        {item.type}
                      </span>
                      <span className="font-poppins text-[14px] sm:text-[15px] text-white/85 leading-snug">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CONVERSION CALL TO ACTION */}
      {/* ========================================================================= */}
      <section id="contact" className="relative z-10 w-full py-16 sm:py-24 desktop:py-32 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1000px] mx-auto text-center flex flex-col items-center gap-6 sm:gap-8 relative">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] opacity-25 blur-[100px] pointer-events-none -z-10"
            style={{ backgroundColor: service.accentColor }}
            aria-hidden="true"
          />

          <span
            className="font-poppins text-[12px] font-semibold tracking-widest uppercase"
            style={{ color: service.accentColor }}
          >
            Let’s Engineer Together
          </span>

          <h2 className="font-sans font-normal text-[30px] sm:text-[46px] desktop:text-[52px] tracking-tight text-white leading-tight">
            Ready to Build Your {service.title} Solution?
          </h2>

          <p className="font-poppins text-white/70 text-[15px] sm:text-[17px] desktop:text-[18px] max-w-[620px] leading-relaxed">
            Connect directly with AEITCH engineers to evaluate technical feasibility and receive a customized implementation roadmap.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 w-full sm:w-auto">
            <Link
              href={`/contact?service=${service.id}#contact-form`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-black font-poppins font-semibold text-[14.5px] px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all no-underline shadow-xl"
              style={{
                backgroundColor: service.accentColor,
                boxShadow: `0 0 30px ${service.accentColor}50`,
              }}
            >
              <span>Get in Touch with AEITCH</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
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

export default ServicePage;
