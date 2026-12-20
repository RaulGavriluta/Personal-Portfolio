import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ArrowUpRight, FileText, GraduationCap, MapPin, LucideAngularModule } from 'lucide-angular';

import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';
import { ABOUT_DATA } from './about.data';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly about = ABOUT_DATA;
  protected readonly portfolio = PORTFOLIO_CONFIG;

  protected readonly icons = {
    arrowUpRight: ArrowUpRight,
    fileText: FileText,
    graduationCap: GraduationCap,
    mapPin: MapPin,
  };
}
