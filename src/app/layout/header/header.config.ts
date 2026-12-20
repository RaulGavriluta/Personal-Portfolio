export interface NavigationItem {
  readonly label: string;
  readonly fragment: string;
}

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    label: 'Work',
    fragment: 'work',
  },
  {
    label: 'About',
    fragment: 'about',
  },
  {
    label: 'Contact',
    fragment: 'contact',
  },
];
