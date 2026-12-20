import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { TechnologyDetails } from './technology-details';
import { TECHNOLOGIES } from '../../expertise.data';

describe('TechnologyDetails', () => {
  let fixture: ComponentFixture<TechnologyDetails>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnologyDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnologyDetails);
    element = fixture.nativeElement;

    fixture.componentRef.setInput('technology', TECHNOLOGIES[0]);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the technology name', () => {
    expect(element.textContent).toContain('Angular');
  });

  it('should display the associated project', () => {
    expect(element.textContent).toContain('LiquidCinema');
  });

  it('should display the starting date', () => {
    expect(element.textContent).toContain('June 2025');
  });

  it('should hide experience when no date is available', () => {
    fixture.componentRef.setInput('technology', {
      ...TECHNOLOGIES[0],
      startedAt: undefined,
    });

    fixture.detectChanges();

    expect(element.querySelector('.technology-details__experience')).toBeNull();
  });
  it('should display year-only starting dates', () => {
    fixture.componentRef.setInput('technology', {
      ...TECHNOLOGIES[0],
      startedAt: '2025',
    });

    fixture.detectChanges();

    const experience = element.querySelector('.technology-details__experience');

    expect(experience?.textContent).toContain('2025');
  });
});
