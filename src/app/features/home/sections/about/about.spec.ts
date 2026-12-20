import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { About } from './about';
import { ABOUT_DATA } from './about.data';
import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';

describe('About', () => {
  let fixture: ComponentFixture<About>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the about section', () => {
    expect(element.querySelector('#about')).not.toBeNull();
  });

  it('should display the education information', () => {
    expect(element.textContent).toContain(ABOUT_DATA.education.degree);
    expect(element.textContent).toContain(ABOUT_DATA.education.university);
  });

  it('should render all highlights', () => {
    expect(element.querySelectorAll('.about__highlight').length).toBe(ABOUT_DATA.highlights.length);
  });

  it('should provide a resume link', () => {
    const link = element.querySelector<HTMLAnchorElement>('.about__resume');

    expect(link?.getAttribute('href')).toBe(PORTFOLIO_CONFIG.links.resume);
  });

  it('should display a placeholder when the portrait is unavailable', () => {
    if (!ABOUT_DATA.portrait.available) {
      expect(element.querySelector('.about__placeholder')).not.toBeNull();
    }
  });
});
