export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Development' | 'AI & Python';
  stack: string[];
  year: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  visualType: 'responsive-ui' | 'genai-api' | 'hackathon-flow' | 'frontend-system';
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  context: string;
  description: string;
}

export const PROFILE = {
  name: 'Madhanraj D',
  role: 'B.Tech. CSBS Student · Web Developer · Python & Generative AI',
  headline: 'Building practical web interfaces and AI-driven tools.',
  tagline:
    'Computer Science and Business Systems student at V.S.B. Engineering College with hands-on experience in responsive web development, Python automation, and Generative AI prototyping.',
  aboutLead:
    'Combining computer science fundamentals with business-system thinking to create clear, reliable digital products.',
  aboutBio:
    'I am pursuing a B.Tech. in Computer Science and Business Systems (2025–2029) at V.S.B. Engineering College in Karur, Tamil Nadu. Through industrial practical web development training, Python scripting projects, and solo participation in the 24-hour NexusTiQ24 GenAI Hackathon, I focus on translating user requirements into responsive interfaces and working software prototypes.',
  location: 'Karur, Tamil Nadu, India',
  email: 'mathanmathan12142@gmail.com',
  phoneDisplay: '8270180083',
  phoneHref: '+918270180083',
  githubUrl: 'https://github.com/mathanmathan12142-netizen?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/madhanraj-d-937a0943a/',
  portraitUrl: '/assets/aistudio/image_653c1185.png',
  resumeUrl: '/assets/aistudio/Madhanraj_D_Resume_5a600b21.pdf',
  resumeFilename: 'Madhanraj_D_Resume.pdf',
};

export const EDUCATION = {
  degree: 'B.Tech. in Computer Science and Business Systems (CSBS)',
  period: '2025 – 2029',
  college: 'V.S.B. Engineering College, Karur, Tamil Nadu',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Web Technologies',
    'Database Management Systems',
    'Business Systems and Strategy',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary: 'Core algorithmic problem solving and application logic.',
    items: ['Python', 'Java', 'C', 'C++'],
  },
  {
    id: 'web',
    category: 'Web Development',
    summary: 'Semantic markup, modern CSS layout systems, and client-side interactivity.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
  },
  {
    id: 'ai',
    category: 'AI & Analytics',
    summary: 'Practical prototyping with Generative AI models and analytical workflows.',
    items: ['Generative AI Fundamentals', 'AI Application Prototyping', 'Data Analytics Fundamentals'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    summary: 'Version control, repository management, and structured code editing.',
    items: ['Git', 'GitHub', 'Visual Studio Code'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'internship',
    title: 'Web Development — Industrial Practical Internship',
    context: 'Frontend Engineering & Version Control',
    description:
      'Developed and refined responsive web pages using HTML5, CSS3, and JavaScript while managing commits, branches, and collaboration via Git and GitHub.',
  },
  {
    id: 'python-ai',
    title: 'Python & AI — Technical Training / Project Work',
    context: 'Automation & AI Prototyping',
    description:
      'Wrote Python scripts for application logic and task automation, and explored Generative AI tools and API concepts to assemble functional prototypes.',
  },
  {
    id: 'hackathon',
    title: 'NexusTiQ24 Solo GenAI Hackathon',
    context: '24-Hour Solo Sprint',
    description:
      'Participated independently in a 24-hour hackathon dedicated to designing and building practical AI-driven user solutions under time constraints.',
  },
  {
    id: 'certificates',
    title: 'Technical Certificates',
    context: 'Verified Coursework',
    description:
      'Completed structured coursework and technical certifications in Web Development and Python programming.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'responsive-web-app',
    title: 'Responsive Web Application',
    category: 'Web Development',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    year: '2025',
    shortDescription:
      'A multi-breakpoint web interface engineered to adapt seamlessly across desktop, tablet, and mobile viewports with clean client-side interactions.',
    fullDescription:
      'Built from the ground up using semantic HTML5, modern CSS Grid and Flexbox layouts, and vanilla JavaScript DOM interactions. Tested across desktop and mobile screen widths with clean component spacing, accessible navigation, and versioned milestones tracked in Git.',
    highlights: [
      'Fluid grid and flexbox layout adapting smoothly from 375px mobile to 1440px desktop',
      'Client-side interactive controls, form validation, and smooth section navigation',
      'Clean commit history and modular stylesheet organization tracked with Git',
    ],
    visualType: 'responsive-ui',
    githubUrl: 'https://github.com/mathanmathan12142-netizen?tab=repositories',
  },
  {
    id: 'generative-ai-prototype',
    title: 'Generative AI Prototype',
    category: 'AI & Python',
    stack: ['Python', 'AI APIs', 'GitHub'],
    year: '2025',
    shortDescription:
      'A Python-powered prototype built around real user requirements, integrating external AI APIs with structured prompt handling.',
    fullDescription:
      'Designed and implemented a Python prototype exploring Generative AI API integration. Focused on translating user input requirements into clean structured outputs, handling API responses reliably, and maintaining source-code revisions on GitHub.',
    highlights: [
      'Python script orchestration for request formatting and structured response parsing',
      'Requirement-driven prompt design tailored for practical user workflows',
      'Source control and iterative versioning maintained cleanly on GitHub',
    ],
    visualType: 'genai-api',
    githubUrl: 'https://github.com/mathanmathan12142-netizen?tab=repositories',
  },
  {
    id: 'nexustiq24-hackathon',
    title: 'NexusTiQ24 Solo GenAI Solution',
    category: 'AI & Python',
    stack: ['Python', 'Generative AI', 'Prototyping'],
    year: '2025',
    shortDescription:
      'An AI-driven application concept scoped, built, and demonstrated independently during the 24-hour NexusTiQ24 Solo GenAI Hackathon.',
    fullDescription:
      'Created end-to-end as a solo participant during a 24-hour GenAI hackathon. Defined the problem scope, built the core Python automation and AI workflow, and refined the user-facing experience for clear demonstration.',
    highlights: [
      'Rapid 24-hour solo execution from problem framing to working demonstration',
      'Automated Python logic paired with Generative AI tooling',
      'Focused on practical usability and clear output presentation',
    ],
    visualType: 'hackathon-flow',
    githubUrl: 'https://github.com/mathanmathan12142-netizen?tab=repositories',
  },
  {
    id: 'industrial-web-pages',
    title: 'Industrial Internship Web Modules',
    category: 'Web Development',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub'],
    year: '2025',
    shortDescription:
      'Refined production-style frontend web pages during industrial practical training, emphasizing clean typography, layout consistency, and Git collaboration.',
    fullDescription:
      'Developed and polished responsive web pages during an industrial practical web development internship. Focused on consistent visual hierarchy, cross-browser styling accuracy, and collaborative GitHub workflows.',
    highlights: [
      'Refined reusable HTML/CSS sections for clarity and layout stability',
      'Applied responsive breakpoints and accessible contrast standards',
      'Practiced structured Git branching and pull-request workflows on GitHub',
    ],
    visualType: 'frontend-system',
    githubUrl: 'https://github.com/mathanmathan12142-netizen?tab=repositories',
  },
];
