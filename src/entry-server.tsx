import { renderToString } from 'react-dom/server';
import { App } from './App';
import { INSIGHTS_ARTICLES } from './data/insightsArticles';
import { STACK_PAGES } from './data/stackPages';
import { CASE_STUDIES } from './data/caseStudies';

export { INSIGHTS_ARTICLES };

export interface RouteDefinition {
  path: string;
  outputPath: string; // relative to dist/, e.g. "index.html", "services/ai-automation/index.html", "404.html"
  title: string;
  description: string;
  canonical: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  isCanonical200: boolean;
  lastmod?: string; // per-page date for the sitemap (articles)
}

export interface RenderResult {
  html: string;
}

export function render(url: string): RenderResult {
  const html = renderToString(<App initialPath={url} />);
  return { html };
}

export function getAllRoutes(): RouteDefinition[] {
  const baseRoutes: RouteDefinition[] = [
    {
      path: '/',
      outputPath: 'index.html',
      title: 'AEITCH — Enterprise AI & Software Engineering Collective',
      description: 'AEITCH is an enterprise engineering collective architecting autonomous AI agents, full-cycle SaaS products, multi-cloud backbones, and custom software.',
      canonical: 'https://www.aeitch.com/',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/services/ai-automation',
      outputPath: 'services/ai-automation/index.html',
      title: 'AI Automation Consulting & Integration Services | AEITCH',
      description: 'AI automation consulting and custom agentic AI development for enterprises: autonomous agents, private RAG and LLM integrations with zero data leakage.',
      canonical: 'https://www.aeitch.com/services/ai-automation',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/services/product-development',
      outputPath: 'services/product-development/index.html',
      title: 'SaaS Product Development Company & MVP Engineering | AEITCH',
      description: 'Accelerate SaaS product development in 4–8 week sprints. We engineer scalable cloud-native architectures, type-safe full-stack platforms, and intuitive UX.',
      canonical: 'https://www.aeitch.com/services/product-development',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/services/devops-cloud',
      outputPath: 'services/devops-cloud/index.html',
      title: 'DevOps & Kubernetes Consulting Services | AEITCH',
      description: 'DevOps and Kubernetes consulting for AWS, Google Cloud and Azure: Terraform, CI/CD, GitOps delivery and cloud cost audits. Talk to an AEITCH engineer.',
      canonical: 'https://www.aeitch.com/services/devops-cloud',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/services/custom-software',
      outputPath: 'services/custom-software/index.html',
      title: 'Custom Software Development Company USA | AEITCH',
      description: 'Custom software development for US companies: backend systems, APIs, data pipelines and integrations in Go, Rust and TypeScript, built to scale with you.',
      canonical: 'https://www.aeitch.com/services/custom-software',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/solutions',
      outputPath: 'solutions/index.html',
      title: 'Engineering Solutions: AI Agents, Cloud, SaaS | AEITCH',
      description: 'Purpose-built engineering solutions: AI agent systems, cloud and Kubernetes platforms, low-latency transaction engines and SaaS products.',
      canonical: 'https://www.aeitch.com/solutions',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/about',
      outputPath: 'about/index.html',
      title: 'About AEITCH — Engineering Collective Behind Modern AI',
      description: 'AEITCH SMC PVT LTD is an engineering collective uniting senior software architects with autonomous AI systems to build production-grade enterprise software.',
      canonical: 'https://www.aeitch.com/about',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/pricing',
      outputPath: 'pricing/index.html',
      title: 'Engineering Engagement Models & Pricing Options | AEITCH',
      description: 'Compare AEITCH engagement models: technical audits, AI pilots, 4-8 week MVP sprints, dedicated engineering pods and managed SRE. Ask for a scoped quote.',
      canonical: 'https://www.aeitch.com/pricing',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/contact',
      outputPath: 'contact/index.html',
      title: 'Contact AEITCH | Book a Technical Architecture Call',
      description: 'Connect directly with AEITCH engineers to evaluate technical feasibility and receive a customized architecture implementation roadmap for your project.',
      canonical: 'https://www.aeitch.com/contact',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/insights',
      outputPath: 'insights/index.html',
      title: 'Technical Engineering Insights & Architecture Guides | AEITCH',
      description: 'Deep technical analysis, architecture blueprints, and benchmarks on enterprise RAG, multi-agent systems, FinOps, and distributed backend engineering.',
      canonical: 'https://www.aeitch.com/insights',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/stack',
      outputPath: 'stack/index.html',
      title: 'Engineering Tech Stack & Architecture Blueprints | AEITCH',
      description: 'Explore production-grade tech stack specifications: LangGraph, Kubernetes, pgvector, Terraform, Kafka, Go, Rust, and Next.js architecture blueprints.',
      canonical: 'https://www.aeitch.com/stack',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/privacy-policy',
      outputPath: 'privacy-policy/index.html',
      title: 'Privacy Policy: How AEITCH Handles Your Data | AEITCH',
      description: 'How AEITCH collects, uses and protects the information you share through aeitch.com, and how to contact us about your data.',
      canonical: 'https://www.aeitch.com/privacy-policy',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/terms-of-service',
      outputPath: 'terms-of-service/index.html',
      title: 'Terms of Service for Using the AEITCH Website | AEITCH',
      description: 'The terms that apply to using aeitch.com, operated by AEITCH SMC-PVT LTD, including content use, intellectual property and liability.',
      canonical: 'https://www.aeitch.com/terms-of-service',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/usa',
      outputPath: 'usa/index.html',
      title: 'US DevOps, AI Automation & Software Engineering | AEITCH',
      description: 'DevOps consulting, AI automation and custom software for US startups and enterprises, with US business-hours overlap and full IP ownership.',
      canonical: 'https://www.aeitch.com/usa',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/case-studies',
      outputPath: 'case-studies/index.html',
      title: 'Engineering Reference Architectures & Case Studies | AEITCH',
      description: 'AEITCH client projects, our in-house product ParkKaro, reference architectures and product prototypes across DevOps, cloud, AI and software.',
      canonical: 'https://www.aeitch.com/case-studies',
      ogType: 'website',
      isCanonical200: true,
    },
    {
      path: '/404',
      outputPath: '404.html',
      title: '404: Page Not Found | AEITCH Software Collective',
      description: 'The page you requested could not be found or has been relocated. Return to the AEITCH homepage or explore our enterprise AI and engineering services.',
      canonical: 'https://www.aeitch.com/404',
      noindex: true,
      ogType: 'website',
      isCanonical200: false,
    },
  ];

  const insightRoutes: RouteDefinition[] = INSIGHTS_ARTICLES.map((article) => ({
    path: `/insights/${article.slug}`,
    outputPath: `insights/${article.slug}/index.html`,
    title: article.seoTitle,
    description: article.metaDescription,
    canonical: `https://www.aeitch.com/insights/${article.slug}`,
    ogType: 'article',
    isCanonical200: true,
    lastmod: article.updatedDate ?? article.publishDate,
  }));

  const stackRoutes: RouteDefinition[] = STACK_PAGES.map((stack) => ({
    path: `/stack/${stack.slug}`,
    outputPath: `stack/${stack.slug}/index.html`,
    title: stack.seoTitle,
    description: stack.metaDescription,
    canonical: `https://www.aeitch.com/stack/${stack.slug}`,
    ogType: 'article',
    isCanonical200: true,
  }));

  const caseStudyRoutes: RouteDefinition[] = CASE_STUDIES.map((study) => ({
    path: `/case-studies/${study.slug}`,
    outputPath: `case-studies/${study.slug}/index.html`,
    title: study.seoTitle,
    description: study.metaDescription,
    canonical: `https://www.aeitch.com/case-studies/${study.slug}`,
    ogType: 'article',
    isCanonical200: true,
  }));

  return [...baseRoutes, ...insightRoutes, ...stackRoutes, ...caseStudyRoutes];
}
