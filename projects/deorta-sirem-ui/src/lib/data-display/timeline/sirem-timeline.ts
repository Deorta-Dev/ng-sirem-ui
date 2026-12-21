import { Component, computed, input } from '@angular/core';
import { SiremBadgeTone } from '../badge/sirem-badge';

/** Un hito de la línea de tiempo. */
export interface SiremTimelineItem {
  /** Título del hito. */
  title: string;
  /** Descripción opcional bajo el título. */
  description?: string;
  /** Fecha u hora del hito (texto libre). */
  time?: string;
  /** Semántica de color del punto y del badge. */
  tone?: SiremBadgeTone;
  /** Icono opcional dentro del punto (clase Flaticon UIcons, ej. `fi fi-rr-check`). */
  icon?: string;
  /** Texto de badge/estado opcional a la derecha del título. */
  badge?: string;
  /** Semántica de color del badge; si se omite hereda `tone`. */
  badgeTone?: SiremBadgeTone;
}

/** Variante visual y disposición de la línea de tiempo. */
export type SiremTimelineVariant = 'vertical' | 'alternating' | 'horizontal' | 'compact' | 'cards';

/**
 * Línea de tiempo (`sirem-timeline`) para históricos, trazabilidad y pasos.
 *
 * Variantes:
 * - `vertical` (defecto): línea vertical a la izquierda con puntos por tono.
 * - `alternating`: línea central y contenido alternando izquierda/derecha;
 *   en móvil se colapsa a `vertical`.
 * - `horizontal`: pasos en fila con scroll horizontal si no caben.
 * - `compact`: versión densa con puntos y textos más pequeños.
 * - `cards`: cada hito en una tarjeta con borde y sombra suave.
 *
 * Cada hito admite `icon` dentro del punto y `badge`/`badgeTone` para estados.
 *
 * Uso:
 * ```html
 * <sirem-timeline [items]="eventos" />
 * <sirem-timeline variant="alternating" [items]="eventos" ariaLabel="Historia" />
 * <sirem-timeline variant="horizontal" [items]="pasos" />
 * ```
 */
@Component({
  selector: 'sirem-timeline',
  standalone: true,
  styleUrl: './sirem-timeline.scss',
  template: `
    <ol [class]="rootClass()" [attr.aria-label]="ariaLabel() || null">
      @for (item of items(); track item.title + (item.time ?? '') + $index) {
        <li class="sirem-timeline__item" [class.sirem-timeline__item--icon]="!!item.icon">
          <span [class]="'sirem-timeline__dot ' + dot(item.tone)" aria-hidden="true">
            @if (item.icon) {
              <i [class]="item.icon"></i>
            }
          </span>
          <div class="sirem-timeline__body">
            <div class="sirem-timeline__heading">
              <div class="sirem-timeline__heading-main">
                <p class="sirem-timeline__title">{{ item.title }}</p>
                @if (item.time) {
                  <p class="sirem-timeline__time">{{ item.time }}</p>
                }
              </div>
              @if (item.badge) {
                <span [class]="'sirem-timeline__badge ' + badgeClass(item.badgeTone ?? item.tone)">
                  {{ item.badge }}
                </span>
              }
            </div>
            @if (item.description) {
              <p class="sirem-timeline__description">{{ item.description }}</p>
            }
          </div>
        </li>
      } @empty {
        <li class="sirem-timeline__empty">Sin eventos registrados.</li>
      }
    </ol>
  `,
})
export class SiremTimeline {
  /** Hitos a mostrar (título, descripción, hora, tono, icono y badge). */
  readonly items = input<SiremTimelineItem[]>([]);
  /** Variante visual: `vertical` (defecto), `alternating`, `horizontal`, `compact` o `cards`. */
  readonly variant = input<SiremTimelineVariant>('vertical');
  /** Nombre accesible opcional de la lista de hitos. */
  readonly ariaLabel = input<string | null>(null);

  /** Clase raíz con la variante activa. */
  readonly rootClass = computed(() => `sirem-timeline sirem-timeline--${this.variant()}`);

  dot(tone: SiremBadgeTone = 'neutral'): string {
    switch (tone) {
      case 'info':
        return 'sirem-timeline__dot--info';
      case 'success':
        return 'sirem-timeline__dot--success';
      case 'warning':
        return 'sirem-timeline__dot--warning';
      case 'danger':
        return 'sirem-timeline__dot--danger';
      default:
        return 'sirem-timeline__dot--neutral';
    }
  }

  badgeClass(tone: SiremBadgeTone = 'neutral'): string {
    return `sirem-timeline__badge--${tone}`;
  }
}
