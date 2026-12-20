import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { ProjectGallery } from './project-gallery';
import type { ProjectImage } from '../../models/project.model';

const MOCK_IMAGES: readonly ProjectImage[] = [
  {
    src: '/images/test/dashboard.webp',
    alt: 'Dashboard screenshot',
    caption: 'Dashboard',
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/test/documents.webp',
    alt: 'Documents screenshot',
    caption: 'Documents',
    width: 1920,
    height: 1080,
  },
  {
    src: '/images/test/emissions.webp',
    alt: 'Emissions screenshot',
    caption: 'Emissions',
    width: 1920,
    height: 1080,
  },
];

describe('ProjectGallery', () => {
  let fixture: ComponentFixture<ProjectGallery>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectGallery],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectGallery);

    fixture.componentRef.setInput('projectTitle', 'CO2nvert');
    fixture.componentRef.setInput('images', MOCK_IMAGES);

    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  function click(selector: string): void {
    const button = element.querySelector<HTMLButtonElement>(selector);

    expect(button).not.toBeNull();

    button?.click();

    fixture.detectChanges();
  }

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the first screenshot', () => {
    const image = element.querySelector<HTMLImageElement>('.gallery__preview img');

    expect(image?.alt).toBe('Dashboard screenshot');
  });

  it('should render all thumbnails', () => {
    const thumbnails = element.querySelectorAll('.gallery__thumbnail');

    expect(thumbnails.length).toBe(MOCK_IMAGES.length);
  });

  it('should navigate to the next screenshot', () => {
    click('.gallery__navigation [aria-label="Next screenshot"]');

    expect(element.querySelector('.gallery__caption')?.textContent).toContain('Documents');
  });

  it('should navigate to the previous screenshot', () => {
    click('.gallery__navigation [aria-label="Previous screenshot"]');

    expect(element.querySelector('.gallery__caption')?.textContent).toContain('Emissions');
  });

  it('should select a screenshot using its thumbnail', () => {
    click('.gallery__thumbnail:nth-child(2)');

    expect(element.querySelector('.gallery__caption')?.textContent).toContain('Documents');
  });

  it('should mark the selected thumbnail as active', () => {
    click('.gallery__thumbnail:nth-child(2)');

    const activeThumbnail = element.querySelector('.gallery__thumbnail--active');

    expect(activeThumbnail?.getAttribute('aria-pressed')).toBe('true');
  });

  it('should hide navigation for a single screenshot', () => {
    fixture.componentRef.setInput('images', [MOCK_IMAGES[0]]);
    fixture.detectChanges();

    expect(element.querySelector('.gallery__navigation')).toBeNull();

    expect(element.querySelector('.gallery__thumbnails')).toBeNull();
  });

  it('should display a placeholder when no images exist', () => {
    fixture.componentRef.setInput('images', []);
    fixture.detectChanges();

    expect(element.querySelector('.gallery__placeholder')).not.toBeNull();

    expect(element.querySelector('.gallery__preview')).toBeNull();
  });

  it('should support keyboard navigation', () => {
    const gallery = element.querySelector('.gallery');

    gallery?.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'ArrowRight',
        bubbles: true,
        cancelable: true,
      }),
    );

    fixture.detectChanges();

    expect(element.querySelector('.gallery__caption')?.textContent).toContain('Documents');
  });
});
