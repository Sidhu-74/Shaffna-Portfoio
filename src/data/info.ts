import {
  siSelenium, siApachemaven, siOpenjdk, siJavascript, siTypescript, siPostman,
  siGooglechrome, siGithub, siJira, siJenkins,
} from 'simple-icons';

export const summary =
  'Software Test Engineer with experience in Manual Testing and Automation Testing. Hands-on testing of web applications, mobile applications, SaaS platforms and CRM systems. Skills include Selenium WebDriver, Java, TestNG, Maven, Page Object Model (POM), Playwright and SQL. Experience in functional, UI, regression, API testing fundamentals and performance testing. Interested in identifying defects, improving application quality and delivering reliable, user-friendly software.';

export const motivation =
  "I enjoy analysing applications, identifying issues, solving problems and understanding software from the user's perspective. My focus is to find potential defects before they affect end users.";

/**
 * Professional experience. UNPUBLISHED: employer, official title and dates are
 * unconfirmed. The section renders only when this list has entries.
 */
export interface Experience {
  company: string;
  title: string;
  dates: string;
  points: string[];
}
export const experience: Experience[] = [];

/**
 * Editorial timeline shown on the homepage after Selected projects.
 * Only verified facts from content.md are included. Add real employer names
 * and employment years here once confirmed.
 */
export interface TimelineEntry {
  year: string;
  organization: string;
  role: string;
  kind: string;
  highlights: string[];
}
export const timeline: TimelineEntry[] = [
  {
    year: 'Present',
    organization: 'Current Role',
    role: 'Quality Assurance Analyst / Software Test Engineer',
    kind: 'Experience',
    highlights: [
      'Manual and automation testing across web, mobile, SaaS and CRM applications',
      'Functional, UI, regression, smoke, exploratory and responsive validation',
      'Defect reproduction and reporting with steps, expected/actual results and evidence',
    ],
  },
  {
    year: 'Training',
    organization: 'GUVI Institute',
    role: 'Software Testing & Java Automation Training',
    kind: 'Certification & Training',
    highlights: [
      'Core software testing methodologies, test case design and defect lifecycle',
      'Java, Selenium WebDriver, TestNG, Maven and Page Object Model (POM)',
    ],
  },
  {
    year: '2020–2024',
    organization: 'KPRIET',
    role: 'B.E. Electronics and Communication Engineering',
    kind: 'Education',
    highlights: [
      'Four-year undergraduate engineering programme',
      'Built analytical and structured problem-solving foundations applied in QA',
    ],
  },
];

export const education = [
  { title: 'B.E. Electronics and Communication Engineering', detail: 'KPRIET, 2020–2024' },
  { title: 'Software Testing Training', detail: 'GUVI Institute' },
  {
    title: 'Java Automation Testing Training',
    detail: 'Course covering Java, Selenium WebDriver, TestNG, Maven and POM',
  },
];

/** `logo` is an official single-path brand mark; `icon` is a neutral line icon. */
export interface Tool {
  name: string;
  note?: string;
  logo?: string;
  icon?: string;
}

export const stack: { group: string; tools: Tool[] }[] = [
  {
    group: 'Automation and test frameworks',
    tools: [
      { name: 'Selenium WebDriver', logo: siSelenium.path },
      { name: 'Playwright', icon: 'Play' },
      { name: 'TestNG', icon: 'ListChecks' },
      { name: 'Page Object Model (POM)', icon: 'Layers' },
      { name: 'PageFactory', icon: 'Component' },
      { name: 'Maven', logo: siApachemaven.path },
      { name: 'WebDriverManager', icon: 'Settings2' },
      { name: 'Extent Reports', icon: 'FileText' },
      { name: 'Apache POI', icon: 'FileSpreadsheet' },
    ],
  },
  {
    group: 'Programming and data',
    tools: [
      { name: 'Java', logo: siOpenjdk.path },
      { name: 'JavaScript', note: 'Basic', logo: siJavascript.path },
      { name: 'TypeScript', note: 'Basic', logo: siTypescript.path },
      { name: 'SQL', icon: 'Database' },
      { name: 'JDBC', icon: 'Cable' },
    ],
  },
  {
    group: 'API, debugging and mobile',
    tools: [
      { name: 'Postman', logo: siPostman.path },
      { name: 'Chrome DevTools', logo: siGooglechrome.path },
      { name: 'ADB', icon: 'SquareTerminal' },
      { name: 'Perfetto', icon: 'ChartGantt' },
    ],
  },
  {
    group: 'Collaboration and tracking',
    tools: [
      { name: 'GitHub', logo: siGithub.path },
      { name: 'JIRA', logo: siJira.path },
      { name: 'Microsoft Excel', icon: 'Table' },
    ],
  },
];

export const learning: Tool[] = [
  { name: 'Jenkins / CI/CD', logo: siJenkins.path },
  { name: 'Advanced Playwright and TypeScript', icon: 'Play' },
  { name: 'API automation', icon: 'Webhook' },
  { name: 'Advanced SQL / database testing', icon: 'Database' },
  { name: 'Performance analysis', icon: 'Gauge' },
  { name: 'Mobile automation', icon: 'Smartphone' },
  { name: 'Advanced automation framework development', icon: 'Layers' },
];

export const skills: { group: string; tools: Tool[] }[] = [
  {
    group: 'Quality assurance and testing',
    tools: [
      { name: 'Manual Testing', icon: 'Hand' },
      { name: 'Functional Testing', icon: 'SquareCheck' },
      { name: 'Regression Testing', icon: 'RotateCcw' },
      { name: 'Smoke Testing', icon: 'Flame' },
      { name: 'Exploratory Testing', icon: 'Compass' },
      { name: 'Automation Testing', icon: 'Bot' },
      { name: 'API Testing', note: 'Fundamentals', icon: 'Webhook' },
      { name: 'Performance Testing', icon: 'Gauge' },
      { name: 'Compatibility Testing', icon: 'MonitorSmartphone' },
      { name: 'Usability Testing', icon: 'UserCheck' },
      { name: 'UI Testing', icon: 'AppWindow' },
      { name: 'Integration Testing', icon: 'Combine' },
    ],
  },
  {
    group: 'Automation and technical capabilities',
    tools: [
      { name: 'Selenium WebDriver with Java', icon: 'Globe' },
      { name: 'TestNG', icon: 'ListChecks' },
      { name: 'Maven-based automation', icon: 'Package' },
      { name: 'Page Object Model (POM)', icon: 'Layers' },
      { name: 'PageFactory', icon: 'Component' },
      { name: 'Playwright with TypeScript', icon: 'Play' },
      { name: 'Data-driven testing with Apache POI', icon: 'FileSpreadsheet' },
      { name: 'Extent Reports', icon: 'FileText' },
      { name: 'SQL and JDBC', note: 'Fundamentals', icon: 'Database' },
      { name: 'Android testing with ADB and Perfetto', icon: 'Smartphone' },
    ],
  },
  {
    group: 'Defect and collaboration practices',
    tools: [
      { name: 'Test case and test scenario preparation', icon: 'ClipboardList' },
      { name: 'Defect reproduction and documentation', icon: 'Bug' },
      { name: 'Expected vs. actual result reporting', icon: 'GitCompare' },
      { name: 'Screenshot and evidence capture', icon: 'Camera' },
      { name: 'Retesting and regression validation', icon: 'RefreshCw' },
      { name: 'Requirements and workflow analysis', icon: 'Workflow' },
      { name: 'Cross-functional collaboration', icon: 'Users' },
      { name: 'UI/UX and responsiveness feedback', icon: 'Proportions' },
    ],
  },
];

export const languages = [
  { name: 'Java' },
  { name: 'SQL' },
  { name: 'JavaScript', note: 'Basic' },
  { name: 'TypeScript', note: 'Basic' },
];

/** Homepage marquee: two rows of verified, established tools (nothing still being learned). */
const byName = new Map(stack.flatMap((g) => g.tools).map((t) => [t.name, t]));
const pick = (names: string[]) => names.map((n) => byName.get(n)!);
export const marquee = [
  pick(['Selenium WebDriver', 'Java', 'Playwright', 'TestNG', 'Maven', 'Postman']),
  pick(['Chrome DevTools', 'GitHub', 'SQL', 'JIRA', 'Perfetto', 'ADB']),
];
