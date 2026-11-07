import { Component, computed, inject, input, model, output } from '@angular/core';
import { SiremButton } from '../../button/sirem-button';
import { SiremModal } from '../modal/sirem-modal';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/**
 * Diálogo de confirmación sí/no (equivale a `BoolModalFormDynamicComponent`):
 * eliminar paciente, anular factura, confirmar envío masivo…
 *
 * Uso:
 * ```html
 * <sirem-confirm-dialog
 *   [(open)]="eliminar"
 *   title="Eliminar paciente"
 *   message="Esta acción no se puede deshacer."
 *   variant="danger"
 *   (confirmed)="borrar()"
 * />
 * ```
 */
@Component({
  selector: 'sirem-confirm-dialog',
  standalone: true,
  imports: [SiremModal, SiremButton],
  styleUrl: './sirem-confirm-dialog.scss',
  template: `
    <sirem-modal [(open)]="open" [title]="title()" size="sm">
      <p class="sirem-confirm__message">{{ message() }}</p>
      @if (detail()) {
        <p class="sirem-confirm__detail">{{ detail() }}</p>
      }
      <div slot="footer" class="sirem-confirm__footer">
        <sirem-button variant="secondary" (pressed)="cancel()">
          {{ resolvedCancelLabel() }}
        </sirem-button>
        <sirem-button [variant]="variant()" (pressed)="confirm()">
          {{ resolvedConfirmLabel() }}
        </sirem-button>
      </div>
    </sirem-modal>
  `,
})
export class SiremConfirmDialog {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  /** Controla la visibilidad del diálogo, con enlace de dos vías. */
  readonly open = model(false);
  /** Título del diálogo. */
  readonly title = input('Confirmar acción');
  /** Pregunta principal. */
  readonly message = input('¿Deseas continuar?');
  /** Aclaración o consecuencia bajo el mensaje; vacío la oculta. */
  readonly detail = input('');
  /** Texto del botón de confirmación. Si se omite, usa la traducción de `common.confirm`. */
  readonly confirmLabel = input<string>();
  /** Texto del botón de cancelación. Si se omite, usa la traducción de `common.cancel`. */
  readonly cancelLabel = input<string>();
  /** Estilo del botón principal: `primary` o `danger`. */
  readonly variant = input<'primary' | 'danger'>('primary');

  protected readonly resolvedConfirmLabel = computed(() => {
    const custom = this.confirmLabel();
    if (custom !== undefined) return custom;
    return this.i18n ? this.i18n.t('common.confirm') : 'Confirmar';
  });

  protected readonly resolvedCancelLabel = computed(() => {
    const custom = this.cancelLabel();
    if (custom !== undefined) return custom;
    return this.i18n ? this.i18n.t('common.cancel') : 'Cancelar';
  });

  /** Se emite al confirmar; el diálogo se cierra. */
  readonly confirmed = output<void>();
  /** Se emite al cancelar o cerrar sin confirmar. */
  readonly cancelled = output<void>();

  confirm(): void {
    this.open.set(false);
    this.confirmed.emit();
  }

  cancel(): void {
    this.open.set(false);
    this.cancelled.emit();
  }
}
