import type { ResolveFn } from '@angular/router';

import { PORTFOLIO_CONFIG } from '../../../core/config/portfolio.config';
import { PROJECTS } from '../data/projects.data';

export const projectTitleResolver: ResolveFn<string> = (route) => {
  const projectId = route.paramMap.get('id');

  const project = PROJECTS.find((item) => item.id === projectId);

  const title = project?.title ?? 'Project not found';

  return `${title} — ${PORTFOLIO_CONFIG.name}`;
};
