import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ExperienceTimeline } from './experience-timeline';
import { EXPERIENCE_ENTRIES } from '../../experience.data';

describe('ExperienceTimeline', () => {
  let fixture: ComponentFixture<ExperienceTimeline>;
  let element: HTMLElement;

  const entries = EXPERIENCE_ENTRIES.filter((entry) => entry.category === 'experience');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceTimeline],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceTimeline);
    element = fixture.nativeElement;

    fixture.componentRef.setInput('entries', entries);
    fixture.componentRef.setInput('selectedId', 'ibm');

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all provided entries', () => {
    expect(element.querySelectorAll('.timeline__item').length).toBe(entries.length);
  });

  it('should mark the selected entry', () => {
    const selected = element.querySelector('.timeline__item--selected');

    expect(selected?.textContent).toContain('IBM');
  });

  it('should emit the selected entry id', () => {
    const listener = vi.fn();

    fixture.componentInstance.entrySelected.subscribe(listener);

    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('.timeline__button'));

    buttons.find((button) => button.textContent?.includes('Endava'))?.click();

    expect(listener).toHaveBeenCalledWith('endava');
  });

  it('should expose the selected state for accessibility', () => {
    const selected = element.querySelector('.timeline__button[aria-pressed="true"]');

    expect(selected?.textContent).toContain('IBM');
  });

  it('should display a fallback when a logo fails', () => {
    const image = element.querySelector<HTMLImageElement>('.timeline__logo img');

    expect(image).not.toBeNull();

    image?.dispatchEvent(new Event('error'));

    fixture.detectChanges();

    const selectedLogo = element.querySelector('.timeline__item--selected .timeline__logo');

    expect(selectedLogo?.querySelector('img')).toBeNull();

    expect(selectedLogo?.querySelector('lucide-icon')).not.toBeNull();
  });
});
