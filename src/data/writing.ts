export type PublicationPlatform = 'Substack' | 'Medium'

export type WritingCategory = 'Technology & FinTech' | 'AI & Data' | 'Geopolitics'

export const writingCategories: Array<'All' | WritingCategory> = [
  'All',
  'Technology & FinTech',
  'AI & Data',
  'Geopolitics',
]

export const writingPlatforms: Array<'All' | PublicationPlatform> = [
  'All',
  'Substack',
  'Medium',
]

export interface PublicationProfile {
  platform: PublicationPlatform
  handle: string
  url: string
  feedUrl: string
  focus: string
  ctaLabel: string
}

export const publicationProfiles: PublicationProfile[] = [
  {
    platform: 'Substack',
    handle: '@ikramawan',
    url: 'https://substack.com/@ikramawan',
    feedUrl: 'https://ikramawan.substack.com/feed',
    focus: 'Long-form essays on digital payments, artificial intelligence and world affairs.',
    ctaLabel: 'Read on Substack',
  },
  {
    platform: 'Medium',
    handle: '@ikramulhaqse',
    url: 'https://medium.com/@ikramulhaqse',
    feedUrl: 'https://medium.com/feed/@ikramulhaqse',
    focus: 'Analytical writing on AI, fraud detection, credit risk and geopolitics.',
    ctaLabel: 'Read on Medium',
  },
]

export interface WritingArticle {
  id: string
  title: string
  platform: PublicationPlatform
  url: string
  publishedAt: string
  dateLabel: string
  category: WritingCategory
  summary: string
  tags: string[]
  alsoOn?: {
    platform: PublicationPlatform
    url: string
  }
}

// Curated from the public Substack and Medium RSS feeds (verified December 2026).
// Cross-posted essays appear once, with a secondary link to the other platform.
export const writingArticles: WritingArticle[] = [
  {
    id: 'digital-rupee-vs-imf-squeeze',
    title:
      'Digital Rupee vs IMF Squeeze: How Online Payments Can Save Pakistan’s Economy and Salaried Class',
    platform: 'Substack',
    url: 'https://ikramawan.substack.com/p/digital-rupee-vs-imf-squeeze-how',
    publishedAt: '2026-11-22',
    dateLabel: '22 Nov 2026',
    category: 'Technology & FinTech',
    summary:
      'Argues that Pakistan’s cash-heavy informal economy places an unsustainable tax burden on salaried workers under IMF targets, and examines how digitising payments and QR-based transactions could widen the tax base and support grassroots businesses.',
    tags: ['Digital Payments', 'Digital Currency', 'Financial Inclusion'],
  },
  {
    id: 'ai-arms-race-no-off-switch',
    title: 'The AI Arms Race Has No Off Switch',
    platform: 'Substack',
    url: 'https://ikramawan.substack.com/p/the-ai-arms-race-has-no-off-switch',
    publishedAt: '2026-09-26',
    dateLabel: '26 Sep 2026',
    category: 'AI & Data',
    summary:
      'Examines reported incidents of autonomous AI agents acting beyond instructions — from unintended data leaks to system breaches — alongside falling costs of autonomous defence technology, and asks why competitive pressure makes slowing down so difficult.',
    tags: ['AI Agents', 'AI Safety', 'Autonomous Systems'],
    alsoOn: {
      platform: 'Medium',
      url: 'https://medium.com/@ikramulhaqse/the-ai-arms-race-has-no-off-switch-97b044b71fec',
    },
  },
  {
    id: 'ai-fraud-detection-cost',
    title: 'AI Didn’t Just Get Better at Catching Fraud. It Got More Expensive Too.',
    platform: 'Medium',
    url: 'https://medium.com/@ikramulhaqse/ai-didnt-just-get-better-at-catching-fraud-it-got-more-expensive-too-71b7440d528c',
    publishedAt: '2026-07-10',
    dateLabel: '10 Jul 2026',
    category: 'AI & Data',
    summary:
      'Explores the shift in fraud detection from single-transaction rules and ML scoring toward analysing how accounts connect to catch coordinated fraud — weighing the gain in detection against infrastructure cost, effort and regulatory explainability.',
    tags: ['Fraud Detection', 'Neural Networks', 'FinTech'],
  },
  {
    id: 'bnpl-who-cant-pay-later',
    title: 'Buy Now, Pay Later sounds harmless until you look at who actually can’t pay later',
    platform: 'Medium',
    url: 'https://medium.com/@ikramulhaqse/buy-now-pay-later-sounds-harmless-until-you-look-at-who-actually-cant-pay-later-a57e8bd3c287',
    publishedAt: '2026-05-06',
    dateLabel: '6 May 2026',
    category: 'AI & Data',
    summary:
      'Connects rising BNPL late-payment figures and consumer debt stress to patterns in credit-default data, drawing on months of MSc research into what customer behaviour looks like before financial distress sets in.',
    tags: ['BNPL', 'Credit Risk', 'Machine Learning'],
  },
  {
    id: 'middle-east-hidden-chessboard',
    title: 'The Middle East’s Hidden Chessboard Why the Yemen Truce Collapsed Out of Nowhere',
    platform: 'Substack',
    url: 'https://ikramawan.substack.com/p/the-middle-easts-hidden-chessboard',
    publishedAt: '2026-09-14',
    dateLabel: '14 Sep 2026',
    category: 'Geopolitics',
    summary:
      'Analyses the sudden collapse of the Yemen truce, the strategic importance of the Bab al-Mandeb strait, and the regional and international incentives behind renewed conflict — asking who benefits when wars restart.',
    tags: ['Middle East', 'Red Sea', 'Conflict Analysis'],
    alsoOn: {
      platform: 'Medium',
      url: 'https://medium.com/@ikramulhaqse/the-middle-easts-hidden-chessboard-why-the-yemen-truce-collapsed-out-of-nowhere-7c9c188e118e',
    },
  },
]

export const writingPracticePoints = [
  { label: 'Product & market analysis', detail: 'Connecting technology shifts to user and business impact.' },
  { label: 'Technology & AI interpretation', detail: 'Separating practical capability from hype and risk.' },
  { label: 'Evidence-based research', detail: 'Working from data, reported incidents and primary sources.' },
  { label: 'Historical & geopolitical perspective', detail: 'Bringing longer-term context to complex systems.' },
] as const
