import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NgxFlickeringGridComponent } from '@omnedia/ngx-flickering-grid';
import { beforeEach, describe, expect, it } from 'vitest';

import { Home } from './home';
import { Hero } from './sections/hero/hero';
import { FlickeringGridMock } from '../../../testing/mocks/flickering-grid.mock';
describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    })
      .overrideComponent(Hero, {
        remove: {
          imports: [NgxFlickeringGridComponent],
        },
        add: {
          imports: [FlickeringGridMock],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(Home);
    element = fixture.nativeElement;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero section', () => {
    expect(element.querySelector('app-hero')).not.toBeNull();
  });

  it('should render the about section', () => {
    expect(element.querySelector('app-about')).not.toBeNull();
  });
  it('should render the expertise section', () => {
    expect(element.querySelector('app-expertise')).not.toBeNull();
  });
  it('should render the experience section', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('app-experience')).not.toBeNull();
  });
});
