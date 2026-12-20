import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';

import {
  BriefcaseBusiness,
  Award,
  Trophy,
  LucideAngularModule,
  ChevronRight,
} from 'lucide-angular';

import type { ExperienceEntry } from '../../experience.model';

import { formatExperiencePeriod } from '../../utils/experience-date.util';

@Component({
  selector: 'app-experience-timeline',
  imports: [LucideAngularModule],
  templateUrl: './experience-timeline.html',
  styleUrl: './experience-timeline.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceTimeline {
  readonly entries = input.required<readonly ExperienceEntry[]>();
  readonly selectedId = input.required<string>();

  readonly entrySelected = output<string>();

  protected readonly failedLogos = signal<ReadonlySet<string>>(new Set<string>());

  protected readonly formatPeriod = formatExperiencePeriod;

  protected readonly icons = {
    arrow: ChevronRight,
    experience: BriefcaseBusiness,
    achievement: Trophy,
    certification: Award,
  };

  protected markLogoFailed(id: string): void {
    this.failedLogos.update((previous) => new Set([...previous, id]));
  }
}
