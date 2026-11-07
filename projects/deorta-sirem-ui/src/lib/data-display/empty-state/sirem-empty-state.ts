import { Component, computed, inject, input } from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/**
 * Estado vacío de listados (sin pacientes, sin resultados de filtro…).
 */
@Component({
  selector: 'sirem-empty-state',
  standalone: true,
  styleUrl: './sirem-empty-state.scss',
  template: `
    <div class="sirem-empty">
      <div class="sirem-empty__icon" aria-hidden="true">
        <ng-content select="[slot='icon']">∅</ng-content>
      </div>
      <p class="sirem-empty__title">{{ resolvedTitle() }}</p>
      @if (description()) {
        <p class="sirem-empty__description">{{ description() }}</p>
      }
      <div class="sirem-empty__actions">
        <ng-content select="[slot='action']" />
        <ng-content />
      </div>
    </div>
  `,
})
export class SiremEmptyState {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  /** Titular del estado vacío. Si se omite, usa la traducción de `common.noResults`. */
  readonly title = input<string>();
  /** Texto de apoyo bajo el titular; puede quedar vacío. */
  readonly description = input('');

  protected readonly resolvedTitle = computed(() => {
    const val = this.title();
    if (val !== undefined) return val;
    return this.i18n ? this.i18n.t('common.noResults') : 'Sin resultados';
  });
}
