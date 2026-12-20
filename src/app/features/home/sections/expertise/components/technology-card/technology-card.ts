import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { Technology } from '../../expertise.model';

@Component({
  selector: 'app-technology-card',
  templateUrl: './technology-card.html',
  styleUrl: './technology-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologyCard {
  readonly technology = input.required<Technology>();
  readonly selected = input(false);

  readonly technologySelected = output<string>();
  protected updateSpotlight(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    const element = event.currentTarget as HTMLElement;
    const rect = element.getBoundingClientRect();

    element.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);

    element.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
  }
}
