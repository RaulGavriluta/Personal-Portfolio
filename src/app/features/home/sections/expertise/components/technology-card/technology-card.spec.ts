import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { TechnologyCard } from './technology-card';
import { TECHNOLOGIES } from '../../expertise.data';

describe('TechnologyCard', () => {
  let fixture: ComponentFixture<TechnologyCard>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnologyCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnologyCard);
    element = fixture.nativeElement;

    fixture.componentRef.setInput('technology', TECHNOLOGIES[0]);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the technology name', () => {
    expect(element.textContent).toContain(TECHNOLOGIES[0].name);
  });

  it('should reflect the selected state', () => {
    fixture.componentRef.setInput('selected', true);
    fixture.detectChanges();

    const button = element.querySelector('button');

    expect(button?.getAttribute('aria-pressed')).toBe('true');
  });

  it('should emit the selected technology id', () => {
    const listener = vi.fn();

    fixture.componentInstance.technologySelected.subscribe(listener);

    element.querySelector('button')?.click();

    expect(listener).toHaveBeenCalledWith(TECHNOLOGIES[0].id);
  });
});
