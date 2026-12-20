import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Footer } from './footer';
import { PORTFOLIO_CONFIG } from '../../core/config/portfolio.config';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render a semantic footer', () => {
    expect(element.querySelector('footer')).not.toBeNull();
  });

  it('should display the configured brand', () => {
    const brand = element.querySelector('.footer__brand');

    expect(brand?.textContent?.trim()).toBe(
      PORTFOLIO_CONFIG.initials,
    );
  });

  it('should display the configured name', () => {
    const copyright = element.querySelector(
      '.footer__copyright',
    );

    expect(copyright?.textContent).toContain(
      PORTFOLIO_CONFIG.name,
    );
  });

  it('should display the current year', () => {
    const copyright = element.querySelector(
      '.footer__copyright',
    );

    expect(copyright?.textContent).toContain(
      String(new Date().getFullYear()),
    );
  });

  it('should scroll smoothly to the top', () => {
    const scrollSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => undefined);

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
      }),
    );

    const button = element.querySelector<HTMLButtonElement>(
      '.footer__back-to-top',
    );

    expect(button).not.toBeNull();

    button?.click();

    expect(scrollSpy).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    });
  });

  it('should respect reduced motion preferences', () => {
    const scrollSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => undefined);

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
      }),
    );

    const button = element.querySelector<HTMLButtonElement>(
      '.footer__back-to-top',
    );

    expect(button).not.toBeNull();

    button?.click();

    expect(scrollSpy).toHaveBeenCalledWith({
      top: 0,
      behavior: 'instant',
    });
  });
});