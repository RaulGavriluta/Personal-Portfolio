import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from '../../expertise.data';

import type { TechnologyFilter } from '../../expertise.model';

import { TechnologyCard } from '../technology-card/technology-card';
import { TechnologyDetails } from '../technology-details/technology-details';

@Component({
  selector: 'app-technology-explorer',
  imports: [TechnologyCard, TechnologyDetails],
  templateUrl: './technology-explorer.html',
  styleUrl: './technology-explorer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologyExplorer {
  protected readonly categories = TECHNOLOGY_CATEGORIES;

  protected readonly activeFilter = signal<TechnologyFilter>('all');

  protected readonly selectedId = signal<string>(TECHNOLOGIES[0].id);

  protected readonly filteredTechnologies = computed(() => {
    const filter = this.activeFilter();

    return filter === 'all'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((technology) => technology.category === filter);
  });

  protected readonly selectedTechnology = computed(
    () =>
      this.filteredTechnologies().find((technology) => technology.id === this.selectedId()) ??
      this.filteredTechnologies()[0],
  );

  protected selectFilter(filter: TechnologyFilter): void {
    this.activeFilter.set(filter);

    const selected = this.selectedTechnology();

    if (selected) {
      this.selectedId.set(selected.id);
    }
  }

  protected selectTechnology(id: string): void {
    this.selectedId.set(id);
  }
}
