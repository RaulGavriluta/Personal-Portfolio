import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { Experience } from './experience';
import { EXPERIENCE_ENTRIES } from './experience.data';

describe('Experience', () => {
  let fixture: ComponentFixture<Experience>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experience],
    }).compileComponents();

    fixture = TestBed.createComponent(Experience);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  function selectCategory(label: string): void {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('.experience__filter'));

    buttons.find((button) => button.textContent?.trim() === label)?.click();

    fixture.detectChanges();
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the experience section', () => {
    expect(element.querySelector('#experience')).not.toBeNull();
  });

  it('should initially display professional experience', () => {
    const expected = EXPERIENCE_ENTRIES.filter((entry) => entry.category === 'experience');

    expect(element.querySelectorAll('.timeline__item').length).toBe(expected.length);
  });

  it('should filter achievements', () => {
    selectCategory('Achievements');

    const expected = EXPERIENCE_ENTRIES.filter((entry) => entry.category === 'achievement');

    expect(element.querySelectorAll('.timeline__item').length).toBe(expected.length);
  });

  it('should filter certifications', () => {
    selectCategory('Certifications');

    const details = element.querySelector('app-experience-details');

    expect(details?.textContent).toContain('Oracle');
  });

  it('should select the most recent achievement', () => {
    selectCategory('Achievements');

    const details = element.querySelector('app-experience-details');

    expect(details?.textContent).toContain('SCSS 2026');
  });

  it('should update details when selecting an entry', () => {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('.timeline__button'));

    buttons.find((button) => button.textContent?.includes('Endava'))?.click();

    fixture.detectChanges();

    const details = element.querySelector('app-experience-details');

    expect(details?.textContent).toContain('Data Engineer Intern');
  });
});
