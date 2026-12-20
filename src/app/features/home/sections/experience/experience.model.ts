export type ExperienceCategory = 'experience' | 'achievement' | 'certification';

export interface ExperienceEntry {
  readonly id: string;
  readonly category: ExperienceCategory;

  readonly organization: string;
  readonly title: string;

  readonly startedAt: string;
  readonly endedAt?: string;

  readonly location?: string;
  readonly logo?: string;
  readonly websiteUrl?: string;

  readonly description: string;
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];

  readonly distinction?: string;
  readonly projectId?: string;
  readonly credentialUrl?: string;
}

export interface ExperienceCategoryOption {
  readonly id: ExperienceCategory;
  readonly label: string;
}
