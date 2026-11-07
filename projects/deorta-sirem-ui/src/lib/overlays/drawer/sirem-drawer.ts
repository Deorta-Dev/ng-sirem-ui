import { Component, HostListener, computed, inject, input, model, output } from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/**
 * Panel lateral deslizante (navegación de la agenda, detalle de paciente,
 * filtros avanzados…). En móvil ocupa casi todo el ancho.
 */
@Component({
  selector: 'sirem-drawer',
  standalone: true,
  styleUrl: './sirem-drawer.scss',
  template: `
    @if (open()) {
      <div class="sirem-drawer">
        <div
          class="sirem-drawer__backdrop"
          (click)="close()"
          aria-hidden="true"
        ></div>
        <aside
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title()"
          class="sirem-drawer__panel"
          [class.sirem-drawer__panel--right]="side() === 'right'"
          [class.sirem-drawer__panel--left]="side() === 'left'"
        >
          <div class="sirem-drawer__head">
            <h2 class="sirem-drawer__title">
              {{ title() }}
            </h2>
            <button
              type="button"
              (click)="close()"
              [attr.aria-label]="resolvedCloseLabel()"
              class="sirem-drawer__close"
            >
              ✕
            </button>
          </div>
          <div class="sirem-drawer__body">
            <ng-content />
          </div>
          <ng-content select="[slot='footer']" />
        </aside>
      </div>
    }
  `,
})
export class SiremDrawer {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  /** Estado abierto, con enlace de dos vías. */
  readonly open = model(false);
  /** Título de la cabecera. */
  readonly title = input('');
  /** Lado del que entra el panel: `left` o `right`. */
  readonly side = input<'left' | 'right'>('right');
  /** Etiqueta accesible del botón cerrar. Si se omite, usa la traducción de `overlay.closePanel`. */
  readonly closeLabel = input<string>();

  protected readonly resolvedCloseLabel = computed(() => {
    const custom = this.closeLabel();
    if (custom !== undefined) return custom;
    return this.i18n ? this.i18n.t('overlay.closePanel') : 'Cerrar panel';
  });

  /** Se emite al cerrarse. */
  readonly closed = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }

  close(): void {
    this.open.set(false);
    this.closed.emit();
  }
}
