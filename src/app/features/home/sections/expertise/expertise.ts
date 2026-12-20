import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TechnologyExplorer } from './components/technology-explorer/technology-explorer';

@Component({
  selector: 'app-expertise',
  imports: [TechnologyExplorer],
  templateUrl: './expertise.html',
  styleUrl: './expertise.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expertise {}
