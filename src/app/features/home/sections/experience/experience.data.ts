import type { ExperienceCategoryOption, ExperienceEntry } from './experience.model';

export const EXPERIENCE_CATEGORIES: readonly ExperienceCategoryOption[] = [
  {
    id: 'experience',
    label: 'Experience',
  },
  {
    id: 'achievement',
    label: 'Achievements',
  },
  {
    id: 'certification',
    label: 'Certifications',
  },
];

export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: 'ibm',
    category: 'experience',
    organization: 'IBM',
    title: 'Frontend Developer Intern',
    startedAt: '2026-07',
    endedAt: '2026-08',
    location: 'Brașov, Romania',
    logo: '/images/organizations/ibm.svg',
    websiteUrl: 'https://www.ibm.com/',
    description:
      'Frontend development internship focused on modern web applications and reusable user interfaces.',
    highlights: [
      'Developed responsive components using React and TypeScript.',
      'Worked with application state and form management.',
      'Applied reusable component patterns and frontend development practices.',
    ],
    technologies: ['React', 'TypeScript', 'CSS'],
  },
  {
    id: 'petattix',
    category: 'experience',
    organization: 'Petattix',
    title: 'Freelance Manual QA Tester',
    startedAt: '2026-06',
    endedAt: '2026-07',
    logo: '/images/organizations/petattix.webp',
    description:
      'Manual quality assurance for web and mobile applications across international markets.',
    highlights: [
      'Performed functional, regression and exploratory testing.',
      'Tested iOS application builds through TestFlight.',
      'Validated payment workflows using Stripe test environments.',
      'Tested application behaviour across UK, Irish and US markets.',
    ],
    technologies: ['Manual Testing', 'TestFlight', 'Stripe', 'Regression Testing'],
  },
  {
    id: 'endava',
    category: 'experience',
    organization: 'Endava',
    title: 'Data Engineer Intern',
    startedAt: '2026-02',
    endedAt: '2026-05',
    logo: '/images/organizations/endava.svg',
    websiteUrl: 'https://www.endava.com/',
    description:
      'Data engineering internship within the Data & AI stream, combining technical training with collaborative project development.',
    highlights: [
      'Contributed to SafeFlow AI, a fraud prevention project.',
      'Worked on database management and data preprocessing.',
      'Developed ETL workflows and PostgreSQL queries.',
      'Completed technical training in PySpark and Databricks.',
    ],
    technologies: ['Python', 'SQL', 'PostgreSQL', 'PySpark', 'Databricks', 'ETL'],
  },
  {
    id: 'waters',
    category: 'experience',
    organization: 'Waters Corporation',
    title: 'Software Development Trainee',
    startedAt: '2025-06',
    endedAt: '2025-07',
    location: 'Brașov, Romania',
    logo: '/images/organizations/waters.svg',
    websiteUrl: 'https://www.waters.com/',
    description:
      'Software development practice combining technical training with collaborative full-stack application development.',
    highlights: [
      'Completed training in Angular, ASP.NET Core and SQL Server.',
      'Collaborated within a 26-member project team.',
      'Implemented frontend features for the LiquidCinema application.',
      'Worked on responsive interfaces and backend API integration.',
    ],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'ASP.NET Core', 'SQL Server'],
    projectId: 'liquid-cinema',
  },
  {
    id: 'scss-2026',
    category: 'achievement',
    organization: 'SCSS 2026',
    title: 'Student Scientific Communication Session',
    startedAt: '2026-05',
    location: 'Brașov, Romania',
    distinction: '3rd Place',
    description:
      'Presented CO2nvert, a software platform for carbon footprint calculation and ESG reporting.',
    highlights: [
      'Developed an invoice processing and emissions calculation workflow.',
      'Implemented interactive emissions dashboards.',
      'Integrated automated ESG report generation.',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'OCR', 'ESG Reporting'],
    projectId: 'co2nvert',
  },
  {
    id: 'tech-venture',
    category: 'achievement',
    organization: 'Tech-Venture UP Hackathon',
    title: 'Technical Lead — Vera AI',
    startedAt: '2025-11',
    location: 'Brașov, Romania',
    distinction: '3rd Place',
    description:
      'Led the technical development of an AI-powered educational application for medical residents.',
    highlights: [
      'Coordinated a multidisciplinary team of five members.',
      'Designed the application architecture and distributed technical tasks.',
      'Integrated frontend, backend and AI services.',
      'Delivered a functional prototype within the hackathon deadline.',
    ],
    technologies: ['React', 'ASP.NET Core', 'Python', 'FastAPI', 'RAG', 'AI'],
    projectId: 'vera-ai',
  },
  {
    id: 'siemens-hackathon',
    category: 'achievement',
    organization: 'Siemens',
    title: 'Code the Future Hackathon',
    startedAt: '2025-05',
    location: 'Brașov, Romania',
    logo: '/images/organizations/siemens.svg',
    distinction: '2nd Place',
    description:
      'Developed a robotic arm solution for automated object sorting using computer vision.',
    highlights: [
      'Integrated computer vision with robotic hardware.',
      'Used YOLO for object detection.',
      'Worked with Arduino and Raspberry Pi devices.',
      'Collaborated on hardware and software integration.',
    ],
    technologies: ['Python', 'YOLO', 'Arduino', 'Raspberry Pi', 'Computer Vision'],
  },
  {
    id: 'oracle-certification',
    category: 'certification',
    organization: 'Oracle',
    title: 'Oracle AI Database Foundations Associate 26ai',
    startedAt: '2026-07',
    logo: '/images/organizations/oracle.svg',
    websiteUrl: 'https://www.oracle.com/',
    description:
      'Oracle certification covering foundational database concepts and AI database capabilities.',
    highlights: ['Successfully completed the 1Z0-1195-26 certification exam.'],
    technologies: ['Oracle AI Database', 'Database Fundamentals', 'SQL'],
  },
];
