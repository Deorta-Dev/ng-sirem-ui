import { booleanAttribute, Component, computed, inject, input } from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/** Forma del esqueleto de carga. */
export type SiremSkeletonVariant = 'text' | 'title' | 'rect' | 'circle' | 'card';
/** Animación del esqueleto. */
export type SiremSkeletonAnimation = 'shimmer' | 'pulse' | 'none';

/**
 * Esqueleto de carga (`sirem-skeleton`) para sustituir contenido mientras
 * llega de forma asíncrona.
 *
 * - `text`: varias líneas de texto (`lines`, por defecto 3; la última más corta).
 * - `title`: una línea de título más alta y corta.
 * - `rect`: bloque rectangular (`width` / `height` libres).
 * - `circle`: avatar o icono circular (`width` / `height` libres).
 * - `card`: tarjeta con avatar opcional (`[avatar]="false"` lo oculta) y líneas.
 * - `animation`: `shimmer` (brillo deslizante, por defecto), `pulse` u `none`.
 * - Accesible por defecto (`role="status"` y etiqueta i18n `common.loading`);
 *   usar `decorative` cuando el contenedor padre ya anuncie la carga.
 *
 * Uso:
 * ```html
 * <sirem-skeleton variant="title" />
 * <sirem-skeleton [lines]="4" />
 * <sirem-skeleton variant="card" [lines]="2" />
 * <sirem-skeleton variant="circle" width="2.5rem" height="2.5rem" decorative />
 * ```
 */
@Component({
  selector: 'sirem-skeleton',
  standalone: true,
  styleUrl: './sirem-skeleton.scss',
  template: `
    <div
      [class]="rootClass()"
      [attr.role]="decorative() ? null : 'status'"
      [attr.aria-label]="decorative() ? null : resolvedLabel()"
      [attr.aria-hidden]="decorative() ? 'true' : null"
      [attr.aria-busy]="decorative() ? null : 'true'"
    >
      @switch (variant()) {
        @case ('circle') {
          <span
            class="sirem-skeleton__shape sirem-skeleton__shape--circle"
            [style.width]="width()"
            [style.height]="height()"
            [style.border-radius]="radius()"
          ></span>
        }
        @case ('rect') {
          <span
            class="sirem-skeleton__shape sirem-skeleton__shape--rect"
            [style.width]="width()"
            [style.height]="height()"
            [style.border-radius]="radius()"
          ></span>
        }
        @case ('card') {
          <div
            class="sirem-skeleton__card"
            [style.width]="width()"
            [style.height]="height()"
            [style.border-radius]="radius()"
          >
            @if (avatar()) {
              <span
                class="sirem-skeleton__shape sirem-skeleton__shape--circle sirem-skeleton__avatar"
              ></span>
            }
            <div class="sirem-skeleton__lines">
              @for (line of lineItems(); track $index) {
                <span
                  class="sirem-skeleton__shape sirem-skeleton__shape--line"
                  [class.sirem-skeleton__shape--last]="$last && lineItems().length > 1"
                ></span>
              }
            </div>
          </div>
        }
        @default {
          <div
            class="sirem-skeleton__lines"
            [class.sirem-skeleton__lines--title]="variant() === 'title'"
            [style.width]="width()"
          >
            @for (line of lineItems(); track $index) {
              <span
                class="sirem-skeleton__shape sirem-skeleton__shape--line"
                [class.sirem-skeleton__shape--last]="$last && lineItems().length > 1"
              ></span>
            }
          </div>
        }
      }
    </div>
  `,
})
export class SiremSkeleton {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  /** Forma del esqueleto: `text` (defecto), `title`, `rect`, `circle` o `card`. */
  readonly variant = input<SiremSkeletonVariant>('text');
  /** Ancho CSS opcional (p. ej. `'100%'`, `'12rem'`, `'3rem'`). */
  readonly width = input<string | null>(null);
  /** Alto CSS opcional para `rect`, `circle` y `card`. */
  readonly height = input<string | null>(null);
  /** Número de líneas para `text` y `card`. */
  readonly lines = input(3);
  /** Radio CSS opcional; por defecto lo define cada variante. */
  readonly radius = input<string | null>(null);
  /** Muestra el avatar circular en la variante `card`. */
  readonly avatar = input(true, { transform: booleanAttribute });
  /** Animación: `shimmer` (defecto), `pulse` u `none`. */
  readonly animation = input<SiremSkeletonAnimation>('shimmer');
  /** Etiqueta accesible; si se omite usa i18n `common.loading`. */
  readonly label = input('');
  /** Oculta la semántica de estado (para esqueletos decorativos agrupados). */
  readonly decorative = input(false, { transform: booleanAttribute });

  protected readonly lineItems = computed(() => {
    const count = this.variant() === 'title' ? 1 : Math.max(1, Math.floor(this.lines()));
    return Array.from({ length: count }, (_, index) => index);
  });

  protected readonly rootClass = computed(
    () =>
      `sirem-skeleton sirem-skeleton--${this.variant()} sirem-skeleton--${this.animation()}`,
  );

  protected readonly resolvedLabel = computed(() => {
    if (this.label()) return this.label();
    return this.i18n ? this.i18n.t('common.loading') : 'Cargando…';
  });
}
