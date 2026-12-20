import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SelectedWork } from './sections/selected-work/selected-work';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
@Component({
  selector: 'app-home',
  imports: [Hero, SelectedWork, About],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
