import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';
import { provideRouter } from '@angular/router';
import { SelectedWork } from './selected-work';
import { PROJECTS } from '../../../projects/data/projects.data';

describe('SelectedWork', () => {
  let fixture: ComponentFixture<SelectedWork>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedWork],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectedWork);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all selected projects', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);
  });

  it('should render a featured project', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.selected-work__featured').length).toBe(1);
  });
});
