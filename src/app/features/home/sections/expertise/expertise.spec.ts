import { ComponentFixture, TestBed } from '@angular/core/testing';

import { beforeEach, describe, expect, it } from 'vitest';

import { Expertise } from './expertise';

describe('Expertise', () => {
  let fixture: ComponentFixture<Expertise>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Expertise],
    }).compileComponents();

    fixture = TestBed.createComponent(Expertise);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the expertise section', () => {
    expect(element.querySelector('#expertise')).not.toBeNull();
  });

  it('should render the technology explorer', () => {
    expect(element.querySelector('app-technology-explorer')).not.toBeNull();
  });
});
