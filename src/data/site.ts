export interface TechCategory {
  title: string;
  description: string;
  items: string[];
}

export interface HeroMetric {
  value: string;
  label: string;
  source: string;
}

export const SITE = {
  name: 'Evyatar Paz',
  monogram: 'evyatar.paz',
  availabilityBadge: 'Open to Full-Time SWE Roles · Ramat Gan, Israel',
  headline: 'Software Engineer — Systems, Backend & Cloud',
  valueProp:
    'Building low-latency C++ engines, serverless AWS infrastructure, and end-to-end backend systems — B.Sc. Computer Science graduate, Bar-Ilan University.',
  email: 'evyatarpaz@gmail.com',
  github: 'https://github.com/evyatarpaz',
  linkedin: 'https://www.linkedin.com/in/evyatar-paz/',
  cvPath: '/EvyatarPaz_Resume.pdf',
  location: 'Ramat Gan, Israel',
  education: {
    institution: 'Bar-Ilan University',
    degree: 'B.Sc. in Computer Science',
    period: '2022 – 2026',
    gpa: '86',
    highlights: ['Operating Systems (99)', 'Communication Networks (96)'],
  },
  service: {
    org: 'IDF Intelligence Corps',
    role: 'Security Interviewer',
    period: '2019 – 2021',
  },
  heroMetrics: [
    {
      value: '314.2×',
      label: 'Faster k-NN Search',
      source: 'Engram (C++17 AVX2)',
    },
    {
      value: '0 Bytes',
      label: 'Proxied Through Lambda',
      source: 'Secure File Share (AWS)',
    },
    {
      value: '99 / 96',
      label: 'OS & Networks Grades',
      source: 'Bar-Ilan Univ. · GPA 86',
    },
    {
      value: '50M',
      label: 'RL Training Episodes',
      source: 'Zuma AI (Q-Learning)',
    },
  ] satisfies HeroMetric[],
  bioParagraphs: [
    'I am a B.Sc. Computer Science graduate from Bar-Ilan University (Class of 2026, GPA 86) with strong fundamentals in Operating Systems (99), Communication Networks (96), and algorithmic engineering.',
    'My work spans bare-metal performance optimization (C++17 AVX2/FMA SIMD, custom aligned allocators, multithreaded TCP microservices) through declarative serverless cloud infrastructure (AWS + Terraform) and polyglot full-stack web and mobile systems.',
    'Previously, I served as a Security Interviewer in the IDF Intelligence Corps (2019–2021), delivering structured security evaluations under tight timelines.',
    'I am targeting Software Engineer roles across Systems, Backend, Cloud, and Full-Stack teams where performance, reliability, and clean architecture matter.',
  ],
  techStack: [
    {
      title: 'Languages',
      description: 'Core languages used across systems, backend, mobile, and algorithmic projects.',
      items: [
        'C++ (C++14 / C++17)',
        'Python 3',
        'Java 8',
        'JavaScript (ES6+)',
        'TypeScript',
        'SQL',
        'HTML5 & CSS3',
      ],
    },
    {
      title: 'Systems & Backend',
      description: 'Low-level concurrency, memory optimization, APIs, and persistence layers.',
      items: [
        'AVX2 & FMA SIMD',
        'Raw TCP Sockets',
        'Multithreading (std::thread)',
        'pybind11',
        'CMake',
        'GoogleTest',
        'Node.js',
        'Express.js',
        'REST APIs',
        'JWT & Google OAuth 2.0',
        'MongoDB (Mongoose)',
        'DynamoDB (boto3)',
      ],
    },
    {
      title: 'Cloud & DevOps',
      description: 'Infrastructure as Code, containerization, and automated CI/CD workflows.',
      items: [
        'AWS Lambda & API Gateway',
        'AWS S3 & CloudFront',
        'AWS DynamoDB & IAM',
        'CloudWatch Logs',
        'Terraform (IaC)',
        'Docker',
        'GitHub Actions (CI/CD)',
        'Linux',
        'Git & Submodules',
      ],
    },
    {
      title: 'Frontend & Mobile',
      description: 'Interactive web interfaces, graph visualizers, and offline-first mobile apps.',
      items: [
        'React (18 / 19)',
        'Vite',
        'Astro',
        'Tailwind CSS',
        'XYFlow (@xyflow/react)',
        'Bootstrap 5',
        'Streamlit',
        'Android SDK (Java · MVVM)',
        'Room SQLite',
        'Retrofit 2',
      ],
    },
  ] satisfies TechCategory[],
} as const;
