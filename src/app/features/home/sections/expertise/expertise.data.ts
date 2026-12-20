import type { Technology, TechnologyCategoryOption } from './expertise.model';

export const TECHNOLOGY_CATEGORIES: readonly TechnologyCategoryOption[] = [
  { id: 'all', label: 'All technologies' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'data-ai', label: 'Data & AI' },
  { id: 'devops', label: 'DevOps' },
];

export const TECHNOLOGIES: readonly Technology[] = [
  {
    id: 'angular',
    name: 'Angular',
    icon: 'devicon-angular-plain colored',
    category: 'frontend',
    description:
      'Building component-based web applications with reactive state management, routing and reusable interfaces.',
    startedAt: '2025-06',
    projectIds: ['liquid-cinema'],
  },
  {
    id: 'react',
    name: 'React',
    icon: 'devicon-react-original colored',
    category: 'frontend',
    description:
      'Developing responsive user interfaces, reusable components and interactive web applications.',
    startedAt: '2025',
    projectIds: ['vera-ai', 'co2nvert'],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    icon: 'devicon-nextjs-plain',
    category: 'frontend',
    description:
      'Building modern web applications using the App Router, TypeScript and modular application architecture.',
    startedAt: '2026',
    projectIds: ['civicos', 'co2nvert'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: 'devicon-typescript-plain colored',
    category: 'frontend',
    description:
      'Developing type-safe applications with maintainable interfaces, data models and reusable abstractions.',
    startedAt: '2025',
    projectIds: ['civicos', 'co2nvert', 'vera-ai'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    icon: 'devicon-tailwindcss-original colored',
    category: 'frontend',
    description:
      'Creating responsive layouts and consistent interfaces using utility-first styling.',
    startedAt: '2025',
    projectIds: ['liquid-cinema', 'vera-ai', 'co2nvert', 'civicos'],
  },
  {
    id: 'dotnet',
    name: 'ASP.NET Core',
    icon: 'devicon-dotnetcore-plain colored',
    category: 'backend',
    description:
      'Developing REST APIs, authentication workflows, business logic and database-backed services.',
    startedAt: '2025-06',
    projectIds: ['liquid-cinema', 'vera-ai'],
  },
  {
    id: 'spring',
    name: 'Spring Boot',
    icon: 'devicon-spring-original colored',
    category: 'backend',
    description:
      'Building Java-based backend services with REST APIs, validation, persistence and automated testing.',
    startedAt: '2026',
    projectIds: ['civicos'],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    icon: 'devicon-fastapi-plain colored',
    category: 'backend',
    description:
      'Developing Python APIs for data processing, document extraction and AI-powered services.',
    startedAt: '2025',
    projectIds: ['vera-ai', 'co2nvert'],
  },
  {
    id: 'python',
    name: 'Python',
    icon: 'devicon-python-plain colored',
    category: 'data-ai',
    description:
      'Working with data processing, ETL pipelines, document extraction and intelligent applications.',
    startedAt: '2025',
    projectIds: ['vera-ai', 'co2nvert'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    icon: 'devicon-postgresql-plain colored',
    category: 'data-ai',
    description:
      'Designing relational databases, writing SQL queries and integrating persistence layers.',
    startedAt: '2026',
    projectIds: ['civicos', 'co2nvert'],
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    icon: 'devicon-microsoftsqlserver-plain colored',
    category: 'data-ai',
    description:
      'Working with relational data models, SQL queries and database-backed applications.',
    startedAt: '2025',
    projectIds: ['liquid-cinema'],
  },
  {
    id: 'pyspark',
    name: 'PySpark',
    icon: 'devicon-apachespark-original colored',
    category: 'data-ai',
    description:
      'Exploring distributed data processing, transformations and scalable data engineering workflows.',
    startedAt: '2026-02',
    projectIds: [],
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: 'devicon-docker-plain colored',
    category: 'devops',
    description:
      'Containerizing application services and creating reproducible development environments.',
    startedAt: '2025',
    projectIds: ['civicos'],
  },
  {
    id: 'git',
    name: 'Git',
    icon: 'devicon-git-plain colored',
    category: 'devops',
    description:
      'Managing source code through feature branches, structured commits and collaborative workflows.',
    projectIds: ['liquid-cinema', 'vera-ai', 'co2nvert', 'civicos'],
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    icon: 'devicon-githubactions-plain colored',
    category: 'devops',
    description:
      'Automating build validation, code quality checks and continuous integration workflows.',
    startedAt: '2026',
    projectIds: ['civicos'],
  },
  {
    id: 'vitest',
    name: 'Vitest',
    icon: 'devicon-vitest-plain colored',
    category: 'devops',
    description:
      'Writing automated frontend tests to validate components, state and application behaviour.',
    startedAt: '2026',
    projectIds: [],
  },
];
