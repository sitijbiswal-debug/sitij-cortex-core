export type ProjectCategory =
  | 'All'
  | 'Computer Vision'
  | 'NLP'
  | 'Mobile & Web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  domainLabel: string;
  year: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageClassName?: string;
  repoUrl: string;
  repoLabel: string;
  isDirectRepo: boolean;
  featured?: boolean;
}

export interface ToolkitGroup {
  index: string;
  area: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  brand: 'SITIJ.',
  fullName: 'Sitij Biswal',
  role: 'B.Tech CSE (AI & ML) Student · Developer',
  university: 'Centurion University',
  email: 'sitijbiswal@gmail.com',
  githubUrl: 'https://github.com/sitijbiswal-debug',
  githubHandle: 'sitijbiswal-debug',
  portraitUrl: '/src/assets/images/profile.jpg',
  portraitAlt: 'Monochrome portrait of Sitij Biswal in a dark suit and tie',
} as const;

export const HERO_FACTS = [
  { label: 'Program', value: 'B.Tech CSE (AI & ML)' },
  { label: 'University', value: 'Centurion University' },
  { label: 'Core Focus', value: 'Computer Vision & NLP' },
  { label: 'Availability', value: 'Open to Internships' },
] as const;

export const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Computer Vision',
    detail: 'Medical imaging classifiers and real-time road perception pipelines built with OpenCV and PyTorch.',
  },
  {
    index: '02',
    title: 'Natural Language Processing',
    detail: 'Information extraction and conversational workflows using spaCy and modern Transformer models.',
  },
  {
    index: '03',
    title: 'Applied Mobile & Web AI',
    detail: 'Bringing models into responsive student tools, Flask web apps, and offline-first Kotlin Android apps.',
  },
] as const;

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    index: '01',
    area: 'Languages & Core',
    summary: 'Daily foundation for experimentation, scripting, and app logic.',
    items: ['Python', 'Kotlin', 'SQL', 'HTML & CSS'],
  },
  {
    index: '02',
    area: 'AI & Deep Learning',
    summary: 'Model training, tensor computation, and evaluation pipelines.',
    items: ['PyTorch', 'Machine Learning', 'NumPy', 'CNNs'],
  },
  {
    index: '03',
    area: 'Vision & Language',
    summary: 'Applied perception and structured text extraction systems.',
    items: ['OpenCV', 'Computer Vision', 'spaCy', 'Transformers', 'NLP'],
  },
  {
    index: '04',
    area: 'Frameworks & Workflow',
    summary: 'Shipping clean interfaces, APIs, and version-controlled builds.',
    items: ['Flask', 'Android', 'Git & GitHub', 'Vercel'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Computer Vision',
  'NLP',
  'Mobile & Web',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sam-xo-assistant',
    index: '01',
    title: 'SAM XO — AI Assistant',
    category: 'Mobile & Web',
    domainLabel: 'Mobile AI · Kotlin',
    year: '2026',
    summary:
      'An offline-first Android AI personal assistant crafted with Kotlin, designed for responsive on-device workflows without constant cloud dependency.',
    overview:
      'Built to explore private, low-latency personal assistance on Android. SAM XO combines a clean native Kotlin interface with offline-first interaction patterns so everyday commands and tasks remain snappy even without reliable connectivity.',
    highlights: [
      'Architected around offline-first responsiveness for Android devices.',
      'Native Kotlin codebase maintained publicly on GitHub.',
      'Focused on minimal interaction latency and distraction-free UX.',
    ],
    stack: ['Kotlin', 'Android', 'Offline-First AI', 'Mobile UX'],
    image: '/src/assets/images/project_samxo_assistant_1798140162569.jpg',
    imageAlt:
      'Sleek matte-black Android smartphone displaying a subtle rose-toned waveform on dark obsidian stone',
    repoUrl: 'https://github.com/sitijbiswal-debug/SAMXO-AI-Assistant',
    repoLabel: 'Open Repository',
    isDirectRepo: true,
    featured: true,
  },
  {
    id: 'chest-xray-classifier',
    index: '02',
    title: 'Chest X-Ray Classifier',
    category: 'Computer Vision',
    domainLabel: 'Medical Imaging · CNN',
    year: '2025',
    summary:
      'A convolutional neural network system for identifying pneumonia patterns from chest X-ray scans through a Flask web interface.',
    overview:
      'An end-to-end computer vision workflow preprocessing chest radiograph images with OpenCV, classifying normal vs. pneumonia cases in PyTorch, and serving predictions through a lightweight Flask app.',
    highlights: [
      'Image preprocessing and normalization pipeline built with OpenCV.',
      'CNN classification model trained and evaluated in PyTorch.',
      'Simple Flask interface for uploading test scans and viewing output.',
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'Flask'],
    image: '/src/assets/images/project_xray_classifier_1798140160957.jpg',
    imageAlt:
      'Monochrome chest radiograph visualization on dark glass with a translucent rose highlight over the lung region',
    repoUrl: 'https://github.com/sitijbiswal-debug',
    repoLabel: 'View on GitHub',
    isDirectRepo: false,
  },
  {
    id: 'resume-parsing-chatbot',
    index: '03',
    title: 'Resume Parsing Chatbot',
    category: 'NLP',
    domainLabel: 'Natural Language Processing',
    year: '2025',
    summary:
      'An NLP application that extracts structured skills, education, and work experience from uploaded resumes for quick Q&A review.',
    overview:
      'Turns unstructured resume text into organized candidate insights using entity extraction and Transformer-based understanding, reducing manual review time for screening key technical qualifications.',
    highlights: [
      'Named entity extraction and skill tagging powered by spaCy.',
      'Semantic querying layer informed by Transformer models.',
      'Clean separation between parsing logic and conversational prompts.',
    ],
    stack: ['Python', 'spaCy', 'Transformers', 'NLP'],
    image: '/src/assets/images/project_resume_nlp_1798140162659.jpg',
    imageAlt:
      'Translucent frosted glass document layers hovering over dark slate linked by delicate silver and rose lines',
    repoUrl: 'https://github.com/sitijbiswal-debug',
    repoLabel: 'View on GitHub',
    isDirectRepo: false,
  },
  {
    id: 'autonomous-lane-detection',
    index: '04',
    title: 'Autonomous Lane Detection',
    category: 'Computer Vision',
    domainLabel: 'Real-Time Vision · OpenCV',
    year: '2025',
    summary:
      'A real-time video perception pipeline detecting curving road lane boundaries using edge filtering, perspective cues, and line fitting.',
    overview:
      'Processes driving footage frame by frame with OpenCV and NumPy to isolate lane markings under varying light and surface contrast, overlaying smooth trajectory guides in real time.',
    highlights: [
      'Classical Canny edge and region-of-interest masking pipeline.',
      'NumPy-accelerated lane line estimation across video streams.',
      'Built for readable visual overlays and low computational overhead.',
    ],
    stack: ['Python', 'OpenCV', 'NumPy', 'Video Processing'],
    image: '/src/assets/images/project_lane_detection_1798140164286.jpg',
    imageAlt:
      'Moody twilight highway view with clean silver and muted rose geometric lane guide lines tracing the road curve',
    repoUrl: 'https://github.com/sitijbiswal-debug',
    repoLabel: 'View on GitHub',
    isDirectRepo: false,
  },
  {
    id: 'btech-aiml-hub',
    index: '05',
    title: 'B.Tech AI & ML Study Hub',
    category: 'Mobile & Web',
    domainLabel: 'Study Portal · Open Source',
    year: '2026',
    summary:
      'An all-in-one academic study portal organizing coursework, references, and revision resources for B.Tech CSE (AI & ML) students.',
    overview:
      'Created to make semester prep simpler and better organized for AI & ML engineering classmates. Consolidates structured study materials into one clean, easy-to-navigate hub hosted publicly on GitHub.',
    highlights: [
      'Curated specifically around the B.Tech CSE (AI & ML) curriculum.',
      'Structured for quick lookup during labs and exam revision.',
      'Publicly maintained repository open to peer contributions.',
    ],
    stack: ['Web Portal', 'Curriculum Curation', 'Git & GitHub'],
    image: '/src/assets/images/project_aiml_hub_1798140162784.jpg',
    imageAlt:
      'Neatly stacked dark linen-bound technical notebooks with a muted rose ribbon bookmark, pencil, and aluminum ruler',
    imageClassName: 'brightness-[0.68] contrast-[1.08]',
    repoUrl: 'https://github.com/sitijbiswal-debug/btech-aiml-hub-',
    repoLabel: 'Open Repository',
    isDirectRepo: true,
  },
];
