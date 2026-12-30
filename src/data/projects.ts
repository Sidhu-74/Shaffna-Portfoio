/**
 * Case studies. Every section is optional and renders only when verified
 * content exists. Unconfirmed items are recorded in `pending` for the editor
 * and are never rendered.
 */
export type Defect = 'offset' | 'duplicate' | 'misalign' | 'truncate' | 'jank';
export type Tone = 'dark' | 'grey' | 'light';

export interface Stat {
  value: string;
  note: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Title used in the index list. */
  indexTitle: string;
  descriptor: string;
  domain: string;
  description: string;
  before: Stat;
  after: Stat;
  performance: Stat;
  plate: { letter: string; defect: Defect; tone: Tone };
  context?: string;
  objective?: string;
  scope?: string[];
  responsibilities?: string[];
  approach?: string;
  statement?: string;
  findings?: string[];
  measurements?: { label: string; value: string }[];
  measurementsNote?: string;
  analysis?: string[];
  tools?: string[];
  contribution?: string;
  pending: string[];
}

export const projects: Project[] = [
  {
    slug: 'admission-crm',
    title: 'Admission & Lead CRM',
    indexTitle: 'Admission & Lead CRM',
    descriptor: 'College Admission & Lead Management System',
    domain: 'EdTech / CRM',
    description:
      'QA case study: functional, integration, regression and automation testing of a college admission and lead management CRM.',
    before: { value: 'Unaudited', note: 'No defect log' },
    after: { value: '300+', note: 'Defects identified' },
    performance: { value: 'Pending', note: 'Fixes unconfirmed' },
    plate: { letter: 'A', defect: 'duplicate', tone: 'dark' },
    context: 'A CRM platform supporting college admission and lead management workflows.',
    scope: [
      'Requirements and workflow analysis',
      'Functional testing',
      'API testing fundamentals',
      'Integration testing',
      'Regression testing',
      'Automation testing',
      'Workflow and validation checks',
    ],
    responsibilities: [
      'Prepare and execute test cases and scenarios.',
      'Reproduce and document defects.',
      'Record reproduction steps, expected and actual results, screenshots and supporting evidence.',
      'Support retesting and validation where applicable.',
    ],
    statement: '300+ application defects identified and documented.',
    contribution:
      'Helped surface functional and usability issues, critical workflow and validation gaps, and improved visibility into defects and QA coverage.',
    pending: [
      'Tools used on this project',
      'Number of defects fixed and retested',
      'QA objective, learnings, genuine screenshots',
    ],
  },
  {
    slug: 'erp-dashboard',
    title: 'Business Operations ERP',
    indexTitle: 'Business Operations ERP',
    descriptor: 'Business Operations & Workflow Testing',
    domain: 'ERP / Business Applications',
    description:
      'QA case study: module, form, navigation and data-consistency testing of a centralised ERP dashboard.',
    before: { value: 'Unverified', note: 'Core ERP flows' },
    after: { value: '5 areas', note: 'Gap categories logged' },
    performance: { value: 'Pending', note: 'Fixes unconfirmed' },
    plate: { letter: 'B', defect: 'misalign', tone: 'light' },
    context:
      'A centralised ERP dashboard supporting business operations, integrated modules and operational data.',
    scope: [
      'Dashboard functionality and data validation',
      'Module-level functional testing',
      'UI and responsive behaviour',
      'Forms and error handling',
      'Navigation and user interactions',
      'Positive and negative scenarios',
      'Regression and smoke testing',
      'Data consistency and workflow validation',
    ],
    approach:
      'Manual, functional, exploratory, UI/UX, integration, regression, smoke, positive and negative testing.',
    findings: [
      'Functional inconsistencies',
      'UI alignment issues',
      'Form validation problems',
      'Navigation defects',
      'Data handling and workflow issues',
    ],
    tools: [
      'Chrome DevTools',
      'Browser console and network inspection',
      'Microsoft Excel',
      'Screenshot-based defect reporting',
      'Manual test documentation',
    ],
    contribution:
      'Documented defects and usability gaps, supporting clearer developer investigation and retesting.',
    pending: [
      'Defect count, severity and verified fixes',
      'QA objective, role, learnings, genuine screenshots',
    ],
  },
  {
    slug: 'healthcare-platform',
    title: 'Healthcare Web Platform',
    indexTitle: 'Healthcare Web Platform',
    descriptor: 'Patient-Facing Healthcare Website Testing',
    domain: 'Healthcare',
    description:
      'QA case study: navigation, content accuracy and patient-facing functionality testing of a healthcare website.',
    before: { value: 'Unverified', note: 'Patient journeys' },
    after: { value: '12 findings', note: 'Issues documented' },
    performance: { value: 'Pending', note: 'Fixes unconfirmed' },
    plate: { letter: 'H', defect: 'truncate', tone: 'dark' },
    context:
      'A healthcare platform presenting healthcare services, doctors, specialties, insurance information, emergency services and patient facilities.',
    scope: [
      'Doctor listings and profiles',
      'Search and navigation',
      'Patient login',
      'Emergency and ambulance functionality',
      'Insurance logos',
      'Page scrolling and section behaviour',
      'UI and responsive behaviour',
      'Buttons and redirections',
      'Content and usability',
    ],
    approach:
      'Manual, functional, UI/UX, exploratory, regression, smoke, navigation, positive/negative and responsive testing.',
    findings: [
      'Inconsistent header scroll behaviour',
      'Menu font-weight and styling inconsistencies',
      'Incorrect consultant count',
      'Incorrect Oncology redirection',
      'Doctor name and information inconsistencies',
      'Truncated search placeholder',
      'Inconsistent insurance logos',
      'Non-clickable buttons',
      'Alignment issues',
      'Emergency / ambulance functionality issues',
      'Patient login button not functioning',
      'Inconsistent section scrolling',
    ],
    tools: [
      'Google Chrome',
      'Chrome DevTools',
      'Browser console',
      'Microsoft Excel',
      'Screenshot-based defect reporting',
      'Manual test documentation',
    ],
    contribution:
      'Surfaced actionable navigation, functionality, content accuracy and patient-experience issues.',
    pending: [
      'Which findings were fixed and retested',
      'QA objective, role, learnings, genuine screenshots',
    ],
  },
  {
    slug: 'android-mobile-app',
    title: 'Android Mobile App',
    indexTitle: 'Android Mobile App',
    descriptor: 'Android Application Performance Testing',
    domain: 'Mobile / Performance',
    description:
      'QA case study: recorded frame rendering and memory measurements for an Android application.',
    before: { value: 'Baseline', note: 'ADB · Perfetto' },
    after: { value: '1.15% jank', note: '31 / 2,703 frames' },
    performance: { value: '13 ms P50', note: '19 ms P90 · baseline' },
    plate: { letter: 'M', defect: 'jank', tone: 'light' },
    objective:
      'Evaluate Android application performance, including frame rendering behaviour and memory usage.',
    measurements: [
      { label: 'Rendered frames', value: '2,703' },
      { label: 'Janky frames', value: '31' },
      { label: 'Janky frame ratio', value: '1.15%' },
      { label: 'P50 frame time', value: '13 ms' },
      { label: 'P90 frame time', value: '19 ms' },
    ],
    measurementsNote:
      'These are recorded measurements. They describe observed behaviour, not a before-and-after comparison or an optimisation result.',
    analysis: [
      'Frame rendering',
      'Janky frame behaviour',
      'Memory usage',
      'Heap allocation',
      'Performance observations',
    ],
    tools: ['ADB', 'Perfetto', 'dumpsys meminfo', 'gfxinfo', 'Android CPU and memory monitoring'],
    pending: [
      'Project context: professional work, assignment, personal practice or training',
      'Role, contribution, learnings, genuine traces or screenshots',
    ],
  },
];
