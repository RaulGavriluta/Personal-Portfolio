import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';
import { provideRouter } from '@angular/router';
import { ProjectCard } from './project-card';
import { PROJECTS } from '../../../features/projects/data/projects.data';

describe('ProjectCard', () => {
  let fixture: ComponentFixture<ProjectCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);

    fixture.componentRef.setInput('project', PROJECTS[0]);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the project title', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h3')?.textContent).toContain('CO2nvert');
  });

  it('should display the project technologies', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Next.js');
    expect(element.textContent).toContain('Python');
  });

  it('should apply the featured layout', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('.project-card--featured')).not.toBeNull();
  });
});
