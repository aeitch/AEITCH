export interface ServiceFeature {
  title: string;
  description: string;
  badge?: string;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceMetric {
  value: string;
  label: string;
}

export interface ServiceRelatedLink {
  title: string;
  path: string;
  type: string;
}

export interface ServiceDetail {
  /** Full service name used in Service structured data */
  schemaName: string;
  relatedReading: ServiceRelatedLink[];
  id: string;
  slug: string;
  path: string;
  title: string;
  shortDescription: string;
  tag: string;
  heroHeadline: string;
  heroSubhead: string;
  accentColor: string;
  accentColorHex: string;
  tagBorderColor: string;
  backlightGradient: string;
  /** Square, compressed clip and first-frame poster for the service page hero */
  heroVideo: { src: string; poster: string };
  cardActiveBorder: string;
  cardActiveBg: string;
  primaryCTA: {
    label: string;
    href: string;
  };
  metrics: ServiceMetric[];
  capabilities: ServiceFeature[];
  processSteps: ServiceStep[];
  techStack: string[];
  caseStudyPreview: {
    badge: string;
    title: string;
    impact: string;
    href: string;
  };
}

export const SERVICES_CONFIG: Record<string, ServiceDetail> = {
  'ai-automation': {
    id: 'ai-automation',
    slug: 'ai-automation',
    path: '/services/ai-automation',
    schemaName: 'AI Automation Consulting & Integration Services',
    title: 'AI Automation',
    shortDescription: 'Autonomous agent swarms, enterprise RAG, and intelligent workflow automation.',
    tag: 'Autonomous Systems & Intelligence',
    heroHeadline: 'Scale Operations with Agentic AI & Enterprise Automation',
    heroSubhead:
      'We architect self-correcting agent systems, customized LLM pipelines, and deep API orchestrations that turn complex business workflows into seamless autonomous operations.',
    accentColor: 'rgb(247, 192, 89)',
    accentColorHex: '#F7C059',
    tagBorderColor: 'rgba(171, 135, 73, 0.5)',
    backlightGradient: 'radial-gradient(50% 50% at 50% 50%, rgb(247, 192, 89) 0%, rgb(0, 0, 0) 100%)',
    heroVideo: { src: '/videos/service-53.mp4', poster: '/videos/service-53-poster.webp' },
    cardActiveBorder: 'rgba(247, 192, 89, 0.25)',
    cardActiveBg: 'linear-gradient(180deg, rgba(247, 192, 89, 0.08) 0%, rgba(247, 192, 89, 0.02) 100%)',
    primaryCTA: {
      label: 'Deploy AI Automation',
      href: '/contact?service=ai-automation#contact-form',
    },
    metrics: [
      { value: 'Agentic', label: 'Multi-Agent Autonomous Loops' },
      { value: 'Private', label: 'Hybrid RAG Knowledge Retrieval' },
      { value: '< 1.5s', label: 'Target Model Response Latency' },
      { value: 'Deterministic', label: 'Evaluation & Guardrail Suites' },
    ],
    capabilities: [
      {
        title: 'Multi-Agent Autonomous Swarms',
        description:
          'Design and deployment of specialized agent swarms with stateful memory, dynamic tool calling, and automated self-reflection loops.',
        badge: 'Agentic Core',
      },
      {
        title: 'Enterprise RAG & Knowledge Retrieval',
        description:
          'Production-grade hybrid semantic vector retrieval with real-time sync, zero data leakage, and role-based document access controls.',
        badge: 'Private & Secure',
      },
      {
        title: 'End-to-End Workflow Orchestration',
        description:
          'Seamless integration across CRMs, ERPs, internal databases, and communication channels with robust fault-tolerance and retry logic.',
        badge: 'Zero Overhead',
      },
      {
        title: 'Custom Model Tuning & Guardrails',
        description:
          'Domain-adapted small language models (SLMs) and strict safety guardrails engineered to minimize latency and token expenditure.',
        badge: 'High Precision',
      },
    ],
    processSteps: [
      {
        number: '01',
        title: 'Audit & Workflow Mapping',
        description:
          'We inspect operational bottlenecks, audit existing toolsets, and identify high-leverage workflows ripe for agentic automation.',
      },
      {
        number: '02',
        title: 'Architecture & Agent Tooling',
        description:
          'We architect sandboxed agent environments, define precise function schemas, and link semantic knowledge bases.',
      },
      {
        number: '03',
        title: 'Evaluation & Guardrail Validation',
        description:
          'Rigorous automated benchmark testing against edge cases, hallucinations, security bounds, and latency SLAs.',
      },
      {
        number: '04',
        title: 'Production Rollout & Telemetry',
        description:
          'Continuous monitoring via real-time tracing, automated drift alerts, and persistent model refinement.',
      },
    ],
    techStack: [
      'LangChain & LangGraph',
      'LlamaIndex',
      'Anthropic Claude 3.5',
      'OpenAI Models',
      'Pinecone / Qdrant',
      'FastMCP',
      'vLLM',
      'Python / FastAPI',
      'PostgreSQL / pgvector',
    ],
    caseStudyPreview: {
      badge: 'Reference Architecture',
      title: 'Support Pilot — Enterprise Agentic Support Architecture',
      impact: 'Prototype multi-agent swarm with private pgvector retrieval and automated human-in-the-loop escalation.',
      href: '/case-studies/supportpilot',
    },
    relatedReading: [
      { type: 'Guide', title: 'Private RAG for Enterprises: Architecture and Data-Leakage Controls', path: '/insights/private-rag-enterprise-architecture' },
      { type: 'Guide', title: 'Multi-Agent Workflows: LangGraph vs a Custom Orchestrator', path: '/insights/multi-agent-workflows-langgraph-vs-orchestrator' },
      { type: 'Guide', title: 'Generative Engine Optimization: How to Get Cited by AI Search', path: '/insights/generative-engine-optimization-ai-search' },
      { type: 'Blueprint', title: 'LangGraph Multi-Agent Orchestration Architecture', path: '/stack/langgraph-multi-agent-orchestration' },
      { type: 'Blueprint', title: 'PostgreSQL & pgvector Hybrid Semantic Search', path: '/stack/pgvector-hybrid-search-retrieval' },
      { type: 'Blueprint', title: 'FastAPI Async LLM Proxy & Streaming Gateway', path: '/stack/fastapi-async-llm-gateways' },
    ],
  },
  'product-development': {
    id: 'product-development',
    slug: 'product-development',
    path: '/services/product-development',
    schemaName: 'SaaS Product Development & MVP Engineering',
    title: 'Product Development',
    shortDescription: 'Full-cycle MVP to scale, product architecture, SaaS platforms, and modern UX.',
    tag: 'Product Engineering & Innovation',
    heroHeadline: 'Turn High-Stakes Visions into Market-Defining Software',
    heroSubhead:
      'From zero-to-one product launches to high-scale digital platforms, we engineer intuitive user experiences backed by resilient distributed architectures.',
    accentColor: 'rgb(118, 227, 220)',
    accentColorHex: '#76E3DC',
    tagBorderColor: 'rgb(9, 61, 58)',
    backlightGradient: 'radial-gradient(50% 50% at 50% 50%, rgb(118, 227, 220) 0%, rgb(0, 0, 0) 100%)',
    heroVideo: { src: '/videos/service-55.mp4', poster: '/videos/service-55-poster.webp' },
    cardActiveBorder: 'rgba(47, 194, 184, 0.25)',
    cardActiveBg: 'linear-gradient(180deg, rgba(47, 194, 184, 0.08) 0%, rgba(47, 194, 184, 0.02) 100%)',
    primaryCTA: {
      label: 'Build Your Product',
      href: '/contact?service=product-development#contact-form',
    },
    metrics: [
      { value: '4–8 Wks', label: 'MVP Sprint Cadence' },
      { value: 'Modern', label: 'Cloud-Native Architecture' },
      { value: '100%', label: 'Type-Safe Full-Stack Codebase' },
      { value: 'Modular', label: 'Scalable Microservices Core' },
    ],
    capabilities: [
      {
        title: 'Full-Cycle MVP Acceleration',
        description: 'Rapid product scoping, prototype validation, and production deployment in 4 to 8 weeks.',
        badge: 'High Velocity',
      },
      {
        title: 'Scalable SaaS & Web Platforms',
        description: 'Multi-tenant cloud-native architectures built with modern React, Next.js, Node, and Go.',
        badge: 'Modern Stack',
      },
      {
        title: 'Intuitive Design Systems',
        description: 'Pixel-perfect, accessible, and delightful interfaces crafted with interactive micro-animations.',
        badge: 'Design First',
      },
      {
        title: 'API-First Microservices',
        description: 'Extensible REST & GraphQL backend services engineered for modular growth and high throughput.',
        badge: 'Modular',
      },
    ],
    processSteps: [
      { number: '01', title: 'Product Scoping & Strategy', description: 'Deconstruct vision, prioritize MVP feature sets, and map user journeys.' },
      { number: '02', title: 'Interactive Design & Prototyping', description: 'High-fidelity Figma prototypes and design token alignment.' },
      { number: '03', title: 'Agile Engineering Sprints', description: 'Two-week iterative releases with continuous client demos and reviews.' },
      { number: '04', title: 'Scale & User Handoff', description: 'Production hardening, load testing, and comprehensive documentation.' },
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Go', 'Tailwind CSS', 'GraphQL', 'PostgreSQL'],
    caseStudyPreview: {
      badge: 'Reference Architecture',
      title: 'FinScale — Institutional Liquidity Dashboard Blueprint',
      impact: 'Architecture blueprint demonstrating real-time WebSocket reconciliation and multi-tenant ledger isolation.',
      href: '/case-studies/finscale',
    },
    relatedReading: [
      { type: 'Guide', title: 'How to Scope an MVP in 4-8 Weeks Without Accruing Tech Debt', path: '/insights/scope-mvp-four-eight-weeks-without-tech-debt' },
      { type: 'Guide', title: 'How Much Does MVP Development Cost in the USA?', path: '/insights/mvp-development-cost-usa' },
      { type: 'Guide', title: 'CI/CD Consulting Services: Scope, Timeline & Costs', path: '/insights/ci-cd-consulting-services-guide' },
      { type: 'Blueprint', title: 'Next.js & TypeScript Enterprise SaaS Architecture', path: '/stack/nextjs-typescript-enterprise-saas' },
      { type: 'Blueprint', title: 'FastAPI Async LLM Proxy & Streaming Gateway', path: '/stack/fastapi-async-llm-gateways' },
    ],
  },
  'devops-cloud': {
    id: 'devops-cloud',
    slug: 'devops-cloud',
    path: '/services/devops-cloud',
    schemaName: 'DevOps & Kubernetes Consulting Services',
    title: 'DevOps & Cloud',
    shortDescription: 'Kubernetes orchestration, CI/CD automation, cloud cost reduction, and SRE reliability.',
    tag: 'Cloud Infrastructure & SRE',
    heroHeadline: 'DevOps & Kubernetes Consulting Services',
    heroSubhead:
      'Resilient cloud infrastructure, built for high availability. We modernize infrastructure with Infrastructure-as-Code, multi-region Kubernetes clusters, hardened security postures, and automated CI/CD pipelines.',
    accentColor: 'rgb(255, 156, 170)',
    accentColorHex: '#FF9CAA',
    tagBorderColor: 'rgb(79, 19, 53)',
    backlightGradient: 'radial-gradient(50% 50% at 50% 50%, rgb(255, 156, 170) 0%, rgb(0, 0, 0) 100%)',
    heroVideo: { src: '/videos/service-48.mp4', poster: '/videos/service-48-poster.webp' },
    cardActiveBorder: 'rgba(252, 106, 128, 0.25)',
    cardActiveBg: 'linear-gradient(180deg, rgba(252, 106, 128, 0.08) 0%, rgba(252, 106, 128, 0.02) 100%)',
    primaryCTA: {
      label: 'Optimize Infrastructure',
      href: '/contact?service=devops-cloud#contact-form',
    },
    metrics: [
      { value: 'Multi-Cloud', label: 'Kubernetes Cluster Federation' },
      { value: 'FinOps', label: 'Cloud Cost Optimization Practice' },
      { value: 'GitOps', label: 'Automated Canary Deployments' },
      { value: 'SLO-Driven', label: 'Proactive Alerting & SRE' },
    ],
    capabilities: [
      {
        title: 'Kubernetes & Container Orchestration',
        description: 'Production-hardened EKS/GKE cluster design, autoscaling, and service mesh governance.',
        badge: 'High Availability',
      },
      {
        title: 'Infrastructure as Code (IaC)',
        description: 'Deterministic Terraform & Pulumi setups ensuring fully reproducible multi-environment parity.',
        badge: 'Deterministic',
      },
      {
        title: 'Automated CI/CD Pipelines',
        description: 'Blazing-fast deployment workflows with automated canary releases, linting, and rollback safety.',
        badge: 'Continuous Delivery',
      },
      {
        title: 'Cloud FinOps & Cost Reduction',
        description: 'Comprehensive cost audits, spot instance orchestration, and resource right-sizing to cut idle and oversized cloud spend.',
        badge: 'FinOps Audit',
      },
    ],
    processSteps: [
      { number: '01', title: 'Infra & Security Audit', description: 'Deep analysis of cloud topologies, IAM policies, and billing bottlenecks.' },
      { number: '02', title: 'Architecture Blueprint', description: 'Formulation of zero-trust IaC templates and resilient networking maps.' },
      { number: '03', title: 'Automated Migration', description: 'Phased migration with canary cutovers and rollback gates, planned to avoid user-facing downtime.' },
      { number: '04', title: '24/7 Telemetry & SRE', description: 'Prometheus, Grafana, and automated incident escalation playbooks.' },
    ],
    techStack: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'GCP', 'Azure', 'GitHub Actions', 'ArgoCD', 'Prometheus', 'Datadog'],
    caseStudyPreview: {
      badge: 'Reference Architecture',
      title: 'CloudPulse — Cloud-Native Kubernetes Migration Blueprint',
      impact: 'Architecture blueprint for zero-downtime containerization, Terraform modularization, and service mesh governance.',
      href: '/case-studies/cloudpulse',
    },
    relatedReading: [
      { type: 'Guide', title: 'How to Choose a DevOps Consulting Company: A Practical Checklist', path: '/insights/how-to-choose-devops-consulting-company' },
      { type: 'Guide', title: 'CI/CD Consulting Services: Scope, Timeline & Costs', path: '/insights/ci-cd-consulting-services-guide' },
      { type: 'Guide', title: 'Kubernetes Consulting Guide: Scope, Setup & Multi-Cloud', path: '/insights/kubernetes-consulting-services-guide' },
      { type: 'Guide', title: 'DevOps Consulting Cost in the USA: Pricing Guide', path: '/insights/devops-consulting-cost-usa' },
      { type: 'Guide', title: 'Kubernetes Cost Optimization: A Practical FinOps Checklist', path: '/insights/kubernetes-cost-optimization-finops-checklist' },
      { type: 'Blueprint', title: 'Multi-Cloud Kubernetes Deployment & Service Mesh', path: '/stack/kubernetes-multi-cloud-deployment' },
      { type: 'Blueprint', title: 'Terraform Infrastructure as Code Automation', path: '/stack/terraform-infrastructure-automation' },
    ],
  },
  'custom-software': {
    id: 'custom-software',
    slug: 'custom-software',
    path: '/services/custom-software',
    schemaName: 'Custom Software Development',
    title: 'Custom Software',
    shortDescription: 'High-performance bespoke backends, distributed systems, and enterprise engineering.',
    tag: 'Bespoke Enterprise Systems',
    heroHeadline: 'Mission-Critical Software Engineered for Complex Challenges',
    heroSubhead:
      'Off-the-shelf software falls short when scale is non-negotiable. We engineer bespoke backend architectures, high-frequency transaction engines, and tailored enterprise workflows.',
    accentColor: 'rgb(116, 200, 252)',
    accentColorHex: '#74C8FC',
    tagBorderColor: 'rgb(6, 59, 92)',
    backlightGradient: 'radial-gradient(50% 50% at 50% 50%, rgb(116, 200, 252) 0%, rgb(0, 0, 0) 100%)',
    heroVideo: { src: '/videos/service-51.mp4', poster: '/videos/service-51-poster.webp' },
    cardActiveBorder: 'rgba(116, 200, 252, 0.25)',
    cardActiveBg: 'linear-gradient(180deg, rgba(116, 200, 252, 0.08) 0%, rgba(116, 200, 252, 0.02) 100%)',
    primaryCTA: {
      label: 'Engineer Bespoke System',
      href: '/contact?service=custom-software#contact-form',
    },
    metrics: [
      { value: 'High QPS', label: 'Distributed Event Streaming' },
      { value: 'Sub-15ms', label: 'Target P99 Service Latency' },
      { value: '100%', label: 'Bespoke Domain Architecture' },
      { value: '0 Lock-in', label: 'Complete Intellectual Property' },
    ],
    capabilities: [
      {
        title: 'High-Throughput Distributed Engines',
        description: 'Event-driven architectures designed with Kafka, Go, and Rust for ultra-low latency transaction processing.',
        badge: 'Ultra High Speed',
      },
      {
        title: 'Legacy System Modernization',
        description: 'Safely refactoring monolithic legacy codebases into decoupled, maintainable cloud-native services.',
        badge: 'Zero Risk',
      },
      {
        title: 'Custom Internal Tooling & ERPs',
        description: 'Tailor-made dashboards, administrative consoles, and operational suites mapped to your exact team workflows.',
        badge: 'Productivity',
      },
      {
        title: 'Complex Data Pipelines & ETL',
        description: 'Streaming and batch data processing pipelines delivering real-time business intelligence at scale.',
        badge: 'Data Integrity',
      },
    ],
    processSteps: [
      { number: '01', title: 'Technical Problem Deconstruction', description: 'Deep discovery into domain models, data flows, and performance constraints.' },
      { number: '02', title: 'Domain-Driven System Design', description: 'Formal architectural specifications, database schemas, and API contracts.' },
      { number: '03', title: 'Clean-Code Engineering', description: 'Test-driven development, continuous peer review, and comprehensive benchmark suites.' },
      { number: '04', title: 'Deployment & Knowledge Transfer', description: 'Seamless handoff with thorough documentation, automated tests, and training.' },
    ],
    techStack: ['Go', 'Rust', 'TypeScript', 'PostgreSQL', 'Redis', 'Apache Kafka', 'gRPC', 'Docker'],
    caseStudyPreview: {
      badge: 'Reference Architecture',
      title: 'TransactCore — Low-Latency Order Processing Engine Blueprint',
      impact: 'Event-driven order routing architecture in Go and Kafka designed for high-concurrency transactional pipelines.',
      href: '/case-studies/transactcore',
    },
    relatedReading: [
      { type: 'Guide', title: 'Legacy Modernization: Strangler-Fig Migration from Monolith to Services', path: '/insights/legacy-modernization-strangler-fig-migration' },
      { type: 'Blueprint', title: 'Go High-Throughput Concurrent Microservices', path: '/stack/go-high-throughput-microservices' },
      { type: 'Blueprint', title: 'Rust Low-Latency Backend Systems', path: '/stack/rust-low-latency-backend-engineering' },
      { type: 'Blueprint', title: 'Apache Kafka Distributed Event Streaming', path: '/stack/apache-kafka-event-streaming-systems' },
      { type: 'Blueprint', title: 'FastAPI Async LLM Proxy & Streaming Gateway', path: '/stack/fastapi-async-llm-gateways' },
    ],
  },
};
