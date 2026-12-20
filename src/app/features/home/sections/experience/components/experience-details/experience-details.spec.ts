import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { ExperienceDetails } from './experience-details';
import { EXPERIENCE_ENTRIES } from '../../experience.data';

describe('ExperienceDetails', () => {
  let fixture: ComponentFixture<ExperienceDetails>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperienceDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceDetails);
    element = fixture.nativeElement;

    fixture.componentRef.setInput(
      'entry',
      EXPERIENCE_ENTRIES.find((entry) => entry.id === 'ibm'),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the organization', () => {
    expect(element.textContent).toContain('IBM');
  });

  it('should display the role', () => {
    expect(element.textContent).toContain('Frontend Developer Intern');
  });

  it('should display the experience period', () => {
    expect(element.textContent).toContain('Jul — Aug 2026');
  });

  it('should display key contributions', () => {
    expect(element.querySelector('.experience-details__highlights')).not.toBeNull();
  });

  it('should display technologies', () => {
    const technologies = element.querySelector('.experience-details__technologies');

    expect(technologies?.textContent).toContain('React');
    expect(technologies?.textContent).toContain('TypeScript');
  });

  it('should hide distinctions for regular experience', () => {
    expect(element.querySelector('.experience-details__distinction')).toBeNull();
  });

  it('should display an achievement distinction', () => {
    fixture.componentRef.setInput(
      'entry',
      EXPERIENCE_ENTRIES.find((entry) => entry.id === 'siemens-hackathon'),
    );

    fixture.detectChanges();

    const distinction = element.querySelector('.experience-details__distinction');

    expect(distinction?.textContent).toContain('2nd Place');
  });

  it('should display the related project', () => {
    fixture.componentRef.setInput(
      'entry',
      EXPERIENCE_ENTRIES.find((entry) => entry.id === 'scss-2026'),
    );

    fixture.detectChanges();

    const project = element.querySelector('.experience-details__related');

    expect(project?.textContent).toContain('CO2nvert');
  });
});
