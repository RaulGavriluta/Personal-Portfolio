export type Theme = 'light' | 'dark';

export type ThemePreference = Theme | 'system';

export const THEME_STORAGE_KEY = 'portfolio.theme';

export const DARK_MODE_MEDIA_QUERY = '(prefers-color-scheme: dark)';

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}
