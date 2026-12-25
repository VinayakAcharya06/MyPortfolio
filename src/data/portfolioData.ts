export type SectionId =
  | 'home'
  | 'about'
  | 'stack'
  | 'projects'
  | 'certificates'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'stack', label: 'STACK' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'contact', label: 'CONTACT' },
];

export const AVATAR_POSES = {
  welcome: '/images/vinayak-avatar.webp',
  welcomeFallback: '/images/vinayak-avatar.png',
  crossed: '/images/vinayak-crossed.webp',
  laptop: '/images/vinayak-laptop.webp',
  thinking: '/images/vinayak-thinking.webp',
  relaxed: '/images/vinayak-relaxed.webp',
  wave: '/images/vinayak-wave.webp',
} as const;

export const PROFILE = {
  initials: 'VA',
  firstName: 'Vinayak',
  lastName: 'Acharya',
  fullName: 'Vinayak Acharya',
  studioLabel: 'DEVELOPER ARCHIVE · EDITION 01',
  subtitle: 'Computer Science Student · Backend Developer · AI Automation',
  location: 'Jamshoro, Hyderabad, Pakistan',
  university: 'Mehran University of Engineering and Technology (MUET)',
  nowBuildingLabel: 'NOW BUILDING',
  nowBuildingItems: [
    'Backend Systems',
    'Business Websites',
    'AI Automations',
  ],
  speechBubble:
    'I turn messy manual work into quiet backends, crisp websites, and automations that run themselves.',
  studyNote:
    'CS student by schedule. Backend & automation builder by obsession.',
  projectsNote:
    'Real repos, live links, and workflow diagrams — click a card to look under the hood.',
  trophyNote:
    'Every credential below links straight to Coursera for verification.',
  deskNote: 'Say hi anytime — I read every message myself.',
  email: 'acharyavinayak5@gmail.com',
  linkedinLabel: 'Vinayak Acharya',
  linkedinUrl: 'https://www.linkedin.com/in/vinayak-acharya-684242385',
  githubLabel: 'VinayakAcharya06',
  githubUrl: 'https://github.com/VinayakAcharya06',
};

export const ABOUT_TAGS: string[] = [
  'MUET, Jamshoro',
  'CS Student',
  'Backend Developer',
  'AI Automation',
  'Exploring Cybersecurity',
];

export const KNOWLEDGE_FOUNDATIONS: string[] = [
  'API endpoint security principles',
  'Backend development fundamentals',
  'Database fundamentals',
  'Linux fundamentals',
];

export interface TechItem {
  id: string;
  name: string;
  group: 'backend' | 'programming' | 'tools';
  role: string;
  detail: string;
}

export interface TechRack {
  id: 'backend' | 'programming' | 'tools';
  title: string;
  items: TechItem[];
}

export const TECH_RACKS: TechRack[] = [
  {
    id: 'backend',
    title: 'BACKEND',
    items: [
      {
        id: 'python',
        name: 'Python',
        group: 'backend',
        role: 'Primary backend language',
        detail: 'Core language for backend development, scripting, and automation workflows.',
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        group: 'backend',
        role: 'API framework',
        detail: 'Used to structure clean, typed REST endpoints and server-side services.',
      },
      {
        id: 'java',
        name: 'Java',
        group: 'backend',
        role: 'Object-oriented backend',
        detail: 'Foundation in structured object-oriented programming and backend concepts.',
      },
      {
        id: 'spring-boot',
        name: 'Spring Boot',
        group: 'backend',
        role: 'Java web framework',
        detail: 'Framework for organizing backend applications and services in Java.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'PROGRAMMING & DATA',
    items: [
      {
        id: 'cpp',
        name: 'C++',
        group: 'programming',
        role: 'Core programming language',
        detail: 'Used for foundational programming, logic building, and CS coursework.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        group: 'programming',
        role: 'Relational database',
        detail: 'Relational schema design, SQL querying, and core database fundamentals.',
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        group: 'programming',
        role: 'Service communication',
        detail: 'HTTP methods, endpoint design, and API endpoint security principles.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS & SYSTEMS',
    items: [
      {
        id: 'n8n',
        name: 'n8n',
        group: 'tools',
        role: 'AI workflow automation',
        detail: 'Node-based workflow automation connecting APIs, webhooks, and AI tools.',
      },
      {
        id: 'claude-code',
        name: 'Claude Code',
        group: 'tools',
        role: 'Developer workflow tool',
        detail: 'Used alongside development workflows to explore ideas and iterate cleanly.',
      },
      {
        id: 'linux',
        name: 'Linux',
        group: 'tools',
        role: 'Operating system',
        detail: 'Command-line navigation, environment fundamentals, and security exploration.',
      },
    ],
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  hook: string;
  description: string;
  tags: string[];
  repoUrl: string;
  repoLabel: string;
  liveUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  workflowSteps?: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-pipeline-chatbot',
    index: '01',
    category: 'n8n · AI Automation',
    title: 'RAG-Pipeline & ChatBot',
    hook: 'Drop a file in Drive. Ask it anything in chat.',
    description:
      'Automated Retrieval-Augmented Generation workflow built in n8n. Watches Google Drive for newly created files, downloads and splits them with a recursive character text splitter, embeds documents via Google Gemini into a Qdrant Vector Store, and answers chat queries through an AI Agent backed by Gemini and Qdrant retrieval.',
    tags: ['n8n', 'Qdrant Vector Store', 'Google Gemini', 'Google Drive', 'RAG'],
    repoUrl:
      'https://github.com/VinayakAcharya06/n8n-projects/blob/main/RAG-Pipeline%20%20%26%20ChatBot.json',
    repoLabel: 'View Workflow JSON',
    previewImage: '/assets/aistudio/Screenshot_2026-10-27_192715_0be45121.png',
    previewAlt: 'n8n editor canvas showing the RAG-Pipeline & ChatBot workflow using Google Drive, Qdrant Vector Store, Recursive Character Text Splitter, and Google Gemini AI Agent',
    workflowSteps: [
      'Google Drive Trigger',
      'Download file',
      'Default Data Loader & Text Splitter',
      'Qdrant Vector Store + Gemini Embeddings',
      'AI Agent + Chat Model',
    ],
    featured: true,
  },
  {
    id: 'aj-solar',
    index: '02',
    category: 'Web · Business Website',
    title: 'AJ Solar',
    hook: 'A clean online storefront built for a solar business.',
    description:
      'Responsive business website created for AJ Solar and deployed live on Netlify. Built to present services clearly and give visitors a direct path to reach the business.',
    tags: ['Business Website', 'Web', 'Netlify'],
    repoUrl: 'https://github.com/VinayakAcharya06/AJ-Solar',
    repoLabel: 'GitHub Repo',
    liveUrl: 'https://aj-solarsystem.netlify.app/',
  },
  {
    id: 'job-app',
    index: '03',
    category: 'Java · Backend',
    title: 'JobApp',
    hook: 'Structured Java backend architecture on GitHub.',
    description:
      'Java application repository focused on clean backend structure and object-oriented development fundamentals.',
    tags: ['Java', 'Backend', 'GitHub'],
    repoUrl: 'https://github.com/VinayakAcharya06/JobApp',
    repoLabel: 'GitHub Repo',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  date: string;
  verifyUrl: string;
  verifyCode: string;
  previewImage: string;
  fileUrl: string;
  fileType: 'PDF' | 'Image';
  summary: string;
  signatory: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'n8n-workflow-automation',
    title: 'Workflow Automation with n8n: Logic, Data & Error Handling',
    issuer: 'LearnKartS',
    platform: 'Coursera',
    date: 'Jul 10, 2026',
    verifyUrl: 'https://coursera.org/verify/76DIE5U5KH7R',
    verifyCode: '76DIE5U5KH7R',
    previewImage: '/images/certs/cert-n8n.webp',
    fileUrl: '/assets/aistudio/n8n-1_6ec73a36.pdf',
    fileType: 'PDF',
    summary:
      'Authorized by LearnKartS and offered through Coursera, covering logic flows, data handling, and error management in n8n.',
    signatory: 'Nikhil Agarwal & Himanshu Nigam',
  },
  {
    id: 'foundations-of-cybersecurity',
    title: 'Foundations of Cybersecurity',
    issuer: 'Google',
    platform: 'Coursera',
    date: 'Jul 8, 2026',
    verifyUrl: 'https://coursera.org/verify/KPDMSQLA32F6',
    verifyCode: 'KPDMSQLA32F6',
    previewImage: '/images/certs/cert-foc.webp',
    fileUrl: '/assets/aistudio/FOC-1_070dd49f.pdf',
    fileType: 'PDF',
    summary:
      'Authorized by Google and offered through Coursera, building core principles in cybersecurity fundamentals.',
    signatory: 'Amanda Brophy, Global Director of Google Career Certificates',
  },
  {
    id: 'fundamentals-of-java',
    title: 'Fundamentals of Java Programming',
    issuer: 'Board Infinity',
    platform: 'Coursera',
    date: 'Jan 22, 2026',
    verifyUrl: 'https://coursera.org/verify/T0NIUT5091N1',
    verifyCode: 'T0NIUT5091N1',
    previewImage: '/images/certs/cert-java.webp',
    fileUrl: '/assets/aistudio/image_81440df1.png',
    fileType: 'Image',
    summary:
      'Authorized by Board Infinity and offered through Coursera, focused on core Java programming fundamentals.',
    signatory: 'Abhay Gupta, Co-Founder, Board Infinity',
  },
];

export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    value: 'acharyavinayak5@gmail.com',
    href: 'mailto:acharyavinayak5@gmail.com',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Vinayak Acharya',
    href: 'https://www.linkedin.com/in/vinayak-acharya-684242385',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'VinayakAcharya06',
    href: 'https://github.com/VinayakAcharya06',
    external: true,
  },
] as const;
