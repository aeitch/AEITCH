import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from '../../router/Router';
import { SEOHead } from '../../components/seo/SEOHead';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FAQSection } from '../../components/common/FAQSection';

const US_CAPABILITIES = [
  {
    title: 'DevOps Consulting & Cloud Engineering for US Companies',
    badge: 'DevOps & Cloud',
    color: '#76E3DC',
    description:
      'Terraform infrastructure as code, CI/CD pipelines, Kubernetes and multi-cloud platforms on AWS, GCP and Azure, built in your own cloud account and handed over with runbooks.',
    href: '/services/devops-cloud',
    cta: 'Explore DevOps & Cloud',
  },
  {
    title: 'AI Automation & Custom AI Agents',
    badge: 'AI Automation',
    color: '#F7C059',
    description:
      'Multi-agent workflows, private RAG pipelines and LLM integrations into the software your team already uses, designed to keep your data inside your own environment.',
    href: '/services/ai-automation',
    cta: 'Explore AI Automation',
  },
  {
    title: 'Product & SaaS Development for US Startups',
    badge: 'Product Development',
    color: '#FF9CAA',
    description:
      'From MVP to production SaaS: a dedicated engineering team working in your GitHub, with full code and IP ownership from day one.',
    href: '/services/product-development',
    cta: 'Explore Product Development',
  },
  {
    title: 'Custom Software for Regulated Industries',
    badge: 'Custom Software',
    color: '#74C8FC',
    description:
      'Enterprise applications and integrations built to support your SOC 2 and HIPAA programs: encryption, least-privilege access, audit logging and US-region hosting in your cloud.',
    href: '/services/custom-software',
    cta: 'Explore Custom Software',
  },
];

const US_SAFEGUARDS = [
  {
    label: 'Time-Zone Overlap',
    value: 'EST / PST hours',
    detail: 'Daily standups and live reviews scheduled inside US business hours, in your Slack, Linear and GitHub.',
  },
  {
    label: 'Your Cloud, Your Region',
    value: 'US-East / US-West',
    detail: 'Infrastructure and AI workloads run in your own cloud account, in the US region you choose.',
  },
  {
    label: 'Security Practices',
    value: 'Least privilege',
    detail: 'Role-based access, encrypted secrets and audit logging built in, to support your compliance program.',
  },
  {
    label: 'IP Ownership',
    value: '100% yours',
    detail: 'Work-for-hire IP assignment, code in your own repositories, no vendor lock-in.',
  },
];

const US_FAQS = [
  {
    question: 'How does AEITCH work with US companies?',
    answer:
      'Our engineers join your Slack, Linear and GitHub, overlap with US business hours for standups and reviews, and work under contracts that assign all IP to you.',
  },
  {
    question: 'Can you support SOC 2 and HIPAA requirements?',
    answer:
      'We build infrastructure and software designed to support your SOC 2 and HIPAA programs: Terraform-managed US-region environments, encryption with your own keys, CI/CD security checks and audit logging. Your auditor and compliance team still own certification.',
  },
  {
    question: 'How is this different from a staffing agency?',
    answer:
      'Instead of placing individual contractors, AEITCH provides a team that works together on your project, using the delivery practices and reference architectures you can read about in our insights and case studies.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'After a short discovery and scoping call, a team can start sprinting. Typical first deliverables are an AI proof of value or a DevOps assessment, and production SaaS MVPs usually take 4 to 8 weeks.',
  },
];

export const USALandingPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#76E3DC] selection:text-black overflow-hidden">
      <SEOHead
        title="US DevOps, AI Automation & Software Engineering | AEITCH"
        description="DevOps consulting, AI automation and custom software for US startups and enterprises, with US business-hours overlap and full IP ownership."
        canonicalPath="/usa"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'AEITCH',
          url: 'https://www.aeitch.com/usa',
          areaServed: 'US',
          serviceType: [
            'DevOps Consulting',
            'Cloud Engineering',
            'AI Automation',
            'Product Development',
            'Custom Software Development',
          ],
          provider: {
            '@type': 'Organization',
            name: 'AEITCH SMC PVT LTD',
            url: 'https://www.aeitch.com',
          },
        }}
      />

      {/* Ambient Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] opacity-20 pointer-events-none blur-[140px] -z-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #76E3DC 0%, rgba(0,0,0,0) 70%)',
        }}
        aria-hidden="true"
      />

      <section className="relative z-10 w-full pt-28 sm:pt-32 desktop:pt-36 pb-16 sm:pb-20 desktop:pb-24 px-4 sm:px-6 tablet:px-12 desktop:px-[80px]">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-12 sm:gap-16 desktop:gap-20">
          {/* Hero */}
          <div className="flex flex-col items-center text-center gap-4 sm:gap-5 max-w-[860px] mx-auto">
            <Breadcrumbs align="center" items={[{ label: 'US Engineering Practice', path: '/usa' }]} />

            <span className="font-mono text-[11.5px] sm:text-[12px] font-semibold tracking-widest text-[#76E3DC] uppercase">
              US Startups &amp; Enterprise Delivery
            </span>

            <h1 className="font-sans font-normal text-[30px] sm:text-[44px] tablet:text-[52px] desktop:text-[58px] leading-[1.08] tracking-[-0.03em] text-white">
              DevOps, AI Automation &amp; Software Engineering for US Companies
            </h1>

            <p className="font-poppins text-white/75 text-[14.5px] sm:text-[17px] leading-relaxed max-w-[700px]">
              AEITCH works with US startups and enterprises as a dedicated engineering team: DevOps and cloud first, plus AI automation, product development and{' '}
              <Link href="/services/custom-software" className="text-white/90 underline decoration-white/30 underline-offset-4 hover:decoration-white/70">
                custom software
              </Link>
              , with overlap in US business hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
              <Link
                href="/contact?service=devops-cloud#contact-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#76E3DC] text-black font-poppins font-semibold text-[14px] px-7 py-3.5 rounded-full hover:opacity-90 transition-all no-underline shadow-lg"
              >
                <span>Talk to Our Team</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] border border-white/15 text-white font-poppins font-medium text-[14px] px-7 py-3.5 rounded-full hover:bg-white/[0.08] transition-all no-underline"
              >
                <span>View Engagement Models</span>
              </Link>
            </div>
          </div>

          {/* US Operational Safeguards Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 desktop:grid-cols-4 gap-4 sm:gap-5">
            {US_SAFEGUARDS.map((item) => (
              <div
                key={item.label}
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col gap-2"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                  {item.label}
                </span>
                <span className="font-sans text-[20px] sm:text-[22px] text-[#76E3DC] font-medium">
                  {item.value}
                </span>
                <p className="font-poppins text-[13px] text-white/65 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Core US Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 desktop:gap-8">
            {US_CAPABILITIES.map((cap) => (
              <motion.div
                key={cap.title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <span
                    className="w-fit font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border"
                    style={{
                      color: cap.color,
                      borderColor: `${cap.color}40`,
                      backgroundColor: `${cap.color}12`,
                    }}
                  >
                    {cap.badge}
                  </span>
                  <h2 className="font-sans font-normal text-[21px] sm:text-[24px] text-white leading-snug">
                    {cap.title}
                  </h2>
                  <p className="font-poppins text-[14px] text-white/70 leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <Link
                  href={cap.href}
                  className="inline-flex items-center gap-2 font-poppins font-semibold text-[13.5px] no-underline hover:opacity-80 transition-opacity w-fit"
                  style={{ color: cap.color }}
                >
                  <span>{cap.cta}</span>
                  <span>→</span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* FAQs */}
          <FAQSection items={US_FAQS} accentColor="#76E3DC" />
        </div>
      </section>
    </div>
  );
};

export default USALandingPage;
