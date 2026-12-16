export const profile = {
  name: 'Ikram Ul Haq',
  monogram: 'IUH.',
  location: 'Brighton, UK',
  role: 'Product Owner / Business Analyst',
  positioning:
    'Product Owner and Business Analyst with Data Analytics and AI/ML capability',
  specialisms: ['FinTech', 'Payments', 'Digital Products', 'Applied Analytics'],
  email: 'ikramulhaqse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ikram-ul-haq-3a9113135/',
  github: 'https://github.com/Ikram-Awan',
} as const

export const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'case-studies', label: 'Case Studies', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
] as const

export type NavSectionId = (typeof navLinks)[number]['id']

export const impactMetrics = [
  {
    value: '6 mo',
    label: 'MVP launched within six months',
    context: 'Founding product team · Torque 360',
  },
  {
    value: '+25%',
    label: 'Increase in feature adoption',
    context: 'Three major feature releases · Torque 360',
  },
  {
    value: '100+',
    label: 'Business and functional requirements documented',
    context: 'FinTech mobile products · Orcalo Holdings',
  },
  {
    value: '−25%',
    label: 'Reduction in manual operational effort',
    context: 'Workflow and automation improvements · Orcalo Holdings',
  },
] as const

export const aboutPrinciples = [
  {
    step: 'Discover',
    title: 'Frame the right problem',
    description:
      'Elicit stakeholder, customer and regulatory needs through workshops, process mapping and structured analysis before committing to solutions.',
  },
  {
    step: 'Align',
    title: 'Make requirements unambiguous',
    description:
      'Translate business and regulatory needs into clear user stories, acceptance criteria, SRS/FRS specifications and prioritised backlogs.',
  },
  {
    step: 'Deliver',
    title: 'Ship and learn with evidence',
    description:
      'Coordinate engineering, UX, QA, operations and compliance through sprint execution and releases, using data and OKRs to guide iteration.',
  },
] as const

export interface ExperienceRole {
  company: string
  title: string
  period: string
  startDate: string
  endDate: string
  summary: string
  highlights: string[]
  focus: string[]
}

export const experience: ExperienceRole[] = [
  {
    company: 'Payactiv SDS-IT',
    title: 'Business Analyst / Product Owner',
    period: 'May 2024 – May 2025',
    startDate: '2024-05',
    endDate: '2025-05',
    summary:
      'End-to-end product ownership and business analysis for regulated payment and money-movement initiatives, including Visa+ integration.',
    highlights: [
      'Led end-to-end delivery of Visa+ payment integration initiatives.',
      'Coordinated Visa, product, engineering, operations and compliance through planning, testing, deployment and post-launch support.',
      'Owned and prioritised payment and money-movement product backlogs.',
      'Translated business and regulatory requirements into actionable user stories and sprint deliverables.',
      'Coordinated API integrations, engineering releases, testing and deployment activities.',
    ],
    focus: ['Visa+ Integration', 'Payments', 'Regulatory Requirements', 'Backlog Ownership'],
  },
  {
    company: 'Orcalo Holdings',
    title: 'Senior Business Analyst',
    period: 'September 2022 – May 2024',
    startDate: '2022-09',
    endDate: '2024-05',
    summary:
      'Product Owner for FinTech mobile applications, taking requirements from discovery through deployment while improving operational efficiency.',
    highlights: [
      'Served as Product Owner for FinTech mobile applications.',
      'Led requirements from discovery through deployment, including backlog prioritisation and sprint execution.',
      'Elicited, analysed and documented 100+ business and functional requirements.',
      'Identified workflow and automation opportunities that reduced manual operational effort by 25%.',
    ],
    focus: ['FinTech Mobile', 'Product Ownership', 'Process Automation', 'Requirements'],
  },
  {
    company: 'Torque 360',
    title: 'Associate Product Manager / Business Analyst',
    period: 'June 2021 – September 2022',
    startDate: '2021-06',
    endDate: '2022-09',
    summary:
      'Founding team member contributing to product strategy, customer discovery, MVP launch and measurable feature growth.',
    highlights: [
      'Contributed to product strategy, customer discovery and MVP delivery as a founding team member.',
      'Helped launch the company’s MVP within six months.',
      'Delivered three major product features contributing to a 25% increase in feature adoption.',
      'Reduced redesign cycles by 25% through stronger UX and business-requirement alignment.',
      'Documented FRS/SRS requirements, reducing scope changes by 40%.',
      'Partnered with product, engineering, QA, design and support teams, contributing to 35% faster bug resolution and achievement of 90% of targeted OKRs.',
    ],
    focus: ['MVP Delivery', 'Customer Discovery', 'UX Alignment', 'OKRs'],
  },
  {
    company: 'NetRoots Technologies LLC',
    title: 'Business Analyst',
    period: 'September 2020 – May 2021',
    startDate: '2020-09',
    endDate: '2021-05',
    summary:
      'Business and system requirements analysis, process improvement and implementation support across stakeholder teams.',
    highlights: [
      'Gathered and documented business and system requirements.',
      'Conducted business-process analysis and translated stakeholder needs into solution requirements.',
      'Supported testing, implementation and system-enhancement recommendations.',
    ],
    focus: ['Process Analysis', 'System Requirements', 'Implementation Support'],
  },
]

export interface CaseStudy {
  id: string
  number: string
  title: string
  category: string
  context: string
  summary: string
  outcomeBadge: string
  problem: string
  role: string
  actions: string[]
  outcomes: string[]
  tags: string[]
  link?: {
    href: string
    label: string
  }
  note?: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'visa-plus',
    number: '01',
    title: 'Visa+ Payment Integration',
    category: 'Regulated Payments',
    context: 'Payactiv SDS-IT · May 2024 – May 2025',
    summary:
      'Coordinating a regulated payment-network integration from requirements and API alignment through release and post-launch support.',
    outcomeBadge: 'End-to-end Visa+ delivery',
    problem:
      'Delivering Visa+ money-movement capabilities required aligning payment-network specifications, regulatory obligations, API dependencies and internal operational readiness across multiple external and internal stakeholders.',
    role:
      'Business Analyst / Product Owner owning the payment and money-movement backlog, translating business and regulatory requirements into sprint-ready user stories, and coordinating delivery across teams.',
    actions: [
      'Owned and prioritised the payment and money-movement product backlog in line with integration milestones and regulatory needs.',
      'Translated Visa+ business and regulatory requirements into actionable user stories and sprint deliverables for engineering.',
      'Coordinated Visa, product, engineering, operations and compliance stakeholders through planning, testing and deployment.',
      'Aligned API integration activities, engineering release schedules, QA testing and post-launch support readiness.',
    ],
    outcomes: [
      'Led end-to-end delivery of Visa+ payment integration initiatives from planning through deployment and post-launch support.',
      'Established clear, prioritised requirements that kept engineering, compliance and operations aligned throughout the release cycle.',
      'Supported coordinated API integration, release testing and deployment activities across internal and external partners.',
    ],
    tags: ['Visa+', 'API Integration', 'Regulatory Compliance', 'Backlog Prioritisation', 'Release Coordination'],
    note: 'Outcome summary reflects verified delivery scope; no unverified commercial metrics are claimed.',
  },
  {
    id: 'fintech-mobile',
    number: '02',
    title: 'FinTech Mobile Product Ownership',
    category: 'Digital Product Delivery',
    context: 'Orcalo Holdings · September 2022 – May 2024',
    summary:
      'Taking FinTech mobile applications from discovery to deployment with structured requirements and workflow automation.',
    outcomeBadge: '100+ requirements · −25% manual effort',
    problem:
      'FinTech mobile products needed disciplined discovery-to-deployment ownership, clear business and functional requirements, and better alignment between user-facing features and internal operational workflows.',
    role:
      'Senior Business Analyst serving as Product Owner for FinTech mobile applications, leading requirements, backlog prioritisation and sprint execution while identifying operational improvement opportunities.',
    actions: [
      'Led product requirements from discovery through deployment, prioritising the backlog and supporting sprint execution.',
      'Elicited, analysed and documented 100+ business and functional requirements across mobile product workflows.',
      'Mapped existing operational processes to identify bottlenecks, manual handoffs and workflow gaps.',
      'Specified workflow and automation improvements and worked with delivery teams to implement them.',
    ],
    outcomes: [
      'Documented 100+ business and functional requirements to guide mobile product delivery.',
      'Reduced manual operational effort by 25% through targeted workflow and automation opportunities.',
      'Maintained a clear line of sight from stakeholder needs to deployed mobile product increments.',
    ],
    tags: ['FinTech', 'Mobile Apps', 'Requirements Elicitation', 'Workflow Analysis', 'Automation'],
  },
  {
    id: 'mvp-growth',
    number: '03',
    title: 'Six-Month MVP and Feature Growth',
    category: '0-to-1 Product & SaaS',
    context: 'Torque 360 · June 2021 – September 2022',
    summary:
      'Launching an MVP as a founding team member, then driving adoption and delivery efficiency through clearer requirements and UX alignment.',
    outcomeBadge: '6-month MVP · +25% adoption',
    problem:
      'As an early-stage venture, Torque 360 needed to validate its product direction, launch an initial MVP quickly, and grow feature adoption without letting scope churn and rework slow the team down.',
    role:
      'Associate Product Manager / Business Analyst and founding team member contributing to product strategy, customer discovery, requirements definition and cross-functional delivery.',
    actions: [
      'Contributed to product strategy and customer discovery to shape MVP scope and prioritise high-value capabilities.',
      'Delivered three major product features from requirements through release with product, engineering, QA, design and support.',
      'Strengthened UX and business-requirement alignment ahead of build to reduce late-stage redesign work.',
      'Documented FRS/SRS specifications and partnered across engineering, QA and support to improve defect resolution and OKR tracking.',
    ],
    outcomes: [
      'Helped launch the company’s MVP within six months.',
      'Delivered three major product features contributing to a 25% increase in feature adoption.',
      'Reduced redesign cycles by 25% and scope changes by 40% through stronger UX alignment and FRS/SRS documentation.',
      'Contributed to 35% faster bug resolution and achievement of 90% of targeted OKRs.',
    ],
    tags: ['Customer Discovery', 'MVP Strategy', 'FRS / SRS', 'Feature Adoption', 'OKRs'],
  },
  {
    id: 'bnpl-predictor',
    number: '04',
    title: 'BNPL Vulnerability Predictor',
    category: 'Academic / Applied Analytics',
    context: 'MSc Data Analytics Dissertation · University of Brighton · 2025 – 2026',
    summary:
      'Applied data analytics and machine learning to explore vulnerability and credit risk in Buy Now Pay Later contexts.',
    outcomeBadge: 'MSc Dissertation · F1 54.44%',
    problem:
      'With UK FCA regulation of Buy Now Pay Later emerging, lenders need to understand customer default vulnerability while avoiding misleading model evaluations caused by class imbalance, synthetic resampling artefacts and data leakage.',
    role:
      'Independent postgraduate researcher applying predictive analytics, machine learning and responsible evaluation practices to a credit-risk proxy dataset, translating technical findings for both academic and product audiences.',
    actions: [
      'Built a leak-free Python pipeline on the UCI Default of Credit Card Clients dataset (30,000 records used as a proxy for BNPL behaviour, as no public UK BNPL dataset exists).',
      'Engineered behavioural and payment features (24 to 51) and compared seven model families across three class-imbalance techniques (21 configurations).',
      'Developed a stacking ensemble combining LSTM temporal modelling with XGBoost, LightGBM and CatBoost and a logistic-regression meta-learner.',
      'Evaluated models on a sealed test set using F1-score, bootstrap confidence intervals and cost-benefit analysis, and built a Streamlit prototype to explore affordability and decision explainability.',
    ],
    outcomes: [
      'Achieved 54.44% F1 on the minority default class under strict leak-free evaluation, exceeding published benchmarks on the dataset.',
      'Demonstrated that preprocessing order and threshold tuning had greater impact on minority-class F1 than model architecture alone, and that SMOTE, SMOTE-ENN and CTGAN degraded honest performance.',
      'Strengthened practical predictive-analytics, research and technical-communication skills directly applicable to data-informed product decisions.',
    ],
    tags: ['Python', 'Predictive Analytics', 'Machine Learning', 'Credit-Risk Analytics', 'Model Evaluation'],
    link: {
      href: 'https://github.com/Ikram-Awan/BNPL-Vulnerability-Predictor',
      label: 'View BNPL Vulnerability Predictor on GitHub',
    },
    note: 'Academic and applied analytics project. The UCI credit dataset is used as a research proxy; the Streamlit app is a dissertation prototype, not a production banking system or commercial AI deployment.',
  },
]

export const skillGroups = [
  {
    title: 'Product Ownership',
    description: 'Setting direction, prioritising value and guiding products from discovery to release.',
    skills: [
      'Product discovery',
      'Product strategy',
      'Backlog prioritisation',
      'User stories',
      'Acceptance criteria',
      'MVP delivery',
      'Release coordination',
      'Product performance analysis',
    ],
  },
  {
    title: 'Business Analysis',
    description: 'Structuring ambiguity into clear, traceable and testable specifications.',
    skills: [
      'Requirements elicitation',
      'Stakeholder workshops',
      'Business and functional requirements',
      'SRS / FRS',
      'Process mapping',
      'Workflow analysis',
      'Requirements traceability',
    ],
  },
  {
    title: 'Analytics and AI/ML',
    description: 'Applied analytical thinking from an MSc in Data Analytics and applied projects.',
    skills: [
      'Python',
      'Data analytics',
      'Predictive analytics',
      'Applied machine-learning use cases',
      'Credit-risk analytics',
      'OKRs',
      'Data-informed recommendations',
    ],
  },
  {
    title: 'Delivery and Tools',
    description: 'Keeping cross-functional teams aligned, unblocked and focused on outcomes.',
    skills: [
      'Scrum',
      'Agile delivery',
      'Sprint execution',
      'Engineering and QA coordination',
      'Jira',
      'Confluence',
    ],
  },
] as const

export const education = [
  {
    degree: 'MSc Data Analytics',
    institution: 'University of Brighton',
    location: 'Brighton, UK',
    period: 'January 2025 – May 2026',
    startDate: '2025-01',
    endDate: '2026-05',
    detail:
      'Postgraduate study in data analytics, statistical modelling, machine learning and research methods, including an applied dissertation on BNPL credit-risk vulnerability.',
  },
  {
    degree: 'BS Software Engineering',
    institution: 'Lahore Garrison University',
    location: 'Lahore, Pakistan',
    period: '2016 – 2020',
    startDate: '2016',
    endDate: '2020',
    detail:
      'Undergraduate foundation in software engineering, system design, programming and the software development lifecycle — supporting effective collaboration with engineering teams.',
  },
] as const

export const professionalDevelopment = [
  {
    name: 'Scrum Fundamentals Certified (SFC)',
    area: 'Agile & Scrum',
  },
  {
    name: 'Requirements Elicitation and Analysis',
    area: 'Business Analysis',
  },
  {
    name: 'Business Analysis Foundations',
    area: 'Business Analysis',
  },
  {
    name: 'Business Analysis: Business Benefits Realization',
    area: 'Value & Outcomes',
  },
  {
    name: 'SAS Programming 1: Essentials',
    area: 'Data & Analytics',
  },
] as const
