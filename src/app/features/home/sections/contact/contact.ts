import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';

import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  LucideAngularModule,
} from 'lucide-angular';

import { PORTFOLIO_CONFIG } from '../../../../core/config/portfolio.config';

@Component({
  selector: 'app-contact',
  imports: [LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly destroyRef = inject(DestroyRef);

  private resetTimer?: ReturnType<typeof setTimeout>;

  protected readonly portfolio = PORTFOLIO_CONFIG;

  protected readonly copyStatus = signal<
    'idle' | 'copied' | 'error'
  >('idle');

  protected readonly icons = {
    arrow: ArrowUpRight,
    check: Check,
    copy: Copy,
    resume: FileText,
    github: Github,
    linkedin: Linkedin,
    mail: Mail,
    location: MapPin,
  };

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.resetTimer);
    });
  }

  protected async copyEmail(): Promise<void> {
    const email = this.portfolio.links.email;

    if (!email) {
      return;
    }

    clearTimeout(this.resetTimer);

    try {
      await navigator.clipboard.writeText(email);

      this.copyStatus.set('copied');
    } catch {
      this.copyStatus.set('error');
    }

    this.resetTimer = setTimeout(() => {
      this.copyStatus.set('idle');
    }, 2500);
  }
}