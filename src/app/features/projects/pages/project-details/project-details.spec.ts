import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { ProjectDetails } from './project-details';
import { PROJECTS } from '../../data/projects.data';
import { Title } from '@angular/platform-browser';

import { projectTitleResolver } from '../../resolvers/project-title.resolver';
import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';
describe('ProjectDetails', () => {
  let harness: RouterTestingHarness;

  const project = PROJECTS[0];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'projects/:id',
            component: ProjectDetails,
            title: projectTitleResolver,
          },
        ]),
      ],
    }).compileComponents();

    harness = await RouterTestingHarness.create();
  });

  it('should create', async () => {
    const component = await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    expect(component).toBeTruthy();
  });

  it('should display the project title', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const heading = harness.routeNativeElement?.querySelector('h1');

    expect(heading?.textContent).toContain(project.title);
  });

  it('should display the project description', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const description = harness.routeNativeElement?.querySelector('.project-details__description');

    expect(description?.textContent).toContain(project.description);
  });

  it('should render the project gallery', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    expect(harness.routeNativeElement?.querySelector('app-project-gallery')).not.toBeNull();
  });

  it('should render the next project link', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const nextLink = harness.routeNativeElement?.querySelector('.project-details__next');

    expect(nextLink?.getAttribute('href')).toBe(`/projects/${PROJECTS[1].id}`);
  });

  it('should update the content when navigating to another project', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const nextProject = PROJECTS[1];

    await harness.navigateByUrl(`/projects/${nextProject.id}`, ProjectDetails);

    const heading = harness.routeNativeElement?.querySelector('h1');

    expect(heading?.textContent).toContain(nextProject.title);
  });

  it('should display a not found state for an invalid project', async () => {
    await harness.navigateByUrl('/projects/invalid-project', ProjectDetails);

    expect(harness.routeNativeElement?.querySelector('.project-details__not-found')).not.toBeNull();
  });

  it('should provide navigation back to selected work', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const backLink = harness.routeNativeElement?.querySelector('.project-details__back');

    expect(backLink?.getAttribute('href')).toBe('/#work');
  });
  it('should set the document title for a valid project', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const title = TestBed.inject(Title);

    expect(title.getTitle()).toBe(`${project.title} — ${PORTFOLIO_CONFIG.name}`);
  });

  it('should update the document title when navigating between projects', async () => {
    await harness.navigateByUrl(`/projects/${project.id}`, ProjectDetails);

    const nextProject = PROJECTS[1];

    await harness.navigateByUrl(`/projects/${nextProject.id}`, ProjectDetails);

    const title = TestBed.inject(Title);

    expect(title.getTitle()).toBe(`${nextProject.title} — ${PORTFOLIO_CONFIG.name}`);
  });

  it('should set a fallback title for an invalid project', async () => {
    await harness.navigateByUrl('/projects/invalid-project', ProjectDetails);

    const title = TestBed.inject(Title);

    expect(title.getTitle()).toBe(`Project not found — ${PORTFOLIO_CONFIG.name}`);
  });
});
