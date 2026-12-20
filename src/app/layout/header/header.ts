import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { ArrowUpRight, Github, Linkedin, LucideAngularModule, Menu, X } from 'lucide-angular';

import { PORTFOLIO_CONFIG } from '../../core/config/portfolio.config';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';
import { NAVIGATION_ITEMS } from './header.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink, LucideAngularModule, ThemeToggle],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly portfolio = PORTFOLIO_CONFIG;
  protected readonly navigationItems = NAVIGATION_ITEMS;

  protected readonly isMenuOpen = signal(false);

  protected readonly icons = {
    menu: Menu,
    close: X,
    arrowUpRight: ArrowUpRight,
    github: Github,
    linkedin: Linkedin,
  };

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(restoreFocus = false): void {
    if (!this.isMenuOpen()) {
      return;
    }

    this.isMenuOpen.set(false);

    if (restoreFocus) {
      this.menuButton()?.nativeElement.focus();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu(true);
  }

  @HostListener('document:click', ['$event'])
  protected onOutsideClick(event: MouseEvent): void {
    if (event.target instanceof Node && !this.elementRef.nativeElement.contains(event.target)) {
      this.closeMenu();
    }
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.matchMedia('(min-width: 64rem)').matches) {
      this.closeMenu();
    }
  }
}
