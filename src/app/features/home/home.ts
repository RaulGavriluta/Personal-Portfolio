import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SelectedWork } from './sections/selected-work/selected-work';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Expertise } from './sections/expertise/expertise';
import { Experience } from './sections/experience/experience';
@Component({
  selector: 'app-home',
  imports: [Hero, SelectedWork, About, Expertise, Experience],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
