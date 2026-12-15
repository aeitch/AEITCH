import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Router, Route, useRouter } from './router/Router';
import { Header } from './components/header/Header';
import { Footer } from './components/footer/Footer';
import { HomePage } from './pages/home/HomePage';
import { AIAutomationPage } from './pages/services/AIAutomationPage';
import { ServicePage } from './pages/services/ServicePage';
import { SolutionsPage } from './pages/solutions/SolutionsPage';
import { CaseStudiesPage } from './pages/casestudies/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/casestudies/CaseStudyDetailPage';
import { AboutPage } from './pages/about/AboutPage';
import { PricingPage } from './pages/pricing/PricingPage';
import { ContactPage } from './pages/contact/ContactPage';
import { NotFoundPage } from './pages/notfound/NotFoundPage';
import { InsightsPage } from './pages/insights/InsightsPage';
import { PrivacyPolicyPage } from './pages/legal/PrivacyPolicyPage';
import { TermsOfServicePage } from './pages/legal/TermsOfServicePage';
import { USALandingPage } from './pages/usa/USALandingPage';
import { InsightDetailPage } from './pages/insights/InsightDetailPage';
import { StackHubPage } from './pages/stack/StackHubPage';
import { StackDetailPage } from './pages/stack/StackDetailPage';
import { INSIGHTS_ARTICLES } from './data/insightsArticles';
import { STACK_PAGES } from './data/stackPages';
import { CASE_STUDIES } from './data/caseStudies';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
  }, [currentPath]);

  const basePaths = [
    '/',
    '/contact',
    '/services/ai-automation',
    '/services/product-development',
    '/services/devops-cloud',
    '/services/custom-software',
    '/solutions',
    '/case-studies',
    '/about',
    '/pricing',
    '/insights',
    '/stack',
    '/privacy-policy',
    '/terms-of-service',
    '/usa',
  ];

  const insightPaths = INSIGHTS_ARTICLES.map((a) => `/insights/${a.slug}`);
  const stackPaths = STACK_PAGES.map((s) => `/stack/${s.slug}`);
  const caseStudyPaths = CASE_STUDIES.map((c) => `/case-studies/${c.slug}`);

  const knownPaths = [...basePaths, ...insightPaths, ...stackPaths, ...caseStudyPaths];

  const isHome = currentPath === '/';
  const isNotFound = !knownPaths.includes(currentPath);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#FFC247] selection:text-[#1a1203] flex flex-col justify-between">
      <Header />
      <main className="flex-grow">
        {isHome && <HomePage />}
        {isNotFound && <NotFoundPage />}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services/ai-automation" element={<AIAutomationPage />} />
        <Route path="/services/product-development" element={<ServicePage serviceId="product-development" />} />
        <Route path="/services/devops-cloud" element={<ServicePage serviceId="devops-cloud" />} />
        <Route path="/services/custom-software" element={<ServicePage serviceId="custom-software" />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/stack" element={<StackHubPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/usa" element={<USALandingPage />} />

        {/* Dynamic Insight Article Routes */}
        {INSIGHTS_ARTICLES.map((article) => (
          <Route
            key={article.slug}
            path={`/insights/${article.slug}`}
            element={<InsightDetailPage slug={article.slug} />}
          />
        ))}

        {/* Dynamic Tech Stack Blueprint Routes */}
        {STACK_PAGES.map((stack) => (
          <Route
            key={stack.slug}
            path={`/stack/${stack.slug}`}
            element={<StackDetailPage slug={stack.slug} />}
          />
        ))}

        {/* Dynamic Case Study Detail Routes */}
        {CASE_STUDIES.map((study) => (
          <Route
            key={study.slug}
            path={`/case-studies/${study.slug}`}
            element={<CaseStudyDetailPage slug={study.slug} />}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
};

export function App({ initialPath }: { initialPath?: string } = {}) {
  return (
    <Router initialPath={initialPath}>
      <AppContent />
    </Router>
  );
}

export default App;
