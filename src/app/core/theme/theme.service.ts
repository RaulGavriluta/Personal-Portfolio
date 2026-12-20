import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import {
  DARK_MODE_MEDIA_QUERY,
  isThemePreference,
  THEME_STORAGE_KEY,
  Theme,
  ThemePreference,
} from './theme.types';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly preferenceState = signal<ThemePreference>('system');
  private readonly systemThemeState = signal<Theme>('light');

  readonly preference = this.preferenceState.asReadonly();

  readonly resolvedTheme = computed<Theme>(() => {
    const preference = this.preference();

    return preference === 'system' ? this.systemThemeState() : preference;
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.initialize();
    }
  }

  setPreference(preference: ThemePreference): void {
    this.preferenceState.set(preference);
    this.persistPreference(preference);
    this.applyTheme();
  }

  private initialize(): void {
    const window = this.document.defaultView;

    if (!window) {
      return;
    }

    const mediaQuery = window.matchMedia(DARK_MODE_MEDIA_QUERY);

    this.systemThemeState.set(mediaQuery.matches ? 'dark' : 'light');

    this.preferenceState.set(this.readPreference());
    this.applyTheme();

    const handleSystemThemeChange = (event: MediaQueryListEvent): void => {
      this.systemThemeState.set(event.matches ? 'dark' : 'light');
      this.applyTheme();
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    this.destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    });
  }

  private applyTheme(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.document.documentElement.dataset['theme'] = this.resolvedTheme();
  }

  private readPreference(): ThemePreference {
    try {
      const value = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);

      return isThemePreference(value) ? value : 'system';
    } catch {
      return 'system';
    }
  }

  private persistPreference(preference: ThemePreference): void {
    try {
      this.document.defaultView?.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Theme switching remains available when storage is restricted.
    }
  }
}
