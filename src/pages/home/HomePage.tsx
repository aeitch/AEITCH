import React from 'react';
import { Hero } from '../../components/hero/Hero';
import { heroContent } from '../../components/hero/heroContent';
import { useActiveIndex } from '../../components/hero/useActiveIndex';
import { MetricsSection } from '../../components/metrics/MetricsSection';
import { ServicesSection } from '../../components/services/ServicesSection';
import { ProcessSection } from '../../components/process/ProcessSection';
import { CTASection } from '../../components/cta/CTASection';
import { SEOHead } from '../../components/seo/SEOHead';

export const HomePage: React.FC = () => {
  const { activeIndex, progress, setActiveIndex } = useActiveIndex({
    totalItems: heroContent.stats.length,
  });

  const currentTheme = heroContent.themes[activeIndex] ?? heroContent.themes[0];
  const activeAccent = currentTheme.accentColor;

  return (
    <div className="w-full bg-black">
      <SEOHead
        title="AEITCH — Enterprise AI & Software Engineering Collective"
        description="AEITCH is an enterprise engineering collective architecting autonomous AI agent systems, full-cycle SaaS products, resilient multi-cloud backbones, and bespoke high-throughput software."
        canonicalPath="/"
      />

      {/* 1. Hero Section */}
      <Hero
        activeIndex={activeIndex}
        progress={progress}
        onSelectIndex={setActiveIndex}
      />

      {/* 2. Metrics Section */}
      <MetricsSection accentColor={activeAccent} />

      {/* 3. Services Section (ServiceCards preserve their individual colors) */}
      <ServicesSection accentColor={activeAccent} />

      {/* 4. Process Section */}
      <ProcessSection accentColor={activeAccent} />

      {/* 5. CTA Section */}
      <CTASection accentColor={activeAccent} />
    </div>
  );
};

export default HomePage;
