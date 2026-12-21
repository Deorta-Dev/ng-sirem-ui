import { Component, computed, inject, input } from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/** Tipo de indicador de carga. */
export type SiremSpinnerVariant = 'ring' | 'dots' | 'bars' | 'pulse';
/** Tamaño del indicador de carga. */
export type SiremSpinnerSize = 'sm' | 'md' | 'lg';
/** Tono de color del indicador de carga. */
export type SiremSpinnerTone = 'default' | 'accent' | 'success' | 'warning' | 'danger';

/**
 * Indicador de carga (`sirem-spinner`) con variantes visuales y etiqueta
 * opcional.
 *
 * - `variant`: `ring` (anillo giratorio, por defecto), `dots` (puntos que
 *   rebotan), `bars` (barras que laten) o `pulse` (punto pulsante).
 * - `size`: `sm`, `md` (defecto) o `lg`.
 * - `tone`: `default`, `accent`, `success`, `warning` o `danger`.
 * - `label`: texto visible junto al indicador; si se omite se usa
 *   `common.loading` como nombre accesible (`role="status"`).
 *
 * Uso:
 * ```html
 * <sirem-spinner />
 * <sirem-spinner variant="dots" label="Guardando cambios…" />
 * <sirem-spinner variant="bars" size="lg" tone="accent" />
 * ```
 */
@Component({
  selector: 'sirem-spinner',
  standalone: true,
  styleUrl: './sirem-spinner.scss',
  template: `
    <span
      [class]="rootClass()"
      role="status"
      [attr.aria-label]="label() ? null : resolvedLoading()"
    >
      <span class="sirem-spinner__visual" aria-hidden="true">
        @switch (variant()) {
          @case ('dots') {
            <span class="sirem-spinner__dot"></span>
            <span class="sirem-spinner__dot"></span>
            <span class="sirem-spinner__dot"></span>
          }
          @case ('bars') {
            <span class="sirem-spinner__bar"></span>
            <span class="sirem-spinner__bar"></span>
            <span class="sirem-spinner__bar"></span>
            <span class="sirem-spinner__bar"></span>
          }
          @case ('pulse') {
            <span class="sirem-spinner__pulse"></span>
          }
          @default {
            <span class="sirem-spinner__ring"></span>
          }
        }
      </span>
      @if (label()) {
        <span class="sirem-spinner__label">{{ label() }}</span>
      }
    </span>
  `,
})
export class SiremSpinner {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  /** Variante visual: `ring` (defecto), `dots`, `bars` o `pulse`. */
  readonly variant = input<SiremSpinnerVariant>('ring');
  /** Tamaño: `sm`, `md` (defecto) o `lg`. */
  readonly size = input<SiremSpinnerSize>('md');
  /** Tono de color del indicador. */
  readonly tone = input<SiremSpinnerTone>('default');
  /** Texto visible junto al indicador; si se omite solo se anuncia «Cargando…». */
  readonly label = input('');

  protected readonly rootClass = computed(
    () =>
      `sirem-spinner sirem-spinner--${this.variant()} sirem-spinner--${this.size()} sirem-spinner--${this.tone()}`,
  );

  protected readonly resolvedLoading = computed(() =>
    this.i18n ? this.i18n.t('common.loading') : 'Cargando…',
  );
}
