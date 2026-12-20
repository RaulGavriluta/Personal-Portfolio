import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SelectedWork } from './sections/selected-work/selected-work';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Expertise } from './sections/expertise/expertise';
import { Experience } from './sections/experience/experience';
import { Contact } from './sections/contact/contact';
@Component({
  selector: 'app-home',
  imports: [Hero, SelectedWork, About, Expertise, Experience, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
