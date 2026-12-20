import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { LucideAngularModule, Monitor, Moon, Sun } from 'lucide-angular';

import { ThemeService } from '../../../core/theme/theme.service';
import { ThemePreference } from '../../../core/theme/theme.types';

@Component({
  selector: 'app-theme-toggle',
  imports: [LucideAngularModule],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  private readonly themeService = inject(ThemeService);

  protected readonly preference = this.themeService.preference;

  protected readonly options = [
    {
      value: 'light',
      label: 'Light theme',
      icon: Sun,
    },
    {
      value: 'system',
      label: 'System theme',
      icon: Monitor,
    },
    {
      value: 'dark',
      label: 'Dark theme',
      icon: Moon,
    },
  ] as const;

  protected selectTheme(preference: ThemePreference): void {
    this.themeService.setPreference(preference);
  }
}
