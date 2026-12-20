import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ExperienceTimeline } from './components/experience-timeline/experience-timeline';

import { ExperienceDetails } from './components/experience-details/experience-details';
import { EXPERIENCE_CATEGORIES, EXPERIENCE_ENTRIES } from './experience.data';

import type { ExperienceCategory } from './experience.model';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExperienceTimeline, ExperienceDetails],
})
export class Experience {
  protected readonly categories = EXPERIENCE_CATEGORIES;

  protected readonly activeCategory = signal<ExperienceCategory>('experience');

  protected readonly selectedId = signal<string>(EXPERIENCE_ENTRIES[0].id);

  protected readonly filteredEntries = computed(() =>
    EXPERIENCE_ENTRIES.filter((entry) => entry.category === this.activeCategory()).sort((a, b) =>
      b.startedAt.localeCompare(a.startedAt),
    ),
  );

  protected readonly selectedEntry = computed(
    () =>
      this.filteredEntries().find((entry) => entry.id === this.selectedId()) ??
      this.filteredEntries()[0],
  );

  protected selectCategory(category: ExperienceCategory): void {
    this.activeCategory.set(category);

    const selected = this.selectedEntry();

    if (selected) {
      this.selectedId.set(selected.id);
    }
  }

  protected selectEntry(id: string): void {
    this.selectedId.set(id);
  }
}
