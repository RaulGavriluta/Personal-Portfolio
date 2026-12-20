import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { NgOptimizedImage } from '@angular/common';

import { ArrowUpRight, Github, LucideAngularModule } from 'lucide-angular';
import { RouterLink } from '@angular/router';
import type { Project } from '../../../features/projects/models/project.model';

@Component({
  selector: 'app-project-card',
  imports: [NgOptimizedImage, LucideAngularModule, RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();

  protected readonly icons = {
    arrowUpRight: ArrowUpRight,
    github: Github,
  };
}
