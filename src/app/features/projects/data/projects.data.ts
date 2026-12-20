import type { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    id: 'co2nvert',
    title: 'CO2nvert',
    category: 'Sustainability & Data Engineering',
    description:
      'A carbon accounting platform designed to automate emissions calculations, process consumption data, and generate sustainability reports.',
    technologies: ['Next.js', 'TypeScript', 'Python', 'PostgreSQL'],
    year: 2026,
    status: 'in-progress',
    featured: true,
    achievement: '3rd Place — SCSS 2026',
    overview:
      'CO2nvert is a carbon footprint management and ESG reporting platform that transforms organizational consumption data into structured emissions insights. Originally developed as an award-winning prototype, the platform is currently being rebuilt as part of my bachelor’s thesis.',

    role: 'Full-Stack Developer',
    projectType: "Bachelor's Thesis",

    features: [
      'Automated invoice processing and data extraction',
      'Carbon footprint calculations using emission factors',
      'Interactive emissions analytics dashboards',
      'Automated ESG report generation',
      'Document validation and approval workflows',
    ],
  },
  {
    id: 'vera-ai',
    title: 'Vera AI',
    category: 'Artificial Intelligence',
    description:
      'An AI-powered educational assistant designed to support medical residents through intelligent information retrieval.',
    technologies: ['React', 'ASP.NET Core', 'Python', 'RAG'],
    year: 2025,
    status: 'completed',
    achievement: '3rd Place — Tech-Venture Hackathon',
    repositoryUrl: 'https://github.com/RaulGavriluta/Vera-AI',
    overview:
      'Vera AI is an AI-powered educational assistant designed for medical residents. The application combines retrieval-augmented generation and deep learning models to support access to medical knowledge and educational resources.',

    role: 'Technical Lead & Developer',
    projectType: 'Hackathon & Innovation Program',

    features: [
      'AI-powered medical knowledge assistant',
      'Retrieval-augmented generation pipeline',
      'Deep learning model integration',
      'Medical resident authentication',
      'Integrated web interface for AI interactions',
    ],
  },
  {
    id: 'civicos',
    title: 'CivicOS',
    category: 'Full-Stack Development',
    description:
      'A modular civic platform designed to connect citizens with public services and local administration.',
    technologies: ['Next.js', 'Spring Boot', 'Java', 'PostgreSQL'],
    year: 2026,
    status: 'in-progress',
  },
  {
    id: 'liquid-cinema',
    title: 'LiquidCinema',
    category: 'Collaborative Software Development',
    description:
      'A cinema management and booking application developed collaboratively during a software engineering practice programme at Waters.',
    technologies: ['Angular', 'ASP.NET Core', 'Tailwind CSS'],
    year: 2025,
    status: 'completed',
    overview:
      'LiquidCinema is a cinema management and movie discovery application developed during the Waters summer practice program. Built collaboratively by a team of 26 participants, the platform combines customer-facing cinema services with administrative functionality.',

    role: 'Frontend Developer',
    projectType: 'Industry Training Project',

    features: [
      'Movie discovery and screening schedules',
      'Date and screening format filters',
      'Movie reviews and ratings',
      'Personal movie wishlist',
      'Cinema administration interfaces',
    ],
  },
];
