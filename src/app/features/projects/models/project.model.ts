export type ProjectStatus = 'in-progress' | 'completed';

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly caption?: string;
  readonly width: number;
  readonly height: number;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly year: number;
  readonly status: ProjectStatus;
  readonly featured?: boolean;
  readonly achievement?: string;
  readonly image?: ProjectImage;
  readonly repositoryUrl?: string;
  readonly demoUrl?: string;
  readonly overview?: string;
  readonly role?: string;
  readonly projectType?: string;
  readonly features?: readonly string[];
  readonly gallery?: readonly ProjectImage[];
}
