export const AMPLIFLOW_URLS = {
  home: 'https://ampliflow.in',
  login: 'https://app.ampliflow.in/auth',
  signup: 'https://app.ampliflow.in/sign-up',
  bookDemo: 'https://ampliflow.in/contact/sales',
  ampliflow2Blog: 'https://ampliflow.in/blog/introducing-ampliflow-2-0',
  sequences: 'https://ampliflow.in/sequences',
  analytics: 'https://ampliflow.in/analytics',
  safety: 'https://ampliflow.in/safety',
  integrations: 'https://ampliflow.in/integrations',
  inbox: 'https://ampliflow.in/inbox',
  ai: 'https://ampliflow.in/ai',
  templates: 'https://ampliflow.in/templates',
  pricing: 'https://ampliflow.in/pricing',
  changelog: 'https://ampliflow.in/changelog',
  docs: 'https://ampliflow.in/docs',
  help: 'https://ampliflow.in/help',
  blog: 'https://ampliflow.in/blog',
  about: 'https://ampliflow.in/about',
  careers: 'https://ampliflow.in/careers',
  brand: 'https://ampliflow.in/brand',
  tools: 'https://ampliflow.in/tools',
  status: 'https://ampliflow.in/status',
  linkedin: 'https://www.linkedin.com/company/getampliflow/',
  email: 'mailto:hi@ampliflow.in',
  solutions: {
    founders: 'https://ampliflow.in/solutions/founders',
    salesTeams: 'https://ampliflow.in/solutions/sales-teams',
    recruiters: 'https://ampliflow.in/solutions/recruiters',
    agencies: 'https://ampliflow.in/solutions/agencies',
    creators: 'https://ampliflow.in/solutions/creators',
  },
  compare: {
    dripify: 'https://ampliflow.in/compare/dripify',
    expandi: 'https://ampliflow.in/compare/expandi',
    waalaxy: 'https://ampliflow.in/compare/waalaxy',
    heyreach: 'https://ampliflow.in/compare/heyreach',
    skylead: 'https://ampliflow.in/compare/skylead',
    meetAlfred: 'https://ampliflow.in/compare/meet-alfred',
    bestTools: 'https://ampliflow.in/blog/best-linkedin-outreach-tools-2026',
  },
  legal: {
    privacy: 'https://ampliflow.in/privacy',
    terms: 'https://ampliflow.in/terms',
    dpa: 'https://ampliflow.in/dpa',
    sla: 'https://ampliflow.in/sla',
    subprocessors: 'https://ampliflow.in/subprocessors',
    reportAbuse: 'https://ampliflow.in/report-abuse',
    affiliate: 'https://ampliflow.in/affiliate-program-terms',
    partner: 'https://ampliflow.in/partner-terms',
  },
} as const;

export interface VerifiedIntegration {
  name: string;
  category: string;
  planNote: string;
  monogram: string;
  accent: string;
}

export const VERIFIED_INTEGRATIONS: VerifiedIntegration[] = [
  { name: 'LinkedIn', category: 'Cloud sync', planNote: 'All plans', monogram: 'in', accent: '#0A66C2' },
  { name: 'Sales Navigator', category: '2,000 leads/day', planNote: 'All plans', monogram: 'SN', accent: '#004182' },
  { name: 'Slack', category: 'Reply alerts', planNote: 'All plans', monogram: '#', accent: '#4A154B' },
  { name: 'Claude (MCP)', category: '24 native tools', planNote: 'Pro & Agency', monogram: 'Cl', accent: '#D97757' },
  { name: 'ChatGPT (MCP)', category: 'Biz / Ent / Edu', planNote: 'Pro & Agency', monogram: 'GP', accent: '#10A37F' },
  { name: 'Cursor & Codex', category: 'mcp.ampliflow.in', planNote: 'Pro & Agency', monogram: '/>', accent: '#2F37D9' },
  { name: 'Zapier', category: 'Signed webhooks', planNote: 'Pro & Agency', monogram: 'Zp', accent: '#FF4F00' },
  { name: 'Make & n8n', category: 'Flow webhooks', planNote: 'Pro & Agency', monogram: 'Mk', accent: '#6D28D9' },
  { name: 'REST API & CSV', category: '/api/v1/leads', planNote: 'Pro & Agency', monogram: '{}', accent: '#171717' },
];

export const OPERATIONAL_GUARANTEES = [
  {
    value: '25 / day',
    label: 'Hard Invite Cap',
    detail: 'Same conservative safety cap on every plan, varied naturally day to day.',
  },
  {
    value: '61',
    label: 'Reviewed Templates',
    detail: 'Ready-made campaigns across 9 goals, with Launch Guard placeholder locks.',
  },
  {
    value: '6 Checks',
    label: 'Before Every Action',
    detail: 'Connection health, pause switch, reply status, hours, daily cap, random gap.',
  },
  {
    value: '24/7 Cloud',
    label: 'Zero Laptop Required',
    detail: 'Runs inside your configured working hours on Ampliflow cloud servers.',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  badgeTone?: 'brand' | 'violet';
  price: number;
  regularPrice?: number;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
  limits: {
    accounts: string;
    campaigns: string;
    leads: string;
    invitesPerDay: string;
    messagesPerDay: string;
    viewsPerDay: string;
    likesPerDay: string;
    analyticsHistory: string;
  };
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'standard',
    name: 'Standard',
    badge: 'Founding Price',
    badgeTone: 'violet',
    price: 19,
    regularPrice: 39,
    subtitle: 'Everything a solo operator needs for steady, account-safe LinkedIn pipeline.',
    ctaLabel: 'Start 7-day trial',
    ctaHref: AMPLIFLOW_URLS.signup,
    limits: {
      accounts: '1 LinkedIn account',
      campaigns: '5 active campaigns',
      leads: 'Up to 2,500 leads',
      invitesPerDay: '25 / day',
      messagesPerDay: '25 / day',
      viewsPerDay: '50 / day',
      likesPerDay: '15 / day',
      analyticsHistory: '30-day history',
    },
    features: [
      '1 LinkedIn account & 5 active campaigns',
      'Up to 2,500 leads stored',
      '25 invites & 25 messages/day safe caps',
      'Visual builder, 61 templates & A/B testing',
      'Unified inbox with AI conversation summaries',
      'Per-step analytics (30-day history)',
      'Full cloud safety engine & Slack reply alerts',
      'Email support & free onboarding setup call',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most Popular',
    badgeTone: 'brand',
    price: 39,
    regularPrice: 59,
    subtitle: 'Full AI campaign drafting, MCP assistant access, webhooks, and higher daily scale.',
    ctaLabel: 'Start 7-day trial',
    ctaHref: AMPLIFLOW_URLS.signup,
    highlighted: true,
    limits: {
      accounts: '1 LinkedIn account',
      campaigns: 'Unlimited active',
      leads: 'Up to 10,000 leads',
      invitesPerDay: '25 / day',
      messagesPerDay: '50 / day',
      viewsPerDay: '80 / day',
      likesPerDay: '30 / day',
      analyticsHistory: '90-day history',
    },
    features: [
      'Everything in Standard, plus:',
      'Unlimited active campaigns & up to 10,000 leads',
      '25 invites & 50 messages/day (80 profile views)',
      'AI campaign drafting from a single sentence',
      'AI assistants via MCP (Claude, ChatGPT, Cursor)',
      'Signed webhooks (Zapier, Make, n8n) & REST API',
      'CSV export, lead tags & 90-day analytics',
      'Up to 2 managers who can run your account',
    ],
  },
  {
    id: 'agency',
    name: 'Agency',
    price: 99,
    subtitle: 'Built for agencies and multi-rep teams managing separate client accounts safely.',
    ctaLabel: 'Start 7-day trial',
    ctaHref: AMPLIFLOW_URLS.signup,
    limits: {
      accounts: '2 seats included (+$39/seat)',
      campaigns: 'Unlimited active',
      leads: 'Up to 50,000 leads',
      invitesPerDay: '25 / day per seat',
      messagesPerDay: '80 / day per seat',
      viewsPerDay: '100 / day per seat',
      likesPerDay: '40 / day per seat',
      analyticsHistory: '1-year history',
    },
    features: [
      'Everything in Pro, plus:',
      '2 seats (2 LinkedIn accounts) included',
      'Unlimited teammates at +$39/mo per extra seat',
      'Up to 50,000 leads & 80 messages/day per seat',
      'Private limits, working hours & inbox per seat',
      '1-click workspace switching across accounts',
      'Automatic lead deduplication across the team',
      '1-year analytics history & 2 managers per seat',
    ],
  },
];

export interface ChangelogItem {
  title: string;
  date: string;
  category: string;
  href: string;
}

export const VERIFIED_CHANGELOG: ChangelogItem[] = [
  {
    title: 'Community templates, reviewed before they are listed',
    date: 'Dec 7, 2026',
    category: 'Templates',
    href: 'https://ampliflow.in/changelog#community-templates',
  },
  {
    title: 'A guided start for new accounts',
    date: 'Dec 7, 2026',
    category: 'Onboarding',
    href: 'https://ampliflow.in/changelog#guided-start',
  },
  {
    title: 'Template library: 61 templates for 9 goals',
    date: 'Dec 7, 2026',
    category: 'Templates',
    href: 'https://ampliflow.in/changelog#template-library',
  },
  {
    title: 'Answer every waiting reply from your AI assistant',
    date: 'Dec 6, 2026',
    category: 'MCP & AI',
    href: 'https://ampliflow.in/changelog#answer-replies-with-your-ai-assistant',
  },
  {
    title: 'Describe a campaign, get a full draft',
    date: 'Dec 5, 2026',
    category: 'AI Builder',
    href: 'https://ampliflow.in/changelog#ai-campaign-drafts',
  },
];

export interface SolutionUseCase {
  id: string;
  role: string;
  headline: string;
  description: string;
  metricBadge: string;
  href: string;
}

export const SOLUTION_USE_CASES: SolutionUseCase[] = [
  {
    id: 'founders',
    role: 'Founders',
    headline: 'Founder-led pipeline in ~90 minutes a week',
    description:
      'Win your first 100 customers without hiring an SDR. Describe who you want to reach, approve the AI draft, and let cloud outreach run inside your working hours.',
    metricBadge: 'Standard $19/mo founding',
    href: AMPLIFLOW_URLS.solutions.founders,
  },
  {
    id: 'sales',
    role: 'Sales Teams',
    headline: 'Steady, account-safe outreach on every rep seat',
    description:
      'Every rep brings their own LinkedIn account with private limits, shared visibility, and automatic lead deduplication so no prospect is contacted twice.',
    metricBadge: 'Cross-team deduplication',
    href: AMPLIFLOW_URLS.solutions.salesTeams,
  },
  {
    id: 'agencies',
    role: 'Agencies',
    headline: 'Every client isolated in one clean workspace',
    description:
      'Run each client on its own LinkedIn account with independent working hours, daily caps, and unified inbox — switch seats in a single click.',
    metricBadge: '2 seats included · $99/mo',
    href: AMPLIFLOW_URLS.solutions.agencies,
  },
  {
    id: 'recruiters',
    role: 'Recruiters',
    headline: 'Reach passive candidates without risking your profile',
    description:
      'Import Sales Navigator or LinkedIn searches up to 2,000 profiles/day, personalize follow-ups, and stop automatically the instant a candidate responds.',
    metricBadge: '25 invites/day hard cap',
    href: AMPLIFLOW_URLS.solutions.recruiters,
  },
  {
    id: 'creators',
    role: 'Creators',
    headline: 'Turn audience engagement into real conversations',
    description:
      'Follow up thoughtfully with leads and partners at a natural human pace while keeping every conversation organized with AI summaries.',
    metricBadge: '61 ready-made templates',
    href: AMPLIFLOW_URLS.solutions.creators,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const VERIFIED_FAQS: FaqItem[] = [
  {
    question: 'What is Ampliflow?',
    answer:
      'Ampliflow is LinkedIn outreach automation that runs in the cloud. You choose who to reach, pick or draft a sequence of profile visits, invites and messages, and Ampliflow sends it from your LinkedIn account at a human pace, inside daily limits, and stops for anyone who replies. Replies land in one inbox with an AI summary.',
  },
  {
    question: 'Will Ampliflow get my LinkedIn account restricted?',
    answer:
      'No tool can promise zero risk, and we will not pretend otherwise. Ampliflow is built to behave like a careful person: it sends only inside your working hours, leaves random gaps between actions, sends at most 25 connection requests a day, stops for anyone who replies and never opens a second conversation with someone you already messaged. The same safety engine runs on every plan.',
    linkLabel: 'Read how Ampliflow protects your account',
    linkHref: AMPLIFLOW_URLS.safety,
  },
  {
    question: 'How many connection requests can I send per day?',
    answer:
      'Up to 25 a day per LinkedIn account, on every plan, and Ampliflow varies the cap a little from day to day. Messages, profile views and likes scale with your plan: for example 25, 50 or 80 messages a day on Standard, Pro and Agency.',
  },
  {
    question: 'Do I need to keep my computer on?',
    answer:
      "No. Campaigns run on Ampliflow's servers, inside your working hours. You connect your LinkedIn account once, with the Ampliflow Chrome extension or a hosted sign-in, and nothing has to stay open.",
  },
  {
    question: 'Does Ampliflow work with Sales Navigator?',
    answer:
      'Yes. Paste a Sales Navigator people search or lead list URL as your audience, or a regular LinkedIn search. You can also build a search in Ampliflow, use your own network, upload a CSV or paste profile URLs. With Sales Navigator, Ampliflow can import up to 2,000 people a day.',
  },
  {
    question: 'Can I use Ampliflow from Claude or ChatGPT?',
    answer:
      'Yes, on Pro and Agency. Ampliflow has an MCP server at mcp.ampliflow.in. Connect it to Claude, ChatGPT, Cursor or another MCP app to check campaigns, triage replies, draft answers and set up campaigns in plain language. Sending and launching need a separate permission.',
    linkLabel: 'Explore AI assistants',
    linkHref: AMPLIFLOW_URLS.ai,
  },
  {
    question: 'What happens when someone replies?',
    answer:
      'Their sequence stops right away, so they never get an automatic follow-up after answering. The conversation appears in your inbox, and once there is some back and forth, an AI summary shows where it stands with a suggested next step.',
  },
  {
    question: 'How long does it take to set up Ampliflow?',
    answer:
      'A few minutes. Sign up with Google or an email code, answer two quick questions, connect LinkedIn with the Chrome extension or your LinkedIn sign-in, and Ampliflow drafts a first campaign from your LinkedIn headline and goal. You review it, add your leads and launch.',
    linkLabel: 'View getting started docs',
    linkHref: AMPLIFLOW_URLS.docs,
  },
  {
    question: 'How much does Ampliflow cost?',
    answer:
      'Standard is $19 a month and Pro is $39 a month at founding prices, locked for as long as you stay subscribed (regular prices are $39 and $59). Agency is $99 a month and includes you and one teammate. Every plan starts with a 7-day free trial.',
    linkLabel: 'See full pricing details',
    linkHref: AMPLIFLOW_URLS.pricing,
  },
];
