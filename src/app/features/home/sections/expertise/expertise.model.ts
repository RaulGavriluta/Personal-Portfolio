export type TechnologyCategory = 'frontend' | 'backend' | 'data-ai' | 'devops';

export type TechnologyFilter = 'all' | TechnologyCategory;

export interface Technology {
  readonly id: string;
  readonly name: string;
  readonly icon: string;
  readonly category: TechnologyCategory;
  readonly description: string;
  readonly startedAt?: string;
  readonly projectIds: readonly string[];
}

export interface TechnologyCategoryOption {
  readonly id: TechnologyFilter;
  readonly label: string;
}
