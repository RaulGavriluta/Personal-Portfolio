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
  },
];
