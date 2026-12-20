import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  inject,
} from '@angular/core';

import {
  ArrowUp,
  LucideAngularModule,
} from 'lucide-angular';

import { PORTFOLIO_CONFIG } from '../../core/config/portfolio.config';

@Component({
  selector: 'app-footer',
  imports: [LucideAngularModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly document = inject(DOCUMENT);

  protected readonly portfolio = PORTFOLIO_CONFIG;
  protected readonly currentYear = new Date().getFullYear();

  protected readonly icons = {
    arrowUp: ArrowUp,
  };

  protected scrollToTop(): void {
    const window = this.document.defaultView;

    if (!window) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }
}