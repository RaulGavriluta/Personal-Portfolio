import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeService } from './theme.service';
import { THEME_STORAGE_KEY } from './theme.types';

describe('ThemeService', () => {
  let mediaQuery: MediaQueryList;

  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);

    mediaQuery = {
      matches: false,
      media: '(prefers-color-scheme: dark)',
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };

    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => mediaQuery),
    );

    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.removeItem(THEME_STORAGE_KEY);
    delete document.documentElement.dataset['theme'];
    vi.unstubAllGlobals();
  });

  it('should default to the system preference', () => {
    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('light');
  });

  it('should apply the dark theme', () => {
    const service = TestBed.inject(ThemeService);

    service.setPreference('dark');

    expect(service.resolvedTheme()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('should persist the selected preference', () => {
    const service = TestBed.inject(ThemeService);

    service.setPreference('light');

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('should restore a persisted preference', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');

    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
  });

  it('should ignore invalid persisted preferences', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'invalid');

    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
  });

  it('should resolve the dark system theme', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ ...mediaQuery, matches: true })),
    );

    const service = TestBed.inject(ThemeService);

    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('dark');
  });

  it('should react to system theme changes', () => {
    const service = TestBed.inject(ThemeService);

    const listener = vi.mocked(mediaQuery.addEventListener).mock.calls[0][1];

    if (typeof listener !== 'function') {
      throw new Error('Expected a media query listener');
    }

    listener({ matches: true } as MediaQueryListEvent);

    expect(service.resolvedTheme()).toBe('dark');
  });
});
