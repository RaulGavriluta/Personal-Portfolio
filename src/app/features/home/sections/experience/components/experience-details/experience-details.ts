import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  FolderCode,
  MapPin,
  Trophy,
  LucideAngularModule,
} from 'lucide-angular';

import type { ExperienceEntry } from '../../experience.model';

import { formatExperiencePeriod } from '../../utils/experience-date.util';

import { PROJECTS } from '../../../../../projects/data/projects.data';

@Component({
  selector: 'app-experience-details',
  imports: [LucideAngularModule],
  templateUrl: './experience-details.html',
  styleUrl: './experience-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceDetails {
  readonly entry = input.required<ExperienceEntry>();

  protected readonly logoFailed = signal(false);

  protected readonly icons = {
    arrowRight: ArrowRight,
    arrowUpRight: ArrowUpRight,
    calendar: CalendarDays,
    location: MapPin,
    folder: FolderCode,
    experience: BriefcaseBusiness,
    achievement: Trophy,
    certification: Award,
  };

  protected readonly categoryLabels = {
    experience: 'Professional experience',
    achievement: 'Achievement',
    certification: 'Certification',
  } as const;

  protected readonly highlightLabels = {
    experience: 'Key contributions',
    achievement: 'Project highlights',
    certification: 'Credential details',
  } as const;

  protected readonly period = computed(() =>
    formatExperiencePeriod(this.entry().startedAt, this.entry().endedAt),
  );

  protected readonly relatedProject = computed(() =>
    PROJECTS.find((project) => project.id === this.entry().projectId),
  );
}
