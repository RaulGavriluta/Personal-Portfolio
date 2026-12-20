import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { Hero } from './hero';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the main headline', () => {
    const heading = element.querySelector('h1');

    expect(heading?.textContent).toContain('Building software.');

    expect(heading?.textContent).toContain('Solving problems');
  });

  it('should display the portfolio owner name', () => {
    const eyebrow = element.querySelector('.hero__eyebrow');

    expect(eyebrow?.textContent).toContain('Raul Gavriluță');
  });

  it('should provide a link to selected work', () => {
    const link = element.querySelector('.hero__primary-action');

    expect(link?.getAttribute('href')).toBe('/#work');
  });

  it('should provide a GitHub profile link', () => {
    const link = element.querySelector('.hero__social-action');

    expect(link?.getAttribute('href')).toBe('https://github.com/RaulGavriluta');
  });

  it('should hide decorative artwork from assistive technology', () => {
    const artwork = element.querySelector('.hero__visual');

    expect(artwork?.getAttribute('aria-hidden')).toBe('true');
  });
});
