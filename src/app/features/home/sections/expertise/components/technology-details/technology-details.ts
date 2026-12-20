import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { ArrowUpRight, CalendarDays, FolderCode, LucideAngularModule } from 'lucide-angular';

import { PROJECTS } from '../../../../../projects/data/projects.data';
import { TECHNOLOGY_CATEGORIES } from '../../expertise.data';
import type { Technology } from '../../expertise.model';

@Component({
  selector: 'app-technology-details',
  imports: [LucideAngularModule],
  templateUrl: './technology-details.html',
  styleUrl: './technology-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologyDetails {
  readonly technology = input.required<Technology>();

  protected readonly icons = {
    arrowUpRight: ArrowUpRight,
    calendar: CalendarDays,
    folder: FolderCode,
  };

  protected readonly categoryLabel = computed(
    () =>
      TECHNOLOGY_CATEGORIES.find((category) => category.id === this.technology().category)?.label ??
      '',
  );

  protected readonly projects = computed(() =>
    PROJECTS.filter((project) => this.technology().projectIds.includes(project.id)),
  );

  protected readonly startedLabel = computed(() => {
    const startedAt = this.technology().startedAt;

    if (!startedAt) {
      return null;
    }

    if (startedAt.length === 4) {
      return startedAt;
    }

    const [year, month] = startedAt.split('-');

    const date = new Date(Number(year), Number(month) - 1, 1);

    return new Intl.DateTimeFormat('en', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  });
}
