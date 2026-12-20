import { Component, input } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'om-connection-beam',
  template: '',
  standalone: true,
})
export class ConnectionBeamMock {
  readonly fromRef = input.required<HTMLElement>();
  readonly toRef = input.required<HTMLElement>();

  readonly curvature = input<number>();
  readonly pathColor = input<string>();
  readonly pathWidth = input<number>();
  readonly pathOpacity = input<number>();

  readonly gradientStartColor = input<string>();
  readonly gradientStopColor = input<string>();

  readonly duration = input<number>();
  readonly delay = input<number>();
  readonly reverse = input<boolean>();
}
