import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { TechnologyExplorer } from './technology-explorer';
import { TECHNOLOGIES } from '../../expertise.data';

describe('TechnologyExplorer', () => {
  let fixture: ComponentFixture<TechnologyExplorer>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnologyExplorer],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnologyExplorer);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  function selectFilter(label: string): void {
    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('.explorer__filter'));

    buttons.find((button) => button.textContent?.trim() === label)?.click();

    fixture.detectChanges();
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initially display all technologies', () => {
    expect(element.querySelectorAll('app-technology-card').length).toBe(TECHNOLOGIES.length);
  });

  it('should filter technologies by category', () => {
    selectFilter('Backend');

    const expected = TECHNOLOGIES.filter((technology) => technology.category === 'backend');

    expect(element.querySelectorAll('app-technology-card').length).toBe(expected.length);
  });

  it('should automatically select a technology after filtering', () => {
    selectFilter('Backend');

    const details = element.querySelector('app-technology-details');

    expect(details?.textContent).toContain('ASP.NET Core');
  });

  it('should update details when selecting a technology', () => {
    const cards = Array.from(element.querySelectorAll<HTMLButtonElement>('.technology-card'));

    cards.find((card) => card.textContent?.trim() === 'React')?.click();

    fixture.detectChanges();

    const heading = element.querySelector('app-technology-details h3');

    expect(heading?.textContent?.trim()).toBe('React');
  });

  it('should restore all technologies', () => {
    selectFilter('Backend');
    selectFilter('All technologies');

    expect(element.querySelectorAll('app-technology-card').length).toBe(TECHNOLOGIES.length);
  });
});
