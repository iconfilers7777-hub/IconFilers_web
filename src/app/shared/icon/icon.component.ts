import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Line icon from the ICON FILERS sprite (src/assets/icons/sprite.svg).
 * Decorative by default; pass `label` to expose it to assistive tech.
 *
 *   <app-icon name="mail"></app-icon>
 *   <app-icon name="calculator" label="Calculator"></app-icon>
 */
@Component({
  selector: 'app-icon',
  template: `
    <svg class="ico" [attr.aria-hidden]="label ? null : 'true'" [attr.role]="label ? 'img' : null"
         [attr.aria-label]="label || null" focusable="false">
      <use [attr.href]="'assets/icons/sprite.svg#' + name"></use>
    </svg>`,
  styles: [`
    :host { display: inline-flex; line-height: 0; flex-shrink: 0; }
    .ico {
      width: 1em; height: 1em;
      fill: none; stroke: currentColor; stroke-width: var(--ico-stroke, 1.5);
      stroke-linecap: round; stroke-linejoin: round;
      overflow: visible;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent {
  @Input() name = '';
  @Input() label = '';
}
