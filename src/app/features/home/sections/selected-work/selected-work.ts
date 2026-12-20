import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ArrowUpRight, Github, LucideAngularModule } from 'lucide-angular';

import { PROJECTS } from '../../../projects/data/projects.data';
import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';
import { ProjectCard } from '../../../../shared/components/project-card/project-card';

@Component({
  selector: 'app-selected-work',
  imports: [ProjectCard, LucideAngularModule],
  templateUrl: './selected-work.html',
  styleUrl: './selected-work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectedWork {
  protected readonly projects = PROJECTS;

  protected readonly githubUrl = PORTFOLIO_CONFIG.links.github;

  protected readonly icons = {
    arrowUpRight: ArrowUpRight,
    github: Github,
  };
}
