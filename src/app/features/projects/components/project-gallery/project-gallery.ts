import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { NgOptimizedImage } from '@angular/common';

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ImageIcon,
  LucideAngularModule,
} from 'lucide-angular';

import type { ProjectImage } from '../../models/project.model';

@Component({
  selector: 'app-project-gallery',
  imports: [NgOptimizedImage, LucideAngularModule],
  templateUrl: './project-gallery.html',
  styleUrl: './project-gallery.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectGallery {
  readonly images = input.required<readonly ProjectImage[]>();
  readonly projectTitle = input.required<string>();

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('imageDialog');

  private touchStart: { x: number; y: number } | null = null;

  protected readonly activeIndex = signal(0);

  protected readonly currentImage = computed(() => this.images()[this.activeIndex()]);

  protected readonly hasMultipleImages = computed(() => this.images().length > 1);

  protected readonly icons = {
    previous: ChevronLeft,
    next: ChevronRight,
    expand: Maximize2,
    close: X,
    image: ImageIcon,
  };

  protected selectImage(index: number): void {
    if (index >= 0 && index < this.images().length) {
      this.activeIndex.set(index);
    }
  }

  protected nextImage(): void {
    const count = this.images().length;

    if (count > 1) {
      this.activeIndex.update((index) => (index + 1) % count);
    }
  }

  protected previousImage(): void {
    const count = this.images().length;

    if (count > 1) {
      this.activeIndex.update((index) => (index - 1 + count) % count);
    }
  }

  protected openViewer(): void {
    const dialog = this.dialog()?.nativeElement;

    if (dialog && !dialog.open && this.currentImage()) {
      dialog.showModal();
    }
  }

  protected closeViewer(): void {
    this.dialog()?.nativeElement.close();
  }

  protected handleKeyboard(event: KeyboardEvent): void {
    if (!this.hasMultipleImages()) {
      return;
    }

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        event.stopPropagation();
        this.nextImage();
        break;

      case 'ArrowLeft':
        event.preventDefault();
        event.stopPropagation();
        this.previousImage();
        break;
    }
  }

  protected handleTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) {
      this.touchStart = null;
      return;
    }

    const touch = event.touches[0];

    this.touchStart = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  protected handleTouchEnd(event: TouchEvent): void {
    const start = this.touchStart;
    const touch = event.changedTouches[0];

    this.touchStart = null;

    if (!start || !touch) {
      return;
    }

    const deltaX = start.x - touch.clientX;
    const deltaY = start.y - touch.clientY;

    if (Math.abs(deltaX) < 60 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX > 0) {
      this.nextImage();
    } else {
      this.previousImage();
    }
  }

  protected handleTouchCancel(): void {
    this.touchStart = null;
  }
}
