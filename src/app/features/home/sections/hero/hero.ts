import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowDown, ArrowUpRight, Github, LucideAngularModule } from 'lucide-angular';
import { NgxFlickeringGridComponent } from '@omnedia/ngx-flickering-grid';
import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, LucideAngularModule, NgxFlickeringGridComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly portfolio = PORTFOLIO_CONFIG;

  protected readonly icons = {
    arrowDown: ArrowDown,
    arrowUpRight: ArrowUpRight,
    github: Github,
  };
}
