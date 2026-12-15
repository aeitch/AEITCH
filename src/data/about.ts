/**
 * About page content — Story, Values, Team, Life at AEITCH.
 * Single source of truth for copy and image paths on /about.
 * Facts come from playbook/aeitch-site-sections.md → "Facts". Never invent dates, people or events.
 */

export const ACCENTS = {
  amber: 'rgb(247, 192, 89)', // AI Automation
  teal: 'rgb(118, 227, 220)', // Product Development
  coral: 'rgb(255, 156, 170)', // DevOps & Cloud
  blue: 'rgb(116, 200, 252)', // Custom Software
  neutral: 'rgb(212, 212, 216)', // Non-engineering roles
} as const;

export type AccentKey = keyof typeof ACCENTS;

/* ------------------------------------------------------------------ */
/* Headline numbers                                                    */
/* ------------------------------------------------------------------ */

export interface AboutStat {
  value: string;
  label: string;
  accent: AccentKey;
}

export const ABOUT_STATS: AboutStat[] = [
  { value: '2022', label: 'Founded', accent: 'coral' },
  { value: '5+', label: 'US products shipped', accent: 'teal' },
  { value: '150+', label: 'Websites delivered', accent: 'blue' },
  { value: 'PK → US', label: 'Built in Pakistan, serving the USA', accent: 'amber' },
];

/* ------------------------------------------------------------------ */
/* Our Story                                                           */
/* ------------------------------------------------------------------ */

export interface StoryChapter {
  id: string;
  /** Real date label, or null when the year hasn't been confirmed yet. */
  when: string | null;
  title: string;
  body: string;
  accents: AccentKey[];
  tags: string[];
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'founded',
    when: '2022',
    title: 'Founded as a staff augmentation partner',
    body: 'AEITCH started by placing Senior DevOps Engineers inside product teams that needed experienced people who could own infrastructure from day one.',
    accents: ['coral'],
    tags: ['Staff augmentation', 'Senior DevOps Engineers'],
  },
  {
    id: 'cloud-devops',
    when: null, // TODO(content): year AEITCH moved to Cloud & DevOps services
    title: 'From people to practice: Cloud & DevOps',
    body: 'What began as individual placements grew into a full Cloud & DevOps service line, with AEITCH owning pipelines, infrastructure and reliability end to end.',
    accents: ['coral'],
    tags: ['CI/CD', 'Cloud infrastructure', 'Reliability'],
  },
  {
    id: 'ai',
    when: null, // TODO(content): year AI services were added
    title: 'AI joins the toolkit',
    body: 'As AI became production-ready, we added AI automation to our services, bringing agents and intelligent workflows into the systems we already ran for clients.',
    accents: ['amber'],
    tags: ['AI automation', 'Agents'],
  },
  {
    id: 'product-software',
    when: null, // TODO(content): year product + custom software development began
    title: 'End-to-end product & custom software',
    body: 'We expanded into full product development and custom software, taking ideas from first sketch to launch. Along the way we have shipped 5+ US products and 150+ websites.',
    accents: ['teal', 'blue'],
    tags: ['5+ US products', '150+ websites'],
  },
  {
    id: 'parkkaro',
    when: 'Jan 2026',
    title: 'Parkkaro becomes a sister company',
    body: 'Parkkaro, our in-house peer-to-peer parking management system, grew into a sister company of its own, a product we build, run and own ourselves.',
    accents: ['teal'],
    tags: ['In-house product', 'Peer-to-peer parking'],
  },
];

/* ------------------------------------------------------------------ */
/* Values                                                              */
/* ------------------------------------------------------------------ */

export interface CultureValue {
  id: string;
  title: string;
  line: string;
  detail: string;
  icon: 'craft' | 'ownership' | 'learning' | 'key';
  accent: AccentKey;
}

export const CULTURE_VALUES: CultureValue[] = [
  {
    id: 'craft',
    title: 'Craft Over Compromise',
    line: 'No disposable shortcuts. Clean software built to hold up under real production pressure.',
    detail: 'We never ship code we would hesitate to put our name on.',
    icon: 'craft',
    accent: 'blue',
  },
  {
    id: 'ownership',
    title: 'Zero Ego, Extreme Ownership',
    line: 'No blame games. Every engineer owns their work from the first diagram to live monitoring.',
    detail: 'We question the system, not the person, and write honest postmortems.',
    icon: 'ownership',
    accent: 'coral',
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    line: 'Time set aside every week to test new AI tools, read the research and try ideas in a sandbox.',
    detail: 'We explore tomorrow’s tools before they land in your production.',
    icon: 'learning',
    accent: 'amber',
  },
  {
    id: 'you-own-everything',
    title: 'You Own Everything',
    line: 'Your code, your infrastructure, your IP: 100% yours, with zero vendor lock-in.',
    detail: 'Success means your team runs it confidently without us.',
    icon: 'key',
    accent: 'teal',
  },
];

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  accent: AccentKey;
  bio: string;
  quote: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'haseeb',
    name: 'Haseeb ur Rehman',
    role: 'CEO & Product Owner (Parkkaro)',
    image: '/life/web/team/haseeb-ur-rehman.webp',
    accent: 'amber',
    bio: 'Leads AEITCH’s direction, from the services we offer to the products we build in-house, including Parkkaro.',
    quote: 'Great systems come from discipline, craft and a long-term view.',
  },
  {
    id: 'umer',
    name: 'Umer Awan',
    role: 'CTO & Product Manager (Parkkaro)',
    image: '/life/web/team/umer-awan.webp',
    accent: 'teal',
    bio: 'Connects solid systems architecture with fast, user-focused product delivery.',
    quote: 'A great product is where uncompromising engineering meets human-centred craft.',
  },
  {
    id: 'ayesha',
    name: 'Ayesha Muzaffar',
    role: 'HR Executive',
    image: '/life/web/team/ayesha-muzaffar.webp',
    accent: 'neutral',
    bio: 'The force behind AEITCH’s culture, the team’s well-being and every trip and celebration we take together.',
    quote: 'Great engineering starts with looking after every person on the team.',
  },
  {
    id: 'amna',
    name: 'Amna Safar',
    role: 'Business Development Executive',
    image: '/life/web/team/amna-safar.webp',
    accent: 'neutral',
    bio: 'Builds AEITCH’s client partnerships across the US and turns conversations into long-term engagements.',
    quote: 'Lasting growth is built on real partnerships and delivered value.',
  },
];

/* ------------------------------------------------------------------ */
/* Life at AEITCH — trips & events                                     */
/* ------------------------------------------------------------------ */

export interface LifePhoto {
  src: string;
  alt: string;
}

export interface LifeMoment {
  id: string;
  kind: 'Trip' | 'Event' | 'Celebration';
  title: string;
  /** Real date label, or null when not yet provided. */
  when: string | null;
  location?: string;
  body: string;
  accent: AccentKey;
  /** Empty array = photos not added yet → renders a "Photos coming soon" card. */
  photos: LifePhoto[];
}

export const LIFE_MOMENTS: LifeMoment[] = [
  {
    id: 'mushkpuri',
    kind: 'Trip',
    title: 'Mushkpuri Trek',
    when: '2026',
    location: 'Mushkpuri, Nathia Gali',
    body: 'The whole team took to the trail: a climb to the summit, laughter all the way, and chai on the terrace afterwards.',
    accent: 'teal',
    photos: [
      { src: '/life/web/trips/mushkpuri-summit.webp', alt: 'The AEITCH team resting on the grassy summit of Mushkpuri' },
      { src: '/life/web/trips/mushkpuri-joy.webp', alt: 'AEITCH team members smiling together at the terrace after the trek' },
      { src: '/life/web/trips/mushkpuri-trail.webp', alt: 'An AEITCH team member on the trail during the Mushkpuri trek' },
    ],
  },
  {
    id: 'pixelated-arena',
    kind: 'Event',
    title: 'A Day at Pixelated Arena',
    when: 'Oct 2026', // TODO(content): placeholder date, confirm the real one
    location: 'Rawalpindi',
    // TODO(content): placeholder description, to be rewritten by the team
    body: 'Laptops closed, game faces on. A full day of physical challenges, friendly rivalries and team games, ending with plenty of bragging rights.',
    accent: 'coral',
    photos: [
      { src: '/life/web/events/pixelated-arena/pixelated-arena-team.webp', alt: 'The AEITCH team together under neon lights at Pixelated Arena' },
      { src: '/life/web/events/pixelated-arena/pixelated-arena-podium.webp', alt: 'AEITCH team members on the winners’ podium at Pixelated Arena' },
    ],
  },
  {
    id: 'company-dinner',
    kind: 'Event',
    title: 'Company Dinner',
    when: 'Sep 2026', // TODO(content): placeholder date, confirm the real one
    // TODO(content): placeholder description, to be rewritten by the team
    body: 'The whole team around one table: good food, long conversations and a chance to celebrate how far we’ve come together.',
    accent: 'amber',
    photos: [
      { src: '/life/web/events/company-dinner/company-dinner-team.webp', alt: 'The AEITCH team around the table at the company dinner' },
    ],
  },
  {
    id: 'birthdays',
    kind: 'Celebration',
    title: 'Birthdays at the Office',
    when: null,
    body: 'No birthday goes by without cake, candles and the whole team gathered round.',
    accent: 'blue',
    photos: [
      { src: '/life/web/celebrations/birthday-office-applause.webp', alt: 'The AEITCH team applauding a birthday celebration at the office' },
      { src: '/life/web/celebrations/birthday-cake-duo.webp', alt: 'Two AEITCH team members giving a thumbs up beside a birthday cake' },
      { src: '/life/web/celebrations/birthday-cake.webp', alt: 'AEITCH team gathered around a birthday cake at the office' },
    ],
  },
];
