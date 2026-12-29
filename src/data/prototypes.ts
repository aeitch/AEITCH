export interface PrototypeItem {
  name: string;
  industry: string;
  summary: string;
  stack: string[];
  repo: string;
}

// Frontend demonstrations only. They run on sample data; the production systems
// were delivered under NDA and are not represented here. Keep descriptions to what
// the demo actually shows: no results, certifications or backend claims.
export const PROTOTYPES: PrototypeItem[] = [
  {
    name: 'ProcureFlow — Procurement Command Center',
    industry: 'Logistics',
    summary: 'Dashboard concept for AI agents that support inventory forecasting, vendor negotiation and compliance checks, with a human approval step for high-value orders.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/procureflow-ai-predictor-for-global-logistics-company',
  },
  {
    name: 'LogiTrack — Fleet Command Center',
    industry: 'Logistics',
    summary: 'Multi-tenant fleet dashboard concept with a live vehicle map, driver safety scoring and route planning views.',
    stack: ['React', 'TypeScript', 'Leaflet'],
    repo: 'https://github.com/aeitch/logitrack-command',
  },
  {
    name: 'FinShield — Compliance Knowledge Hub',
    industry: 'Financial Services',
    summary: 'Regulatory knowledge assistant concept designed around source-cited answers, a document library and an audit log.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/finshield-compliance-hub',
  },
  {
    name: 'MetroTech — Enterprise Knowledge Hub',
    industry: 'Enterprise IT',
    summary: 'Internal knowledge-base concept with plain-language search, separate IT, HR and policy assistants, and an admin view.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/MetroTech-AI-agent-for-Instant-Knowledge-Retrieval',
  },
  {
    name: 'SecureGuard — Insurance Claims Dashboard',
    industry: 'Insurance',
    summary: 'Claims and policy dashboard concept designed to sit on an API layer that connects legacy insurance systems to modern apps.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/segureguard-insurance',
  },
  {
    name: 'PayLink — Payment Links Dashboard',
    industry: 'Fintech',
    summary: 'Dashboard concept for businesses that create and share payment links, with payment charts and developer pages.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/Paylink',
  },
  {
    name: 'SwiftSpend — Micro-Investing App',
    industry: 'Fintech',
    summary: 'Mobile-first micro-investing app concept with a short onboarding flow and a portfolio overview.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/swiftspend-ai-engine',
  },
  {
    name: 'CareLink — Clinic Management App',
    industry: 'Healthcare',
    summary: 'Clinic management concept with patient profiles, appointment scheduling and vitals charts, using fictional patient data.',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/aeitch/carelink-systems',
  },
  {
    name: 'PulseWork — Workplace Wellness App',
    industry: 'HR & Wellness',
    summary: 'Gamified employee wellness concept with team challenges, leaderboards and rewards.',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/aeitch/pulsework-vitality',
  },
  {
    name: 'Omni Market — Retail Operations Dashboard',
    industry: 'Retail',
    summary: 'Multi-location retail concept for inventory, order tracking and low-stock alerts, with admin, manager and staff roles.',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/aeitch/omni-flow',
  },
  {
    name: 'Precision Manufacturing — Predictive Maintenance',
    industry: 'Manufacturing',
    summary: 'Industrial monitoring concept with sensor overviews, asset health scores, maintenance countdowns and alert screens.',
    stack: ['React', 'TypeScript', 'Recharts'],
    repo: 'https://github.com/aeitch/precision-marketing-ai-integrated-analytics-dashboard',
  },
  {
    name: 'AdCraft — Ad Copy Workspace',
    industry: 'Marketing',
    summary: 'Ad copy workspace concept for agencies managing several brands, with templates, brand guidelines and exports.',
    stack: ['React', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/aeitch/adcraft-ai-suite',
  },
];
