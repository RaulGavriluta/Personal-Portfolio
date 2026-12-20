import type { Routes } from '@angular/router';

import { Shell } from './layout/shell/shell';
import { projectTitleResolver } from './features/projects/resolvers/project-title.resolver';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        title: 'Raul Gavriluta — Software Engineering Portfolio',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
      {
        path: 'projects/:id',
        title: projectTitleResolver,
        loadComponent: () =>
          import('./features/projects/pages/project-details/project-details').then(
            (m) => m.ProjectDetails,
          ),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
