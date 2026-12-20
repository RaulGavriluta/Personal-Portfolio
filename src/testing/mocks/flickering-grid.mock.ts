import { Component, input } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'om-flickering-grid',
  template: '',
  standalone: true,
})
export class FlickeringGridMock {
  readonly squareSize = input<number>();
  readonly gridGap = input<number>();
  readonly flickerChance = input<number>();
  readonly color = input<string>();
  readonly maxOpacity = input<number>();
}
