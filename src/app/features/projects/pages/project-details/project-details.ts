import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ProjectGallery } from '../../components/project-gallery/project-gallery';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Check,
  Github,
  Trophy,
  LucideAngularModule,
} from 'lucide-angular';

import { PROJECTS } from '../../data/projects.data';

@Component({
  selector: 'app-project-details',
  imports: [RouterLink, LucideAngularModule, ProjectGallery],
  templateUrl: './project-details.html',
  styleUrl: './project-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetails {
  private readonly route = inject(ActivatedRoute);

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly projectId = computed(() => this.paramMap().get('id'));

  protected readonly project = computed(() =>
    PROJECTS.find((project) => project.id === this.projectId()),
  );

  protected readonly nextProject = computed(() => {
    const currentIndex = PROJECTS.findIndex((project) => project.id === this.projectId());

    if (currentIndex === -1 || PROJECTS.length < 2) {
      return undefined;
    }

    return PROJECTS[(currentIndex + 1) % PROJECTS.length];
  });

  protected readonly icons = {
    back: ArrowLeft,
    external: ArrowUpRight,
    next: ArrowRight,
    check: Check,
    github: Github,
    trophy: Trophy,
  };
}
