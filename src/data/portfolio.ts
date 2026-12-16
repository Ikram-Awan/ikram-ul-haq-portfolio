export const profile = {
  name: 'Ikram Ul Haq',
  monogram: 'IUH.',
  location: 'Brighton, UK',
  role: 'Product Owner / Business Analyst',
  positioning:
    'Product Owner and Business Analyst with Data Analytics and AI/ML capability',
  specialisms: ['FinTech', 'Payments', 'Digital Products', 'Applied Analytics'],
  heroSummary:
    'Product Owner and Business Analyst working across FinTech products, payment APIs and applied machine learning—translating complex requirements into delivered products and measurable outcomes.',
  technicalCapabilities: [
    'Payment APIs',
    'Python',
    'Predictive Analytics',
    'Model Evaluation',
    'Agile Delivery',
  ],
  email: 'ikramulhaqse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ikram-ul-haq-3a9113135/',
  github: 'https://github.com/Ikram-Awan',
  siteUrl: 'https://ikram-ul-haq-portfolio.vercel.app',
} as const

export const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'engineering', label: 'Engineering', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'case-studies', label: 'Case Studies', index: '04' },
  { id: 'writing', label: 'Writing', index: '05' },
  { id: 'skills', label: 'Skills', index: '06' },
  { id: 'education', label: 'Education', index: '07' },
  { id: 'contact', label: 'Contact', index: '08' },
] as const

export type NavSectionId = (typeof navLinks)[number]['id']

export const journeyStages = [
  {
    id: 'discover',
    label: 'Discover',
    target: 'top',
    index: '01',
    summary: 'Frame the product challenge and surface stakeholder, customer and regulatory needs.',
  },
  {
    id: 'define',
    label: 'Define',
    target: 'about',
    index: '02',
    summary: 'Turn ambiguity into clear positioning, scope and structured requirements.',
  },
  {
    id: 'align',
    label: 'Align',
    target: 'engineering',
    index: '03',
    summary: 'Coordinate APIs, system behaviour and acceptance criteria with engineering and QA.',
  },
  {
    id: 'build',
    label: 'Build',
    target: 'experience',
    index: '04',
    summary: 'Own prioritised backlogs and guide sprint execution across cross-functional teams.',
  },
  {
    id: 'validate',
    label: 'Validate',
    target: 'case-studies',
    index: '05',
    summary: 'Verify behaviour through QA coordination, traceability and leak-free model evaluation.',
  },
  {
    id: 'release',
    label: 'Release',
    target: 'outcomes',
    index: '06',
    summary: 'Coordinate releases and operational readiness against verified delivery outcomes.',
  },
  {
    id: 'learn',
    label: 'Learn',
    target: 'writing',
    index: '07',
    summary: 'Deepen product thinking through research, published analysis and reflection.',
  },
] as const

export type JourneyStageId = (typeof journeyStages)[number]['id']

export const impactMetrics = [
  {
    value: '6 mo',
    label: 'MVP launched within six months',
    employer: 'Torque 360',
    role: 'Associate Product Manager / Business Analyst · Founding team',
    detail:
      'Contributed to customer discovery, MVP scoping and prioritised requirements that helped the founding team take the product from concept to launch within six months.',
  },
  {
    value: '+25%',
    label: 'Increase in feature adoption',
    employer: 'Torque 360',
    role: 'Associate Product Manager / Business Analyst',
    detail:
      'Delivered three major product features with stronger UX and business-requirement alignment, contributing to a 25% increase in feature adoption.',
  },
  {
    value: '100+',
    label: 'Business and functional requirements documented',
    employer: 'Orcalo Holdings',
    role: 'Senior Business Analyst · Product Owner, FinTech mobile apps',
    detail:
      'Elicited, analysed and documented 100+ business and functional requirements across FinTech mobile applications from discovery through deployment.',
  },
  {
    value: '−25%',
    label: 'Reduction in manual operational effort',
    employer: 'Orcalo Holdings',
    role: 'Senior Business Analyst',
    detail:
      'Mapped operational workflows and identified automation opportunities that reduced manual operational effort by 25%.',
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

export const SANITIZED_ARTIFACT_NOTICE =
  'Illustrative, sanitized examples created to demonstrate my documentation approach; not confidential client documentation.'

export const VISA_FLOW_NOTICE =
  'Simplified, sanitized delivery flow. No proprietary Visa specifications, endpoints or confidential information are shown.'

export interface EngineeringStage {
  id: string
  title: string
  artifactLabel: string
  summary: string
  contribution: string
  artifact:
    | {
        kind: 'dependency-map'
        nodes: Array<{ id: string; label: string; sublabel: string; x: number; y: number; role: 'ba' | 'team' | 'external' }>
        links: Array<{ from: string; to: string; label: string }>
        notes: string[]
      }
    | {
        kind: 'behaviour-spec'
        rows: Array<{ aspect: string; specification: string }>
      }
    | {
        kind: 'acceptance-scenarios'
        scenarios: Array<{ title: string; type: 'Happy path' | 'Validation / failure'; given: string; when: string; then: string }>
      }
    | {
        kind: 'validation-checklist'
        items: Array<{ check: string; detail: string; status: 'Confirmed' | 'Tracked' | 'In review' }>
      }
    | {
        kind: 'release-loop'
        steps: Array<{ label: string; detail: string }>
      }
}

export const engineeringStages: EngineeringStage[] = [
  {
    id: 'api-dependencies',
    title: 'API Dependency Coordination',
    artifactLabel: 'Simplified dependency map',
    summary:
      'Making integration dependencies visible early so product, engineering, QA and external partners plan against the same sequence.',
    contribution:
      'As Product Owner / Business Analyst, I map upstream and downstream dependencies, clarify expected system behaviour and track integration questions so engineering is not blocked mid-sprint.',
    artifact: {
      kind: 'dependency-map',
      nodes: [
        { id: 'product', label: 'Product & BA', sublabel: 'Scope, rules & priorities', x: 50, y: 24, role: 'ba' },
        { id: 'eng', label: 'Engineering', sublabel: 'Services & integration', x: 50, y: 52, role: 'team' },
        { id: 'partner', label: 'External API Partner', sublabel: 'Sandbox & specs', x: 16, y: 52, role: 'external' },
        { id: 'qa', label: 'QA & Operations', sublabel: 'Test data & readiness', x: 84, y: 52, role: 'team' },
        { id: 'release', label: 'Release & Support', sublabel: 'Deployment & monitoring', x: 50, y: 82, role: 'team' },
      ],
      links: [
        { from: 'product', to: 'eng', label: 'Prioritised stories' },
        { from: 'partner', to: 'eng', label: 'Integration contract' },
        { from: 'eng', to: 'qa', label: 'Build & test scenarios' },
        { from: 'qa', to: 'release', label: 'Validation sign-off' },
      ],
      notes: [
        'Confirm sandbox access, test data and partner contacts before sprint commitment.',
        'Track external dependencies explicitly on the backlog with owners and target dates.',
      ],
    },
  },
  {
    id: 'system-behaviour',
    title: 'Technical Requirements & System Behaviour',
    artifactLabel: 'Behaviour specification',
    summary:
      'Converting business intent into explicit triggers, rules and system responses that engineers can implement without guesswork.',
    contribution:
      'I write behaviour-focused specifications alongside user stories, calling out preconditions, business rules, error states and audit expectations in plain, testable language.',
    artifact: {
      kind: 'behaviour-spec',
      rows: [
        { aspect: 'Trigger', specification: 'Customer confirms a scheduled payment or repayment instruction.' },
        { aspect: 'Preconditions', specification: 'User is authenticated; instruction is in Draft or Pending status.' },
        { aspect: 'Business rule', specification: 'Amount must be greater than zero and within the customer’s available limit.' },
        { aspect: 'Success behaviour', specification: 'Persist instruction, return a confirmation reference and update status to Scheduled.' },
        { aspect: 'Failure behaviour', specification: 'Reject invalid or over-limit amounts without persisting; show a clear, actionable error.' },
        { aspect: 'Audit & support', specification: 'Record timestamp, status transition and correlation reference for support tracing.' },
      ],
    },
  },
  {
    id: 'acceptance-criteria',
    title: 'Acceptance Criteria & Edge Cases',
    artifactLabel: 'Given / When / Then scenarios',
    summary:
      'Defining normal behaviour and realistic failure or validation paths before development starts.',
    contribution:
      'I collaborate with QA and engineering to cover both the expected path and boundary conditions, reducing ambiguous tickets, rework and late-cycle defects.',
    artifact: {
      kind: 'acceptance-scenarios',
      scenarios: [
        {
          title: 'Valid scheduled instruction',
          type: 'Happy path',
          given: 'an authenticated customer with an available limit of £500 and a valid Draft instruction for £120',
          when: 'the customer confirms the instruction',
          then: 'the system schedules the £120 instruction, returns a unique confirmation reference and displays the updated Scheduled status',
        },
        {
          title: 'Amount exceeds available limit',
          type: 'Validation / failure',
          given: 'an authenticated customer with an available limit of £100 and a Draft instruction for £150',
          when: 'the customer attempts to confirm the instruction',
          then: 'the system rejects the request with a clear limit-exceeded message, keeps the instruction in Draft and creates no scheduled transaction',
        },
      ],
    },
  },
  {
    id: 'qa-alignment',
    title: 'Engineering & QA Alignment',
    artifactLabel: 'Requirements-validation checklist',
    summary:
      'A shared readiness check before sprint commitment and before release sign-off.',
    contribution:
      'I use structured validation checklists in refinement and QA handoffs to confirm shared understanding, surface open dependencies and keep requirements traceable to tests.',
    artifact: {
      kind: 'validation-checklist',
      items: [
        { check: 'Requirement clarified', detail: 'Business goal, scope boundaries and regulatory constraints agreed with stakeholders.', status: 'Confirmed' },
        { check: 'Technical feasibility reviewed', detail: 'Engineering has reviewed integration touchpoints, data needs and known constraints.', status: 'Confirmed' },
        { check: 'Acceptance criteria testable', detail: 'Happy path, validation errors and boundary cases expressed in observable terms.', status: 'Confirmed' },
        { check: 'QA scenarios mapped', detail: 'Test cases and test data requirements linked back to each acceptance criterion.', status: 'In review' },
        { check: 'Open dependencies tracked', detail: 'External API, design or compliance dependencies logged with owners and due dates.', status: 'Tracked' },
      ],
    },
  },
  {
    id: 'release-coordination',
    title: 'Release & Post-Launch Coordination',
    artifactLabel: 'Release-readiness loop',
    summary:
      'Coordinating the final mile of delivery and feeding post-launch evidence back into the backlog.',
    contribution:
      'I coordinate release readiness across engineering, QA, operations and support, communicate status clearly and follow up after launch so issues and insights inform the next iteration.',
    artifact: {
      kind: 'release-loop',
      steps: [
        { label: 'Dependency check', detail: 'Confirm QA sign-off, partner readiness, rollback plan and open risks.' },
        { label: 'Stakeholder communication', detail: 'Share release scope, timing and support notes with internal and external teams.' },
        { label: 'Deployment support', detail: 'Be available during release windows to clarify behaviour and triage questions.' },
        { label: 'Post-launch follow-up', detail: 'Review operational feedback, adoption signals and defects; feed learnings into the backlog.' },
      ],
    },
  },
]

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

export type CaseCategory = 'Product Delivery' | 'Technical BA' | 'Applied ML'

export const caseCategories: Array<'All' | CaseCategory> = [
  'All',
  'Product Delivery',
  'Technical BA',
  'Applied ML',
]

export interface VisaFlowStage {
  label: string
  contribution: string
}

export interface MlPipelineStage {
  label: string
  detail: string
  points: string[]
}

export interface ModelComparisonRow {
  model: string
  f1: number
  auc: number | null
  note?: string
  invalid?: boolean
  highlight?: boolean
}

export interface SampleStory {
  id: string
  title: string
  priority: 'High' | 'Medium' | 'Low'
  estimate: string
  userStory: string
  acceptanceCriteria: string[]
  checklist: Array<{ label: string; done: boolean }>
}

export interface ProcessFlowNode {
  label: string
  sublabel: string
}

export interface CaseStudy {
  id: string
  number: string
  title: string
  category: CaseCategory
  context: string
  problem: string
  keyActions: string[]
  primaryOutcome: string
  outcomeBadge: string
  tags: string[]
  technicalApproach: string[]
  visaFlow?: VisaFlowStage[]
  mlPipeline?: MlPipelineStage[]
  modelComparison?: ModelComparisonRow[]
  sampleStory?: SampleStory
  processFlow?: ProcessFlowNode[]
  outcomes: string[]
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
    category: 'Product Delivery',
    context: 'Payactiv SDS-IT · May 2024 – May 2025',
    problem:
      'Delivering Visa+ money-movement capabilities required aligning payment-network specifications, regulatory obligations, API dependencies and operational readiness across internal and external stakeholders.',
    keyActions: [
      'Owned and prioritised the payment and money-movement backlog against integration and regulatory milestones.',
      'Translated business and regulatory requirements into sprint-ready user stories for engineering.',
      'Coordinated Visa, product, engineering, operations and compliance through API alignment, testing, release and post-launch support.',
    ],
    primaryOutcome:
      'Led end-to-end delivery of Visa+ payment integration initiatives from planning through deployment and post-launch support.',
    outcomeBadge: 'End-to-end Visa+ delivery',
    tags: ['Visa+', 'Payment APIs', 'Regulatory Requirements', 'Backlog Ownership', 'Release Coordination'],
    technicalApproach: [
      'Mapped integration touchpoints and external dependencies before sprint commitment so engineering, QA and compliance worked from a shared sequence.',
      'Kept requirements traceable from regulatory and business obligations to user stories, test scenarios and release checks.',
      'Coordinated cross-team release windows and post-launch support readiness without exposing proprietary network specifications.',
    ],
    visaFlow: [
      {
        label: 'Business Requirement',
        contribution:
          'Clarifying money-movement needs, regulatory obligations and stakeholder priorities.',
      },
      {
        label: 'API Alignment',
        contribution:
          'Coordinating integration dependencies and translating expected system behaviour into delivery requirements.',
      },
      {
        label: 'User Stories',
        contribution:
          'Converting business and regulatory requirements into prioritised, sprint-ready stories.',
      },
      {
        label: 'QA Validation',
        contribution:
          'Supporting requirement validation, testing coordination and resolution of delivery questions.',
      },
      {
        label: 'Release',
        contribution:
          'Coordinating engineering releases, dependencies and stakeholder communications.',
      },
      {
        label: 'Post-Launch Support',
        contribution:
          'Supporting operational readiness, stakeholder alignment and post-launch delivery activities.',
      },
    ],
    outcomes: [
      'Led end-to-end delivery of Visa+ payment integration initiatives from planning through deployment and post-launch support.',
      'Established clear, prioritised requirements that kept engineering, compliance and operations aligned throughout the release cycle.',
      'Supported coordinated API integration, release testing and deployment activities across internal and external partners.',
    ],
    note: 'Outcome summary reflects verified delivery scope; no unverified commercial metrics, transaction volumes or proprietary specifications are claimed.',
  },
  {
    id: 'bnpl-predictor',
    number: '02',
    title: 'BNPL Vulnerability Predictor',
    category: 'Applied ML',
    context: 'MSc Data Analytics Dissertation · University of Brighton · 2025 – 2026',
    problem:
      'With UK FCA regulation of Buy Now Pay Later emerging, this academic research explored how to evaluate customer default vulnerability without misleading results from class imbalance, synthetic resampling or data leakage.',
    keyActions: [
      'Built a leak-free Python pipeline on the 30,000-record UCI credit-card dataset used as a research proxy for BNPL behaviour.',
      'Expanded 24 raw fields into 51 behavioural and payment features and compared 7 model families across 3 imbalance techniques (21 configurations).',
      'Evaluated a stacking ensemble (LSTM + XGBoost, LightGBM, CatBoost) on a sealed test set and built a Streamlit dissertation prototype.',
    ],
    primaryOutcome:
      'Achieved 54.44% minority-class F1 under strict leak-free evaluation, exceeding published benchmarks on the dataset.',
    outcomeBadge: 'Academic research · F1 54.44%',
    tags: ['Python', 'Predictive Analytics', 'Model Evaluation', 'Credit-Risk Analytics', 'Streamlit'],
    technicalApproach: [
      'Enforced an 80/20 train/test split before any preprocessing so scaling, outlier removal and resampling never leaked test information.',
      'Compared individual gradient-boosting and temporal deep-learning models against a stacking ensemble using F1-score on the minority default class, bootstrap confidence intervals (n=1000) and cost-benefit analysis.',
      'Found that preprocessing order and threshold tuning (+6.74 F1 points) mattered more than architecture alone, while SMOTE, SMOTE-ENN and CTGAN degraded honest performance.',
    ],
    mlPipeline: [
      {
        label: 'Dataset',
        detail: 'UCI Default of Credit Card Clients dataset used strictly as a research proxy.',
        points: [
          '30,000 records and 24 features; 22.12% default rate.',
          'Used because no public UK BNPL dataset exists.',
          '80/20 train/test split enforced before any preprocessing.',
        ],
      },
      {
        label: 'Feature Engineering',
        detail: 'Expanding raw repayment fields into behavioural signals.',
        points: [
          'Expanded 24 features to 51 (payment ratios, behavioural indicators, volatility and interactions).',
          'Per-class Z-score outlier removal fitted on training data only (24,000 → 21,580 rows).',
          'StandardScaler fitted exclusively on the training partition.',
        ],
      },
      {
        label: 'Model Evaluation',
        detail: 'Leak-free comparison across 21 baseline configurations and a stacking ensemble.',
        points: [
          '7 model families × 3 class-imbalance techniques = 21 Phase 1 configurations.',
          'Phase 2 stacking ensemble: LSTM + XGBoost + LightGBM + CatBoost → logistic-regression meta-learner.',
          'Sealed-test F1, bootstrap confidence intervals (n=1000) and cost-benefit analysis.',
        ],
      },
      {
        label: 'Responsible Interpretation',
        detail: 'Interrogating why models perform well and where evaluation can mislead.',
        points: [
          'Demonstrated that data leakage inflated F1 by 5.24 points in a deliberately leaky CTGAN check.',
          'Class weighting outperformed SMOTE, SMOTE-ENN and CTGAN under honest evaluation.',
          'Threshold tuning contributed +6.74 F1 points — the largest single improvement identified.',
        ],
      },
      {
        label: 'Prototype',
        detail: 'Streamlit dissertation application exploring affordability and explainability concepts.',
        points: [
          'Interactive prototype demonstrating affordability assessment and decision-explainability concepts.',
          'Explored architectural foundations for audit record-keeping in a regulatory context.',
          'Academic prototype only — not deployed to production.',
        ],
      },
    ],
    modelComparison: [
      { model: 'Focal Loss', f1: 54.45, auc: 0.7715, note: 'Single-model variant' },
      { model: 'Stacking Ensemble (Baseline)', f1: 54.44, auc: 0.7716, highlight: true, note: 'Selected dissertation ensemble' },
      { model: 'CNN-LSTM', f1: 54.36, auc: null, note: 'Temporal variant' },
      { model: 'XGBoost (Best Individual)', f1: 53.3, auc: 0.7797, note: 'Best single benchmark' },
      { model: 'CTGAN (Honest)', f1: 52.9, auc: 0.7657, note: 'Synthetic resampling' },
      { model: 'SMOTE-ENN (Honest)', f1: 51.22, auc: 0.7445, note: 'vs 61.0% reported in prior work' },
      { model: 'CTGAN (Leaky — Invalid)', f1: 58.14, auc: 0.8178, invalid: true, note: 'Invalid: test-set leakage (+5.24 F1 inflation)' },
    ],
    outcomes: [
      'Achieved 54.44% F1 on the minority default class under strict leak-free evaluation, exceeding published benchmarks on the dataset.',
      'Showed that preprocessing order and threshold tuning had greater impact on minority-class F1 than model architecture alone.',
      'Strengthened practical predictive-analytics, research and technical-communication skills applicable to data-informed product decisions.',
    ],
    link: {
      href: 'https://github.com/Ikram-Awan/BNPL-Vulnerability-Predictor',
      label: 'View BNPL Vulnerability Predictor on GitHub',
    },
    note: 'Academic and applied analytics project. The UCI credit dataset is used as a research proxy; the Streamlit app is a dissertation prototype, not a production banking system or commercial AI deployment.',
  },
  {
    id: 'fintech-mobile',
    number: '03',
    title: 'FinTech Mobile Product Ownership',
    category: 'Technical BA',
    context: 'Orcalo Holdings · September 2022 – May 2024',
    problem:
      'FinTech mobile applications needed disciplined discovery-to-deployment ownership, clear business and functional requirements, and tighter alignment between customer-facing features and internal operations.',
    keyActions: [
      'Led requirements from discovery through deployment, prioritising the product backlog and supporting sprint execution.',
      'Elicited, analysed and documented 100+ business and functional requirements across mobile workflows.',
      'Mapped operational handoffs to identify workflow and automation opportunities.',
    ],
    primaryOutcome:
      'Documented 100+ requirements and reduced manual operational effort by 25% through targeted workflow and automation improvements.',
    outcomeBadge: '100+ requirements · −25% manual effort',
    tags: ['FinTech Mobile', 'Requirements Elicitation', 'User Stories', 'Workflow Analysis', 'SRS / FRS'],
    technicalApproach: [
      'Structured elicitation workshops and process maps into prioritised backlogs with explicit business and functional requirements.',
      'Paired user stories with testable acceptance criteria and validation checklists to reduce ambiguity between product, engineering and operations.',
      'Traced operational pain points to specific workflow and automation requirements rather than treating them as isolated support issues.',
    ],
    sampleStory: {
      id: 'STORY-042',
      title: 'Scheduled repayment summary',
      priority: 'High',
      estimate: '5 pts',
      userStory:
        'As a mobile customer, I want to view a clear breakdown of my upcoming scheduled repayment so that I can confirm sufficient funds before the due date.',
      acceptanceCriteria: [
        'Displays repayment amount, due date, funding source and current status for the next scheduled instruction.',
        'Shows a clear empty state when no repayment is scheduled, with a path to set one up.',
        'Handles loading and retrieval errors gracefully without exposing internal error codes.',
      ],
      checklist: [
        { label: 'Business rule confirmed with stakeholders', done: true },
        { label: 'API response fields reviewed with engineering', done: true },
        { label: 'Empty, loading and error states covered', done: true },
        { label: 'QA scenarios linked to acceptance criteria', done: true },
      ],
    },
    outcomes: [
      'Elicited, analysed and documented 100+ business and functional requirements for FinTech mobile products.',
      'Reduced manual operational effort by 25% by identifying and delivering workflow and automation improvements.',
      'Maintained a clear line of sight from stakeholder needs to deployed mobile product increments.',
    ],
    note: SANITIZED_ARTIFACT_NOTICE,
  },
  {
    id: 'mvp-growth',
    number: '04',
    title: 'Six-Month MVP and Feature Growth',
    category: 'Product Delivery',
    context: 'Torque 360 · June 2021 – September 2022',
    problem:
      'As a founding team member at an early-stage venture, the challenge was to validate direction, launch an MVP quickly and grow feature adoption without letting scope churn and rework slow delivery.',
    keyActions: [
      'Contributed to product strategy and customer discovery to shape MVP scope and prioritise high-value features.',
      'Aligned UX and business requirements before build, and documented FRS/SRS specifications to control scope.',
      'Partnered with product, engineering, QA, design and support to deliver three major features and track OKRs.',
    ],
    primaryOutcome:
      'Helped launch the MVP within six months and delivered three major features contributing to a 25% increase in feature adoption.',
    outcomeBadge: '6-month MVP · +25% adoption',
    tags: ['Customer Discovery', 'MVP Delivery', 'FRS / SRS', 'UX Alignment', 'OKRs'],
    technicalApproach: [
      'Used discovery insights to define a focused MVP boundary and sequence follow-on features by customer value.',
      'Introduced stronger pre-build UX and requirement alignment, cutting redesign cycles by 25%.',
      'Documented FRS/SRS specifications to reduce scope changes by 40% and create a shared reference for engineering and QA.',
    ],
    processFlow: [
      { label: 'Discovery', sublabel: 'Customer problem & evidence' },
      { label: 'FRS / SRS', sublabel: 'Agreed scope & behaviour' },
      { label: 'UX Alignment', sublabel: 'Flows reviewed pre-build' },
      { label: 'Sprint Delivery', sublabel: 'Build & QA with engineering' },
      { label: 'Adoption & OKRs', sublabel: 'Measure & iterate' },
    ],
    outcomes: [
      'Helped launch the company’s MVP within six months.',
      'Delivered three major product features contributing to a 25% increase in feature adoption.',
      'Reduced redesign cycles by 25% and scope changes by 40% through UX alignment and FRS/SRS documentation.',
      'Contributed to 35% faster bug resolution and achievement of 90% of targeted OKRs.',
    ],
    note: SANITIZED_ARTIFACT_NOTICE,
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
