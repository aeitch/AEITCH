import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from '../../router/Router';
import { SEOHead } from '../../components/seo/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { withAlpha } from '../../utils/color';

interface EngagementTier {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  color: string;
  duration: string;
  bestFor: string;
  billing: string;
  flexibility: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  highlight?: boolean;
}

const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'audit',
    name: 'Architecture & AI Audit',
    tagline: 'Fixed-Scope Technical Discovery',
    badge: 'Rapid Feasibility',
    color: '#F7C059',
    duration: '1 – 2 Weeks',
    bestFor: 'Pre-build discovery & ROI clarity',
    billing: 'Fixed Fee',
    flexibility: 'Standalone deliverable',
    deliverables: [
      'Complete workflow & infrastructure audit',
      'Agentic AI feasibility & ROI analysis',
      'Zero-trust security & data leakage review',
      'Formal architecture specification document',
      'Implementation roadmap & cost breakdown',
    ],
    ctaLabel: 'Book Strategy Audit',
    ctaHref: '/contact?service=ai-automation#contact-form',
  },
  {
    id: 'pov-pilot',
    name: 'Agentic AI Proof-of-Value (PoV)',
    tagline: 'Working Prototype & Eval Harness',
    badge: 'De-Risk AI',
    color: '#F7C059',
    duration: '2 – 4 Weeks',
    bestFor: 'Validating AI accuracy & unit economics',
    billing: 'Fixed-Scope Sprint',
    flexibility: 'Converts cleanly to Phase 2',
    deliverables: [
      'Working multi-agent or private RAG pilot on sample data',
      'Automated eval suite for accuracy, latency & hallucinations',
      'Token & compute cost projection at production scale',
      'VPC & Row-Level Security (RLS) compliance validation',
      'Production readiness blueprint with build estimate',
    ],
    ctaLabel: 'Scope AI Pilot',
    ctaHref: '/contact?service=ai-automation#contact-form',
  },
  {
    id: 'mvp-sprint',
    name: '4–8 Week MVP Launch Sprint',
    tagline: 'Fixed-Outcome Product Build',
    badge: 'Zero-to-One',
    color: '#76E3DC',
    duration: '4 – 8 Weeks',
    bestFor: 'Shipping market-ready v1 fast',
    billing: 'Milestone Fixed Price',
    flexibility: 'Bi-weekly demo checkpoints',
    deliverables: [
      'Scoped product architecture, DB schema & type-safe APIs',
      'Production Next.js / React UI with responsive design system',
      'Core AI, auth, billing & third-party integrations',
      'Automated CI/CD pipeline & cloud deployment',
      'Clean Git repo handoff with 100% IP ownership',
    ],
    ctaLabel: 'Launch Your MVP',
    ctaHref: '/contact?service=product-development#contact-form',
  },
  {
    id: 'dedicated-pod',
    name: 'Dedicated Engineering Pod',
    tagline: 'Full-Cycle Sprint Velocity',
    badge: 'Most Popular',
    color: '#76E3DC',
    duration: 'Monthly Retainer',
    bestFor: 'Continuous AI, SaaS & cloud roadmaps',
    billing: 'Monthly Subscription',
    flexibility: 'Scale up or pause monthly',
    deliverables: [
      'Dedicated senior pod (Architect + Full-Stack + SRE)',
      'Autonomous AI, Product, Cloud, or Bespoke Software',
      'Two-week agile release cycles with bi-weekly demos',
      'Slack/Discord live collaboration & async daily updates',
      'Full IP transfer & type-safe engineering docs',
    ],
    ctaLabel: 'Hire Engineering Pod',
    ctaHref: '/contact?service=product-development#contact-form',
    highlight: true,
  },
  {
    id: 'managed-ops',
    name: 'Managed LLMOps & SRE Ops',
    tagline: 'Continuous Reliability & FinOps',
    badge: 'Always-On Ops',
    color: '#FF9CAA',
    duration: 'Monthly Retainer',
    bestFor: 'Post-launch reliability, evals & cost control',
    billing: 'Predictable Monthly Base',
    flexibility: 'Cancel with 30-day notice',
    deliverables: [
      'Continuous LLM evals, prompt tuning & drift monitoring',
      'Multi-region Kubernetes upkeep & zero-downtime upgrades',
      'Monthly Cloud & Token FinOps audits to cut compute waste',
      'Prometheus, Grafana & OpenTelemetry SLO alerting',
      'Security patching, CVE audits & priority incident response',
    ],
    ctaLabel: 'Protect Production Ops',
    ctaHref: '/contact?service=devops-cloud#contact-form',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Transformation',
    tagline: 'Mission-Critical Modernization',
    badge: 'Scale & Reliability',
    color: '#74C8FC',
    duration: 'Custom Scope',
    bestFor: 'Legacy modernization & strict SLAs',
    billing: 'Phased Milestones / T&M Cap',
    flexibility: 'Dedicated executive governance',
    deliverables: [
      'Multi-region Kubernetes & zero-downtime migration',
      'High-concurrency distributed transaction engines',
      'Custom domain model fine-tuning & private vector DBs',
      '24/7 SRE telemetry, automated failover & strict SLAs',
      'Executive engineering governance & compliance support',
    ],
    ctaLabel: 'Discuss Enterprise Scope',
    ctaHref: '/contact?service=custom-software#contact-form',
  },
];

const GUARANTEES = [
  {
    title: '100% IP & Repo Ownership',
    desc: 'Every commit, prompt library, model adapter, and Terraform module belongs to your organization from day one.',
    color: '#76E3DC',
  },
  {
    title: 'Eval-Gated AI Delivery',
    desc: 'AI workflows ship with automated accuracy, latency, and hallucination test suites—never anecdotal guesswork.',
    color: '#F7C059',
  },
  {
    title: 'Senior-Only Engineering',
    desc: 'Direct collaboration with principal architects and staff engineers. Zero junior bench or account-manager bloat.',
    color: '#FF9CAA',
  },
  {
    title: 'Zero Vendor Lock-In',
    desc: 'Built on open standards (Kubernetes, Postgres, TypeScript, Go, Python) with full documentation for clean handoff.',
    color: '#74C8FC',
  },
];

export const PricingPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-hidden select-none">
      <SEOHead
        title="Engagement Models & Engineering Delivery | AEITCH"
        description="Explore AEITCH engagement models: technical audits, AI proof-of-value pilots, 4-8 week MVP sprints, dedicated engineering pods, and managed LLMOps & SRE."
        canonicalPath="/pricing"
      />

      {/* Top Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none blur-[140px] -z-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #76E3DC 0%, rgba(0,0,0,0) 70%)',
        }}
        aria-hidden="true"
      />

      <section className="relative z-10 w-full pt-28 sm:pt-32 desktop:pt-36 pb-16 sm:pb-20 desktop:pb-24 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16 desktop:gap-20">
          {/* 1. Header */}
          <div className="flex flex-col items-center text-center gap-4 sm:gap-5 max-w-[780px] mx-auto">
            <Breadcrumbs align="center" items={[{ label: 'Engagement Models', path: '/pricing' }]} />

            <span className="font-poppins text-[12px] font-semibold tracking-widest text-[#76E3DC] uppercase">
              Engagement Models
            </span>
            <h1 className="font-sans font-normal text-[30px] sm:text-[44px] tablet:text-[52px] leading-[1.08] tracking-[-0.03em] text-white">
              Predictable Engagement Models <br />
              <span className="text-white/80">Engineered for Every Stage</span>
            </h1>
            <p className="font-poppins text-white/70 text-[14.5px] sm:text-[17px] leading-relaxed">
              From rapid architecture audits and AI pilots to 4–8 week MVP sprints, dedicated engineering pods, and 24/7 SRE operations—zero bloated overhead or vendor lock-in.
            </p>
          </div>

          {/* 2. 6-Card Engagement Models Grid (3x2 on desktop, 2x3 on tablet, 1x6 on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-5 sm:gap-6 desktop:gap-7">
            {ENGAGEMENT_TIERS.map((tier) => (
              <motion.div
                key={tier.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative rounded-3xl p-5 sm:p-7 desktop:p-8 bg-white/[0.02] border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl h-full ${
                  tier.highlight ? 'bg-white/[0.035] ring-1 ring-[#76E3DC]/30' : ''
                }`}
                style={{ borderColor: withAlpha(tier.color, tier.highlight ? 0.42 : 0.28) }}
              >
                <div
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(500px circle at top left, ${withAlpha(tier.color, 0.08)}, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full border"
                      style={{
                        color: tier.color,
                        borderColor: withAlpha(tier.color, 0.35),
                        backgroundColor: withAlpha(tier.color, 0.08),
                      }}
                    >
                      {tier.badge}
                    </span>
                    <span className="font-poppins text-[12.5px] text-white/55 shrink-0">{tier.duration}</span>
                  </div>

                  <div>
                    <h2 className="font-sans font-normal text-[21px] sm:text-[24px] text-white leading-snug">
                      {tier.name}
                    </h2>
                    <p className="font-poppins text-[13.5px] text-white/60 pt-1">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/40">Best for</span>
                    <span className="font-poppins text-[12px] sm:text-[12.5px] text-white/80 text-right">
                      {tier.bestFor}
                    </span>
                  </div>

                  <div className="h-[1px] bg-white/10 w-full" />

                  <div className="flex flex-col gap-2.5">
                    <span className="font-poppins text-[11.5px] font-semibold uppercase tracking-wider text-white/40">
                      What is included:
                    </span>
                    <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                      {tier.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <svg
                            className="w-4 h-4 shrink-0 mt-0.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke={tier.color}
                            strokeWidth="2.5"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span className="font-poppins text-[13px] sm:text-[13.5px] text-white/75 leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 pt-7 sm:pt-8">
                  <Link
                    href={tier.ctaHref}
                    className="w-full inline-flex items-center justify-center gap-2 font-poppins font-semibold text-[13.5px] sm:text-[14px] px-6 py-3 rounded-full transition-all hover:opacity-90 no-underline shadow-md"
                    style={{
                      backgroundColor: tier.highlight ? tier.color : 'white',
                      color: 'black',
                    }}
                  >
                    <span>{tier.ctaLabel}</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3. Procurement Guarantees Strip */}
          <div className="flex flex-col gap-6 sm:gap-8 pt-2">
            <div className="flex flex-col items-center text-center gap-2.5 max-w-[640px] mx-auto">
              <span className="font-mono text-[11.5px] uppercase tracking-widest text-[#F7C059]">
                Procurement Safeguards
              </span>
              <h2 className="font-sans font-normal text-[24px] sm:text-[32px] text-white tracking-tight">
                Built for High-Trust Delivery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-4 gap-4 sm:gap-5">
              {GUARANTEES.map((g) => (
                <div
                  key={g.title}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col gap-2.5"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: g.color }}
                    aria-hidden="true"
                  />
                  <h3 className="font-sans font-normal text-[17px] sm:text-[18px] text-white">
                    {g.title}
                  </h3>
                  <p className="font-poppins text-[13px] text-white/65 leading-relaxed">
                    {g.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Responsive Engagement Comparison Matrix */}
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col items-center text-center gap-2.5 max-w-[680px] mx-auto">
              <span className="font-mono text-[11.5px] uppercase tracking-widest text-[#76E3DC]">
                Model Comparison
              </span>
              <h2 className="font-sans font-normal text-[24px] sm:text-[32px] text-white tracking-tight">
                Which Engagement Model Fits Your Stage?
              </h2>
            </div>

            {/* Desktop & Tablet Table */}
            <div className="hidden md:block rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02]">
                      <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-white/50">
                        Engagement Model
                      </th>
                      <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-white/50">
                        Best For
                      </th>
                      <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-white/50">
                        Timeline
                      </th>
                      <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-white/50">
                        Billing Structure
                      </th>
                      <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-wider text-white/50">
                        Flexibility
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ENGAGEMENT_TIERS.map((tier) => (
                      <tr
                        key={tier.id}
                        className="border-b border-white/[0.06] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: tier.color }}
                              aria-hidden="true"
                            />
                            <span className="font-sans text-[15px] text-white font-medium">
                              {tier.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 font-poppins text-[13px] text-white/70">
                          {tier.bestFor}
                        </td>
                        <td className="py-4 px-6 font-mono text-[12.5px] text-white/80 whitespace-nowrap">
                          {tier.duration}
                        </td>
                        <td className="py-4 px-6 font-poppins text-[13px] text-white/75">
                          {tier.billing}
                        </td>
                        <td className="py-4 px-6 font-poppins text-[13px] text-white/65">
                          {tier.flexibility}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Comparison Cards (< 768px) */}
            <div className="grid grid-cols-1 gap-3.5 md:hidden">
              {ENGAGEMENT_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: tier.color }}
                        aria-hidden="true"
                      />
                      <span className="font-sans text-[16px] text-white font-medium">
                        {tier.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-white/60 shrink-0">
                      {tier.duration}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[12px] pt-1 border-t border-white/[0.06]">
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-white/40">Billing</span>
                      <span className="font-poppins text-white/80">{tier.billing}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-white/40">Flexibility</span>
                      <span className="font-poppins text-white/80">{tier.flexibility}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Bottom Consultation CTA */}
          <div className="relative rounded-3xl p-6 sm:p-10 desktop:p-14 border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent text-center flex flex-col items-center gap-5 max-w-[920px] mx-auto w-full">
            <span className="font-mono text-[11.5px] uppercase tracking-widest text-[#76E3DC]">
              Custom Scoping
            </span>
            <h2 className="font-sans font-normal text-[24px] sm:text-[34px] desktop:text-[38px] text-white tracking-tight">
              Not Sure Which Model Fits Your Roadmap?
            </h2>
            <p className="font-poppins text-white/70 text-[14px] sm:text-[16px] max-w-[560px] leading-relaxed">
              Speak directly with an AEITCH principal architect. We’ll evaluate your technical constraints and recommend the lowest-risk path to production.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto pt-1">
              <Link
                href="/contact#contact-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black font-poppins font-semibold text-[14px] px-7 py-3.5 rounded-full hover:bg-neutral-200 transition-all no-underline shadow-lg"
              >
                <span>Book Architecture Call</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/insights"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] border border-white/15 text-white font-poppins font-medium text-[14px] px-7 py-3.5 rounded-full hover:bg-white/[0.08] transition-all no-underline"
              >
                <span>Explore Technical Insights</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
