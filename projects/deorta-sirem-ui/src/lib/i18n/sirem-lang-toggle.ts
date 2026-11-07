import { Component, inject, input } from '@angular/core';
import { SiremI18nService } from './sirem-i18n.service';
import { SiremLang } from './sirem-i18n.types';

/**
 * Selector compacto de idioma para cabeceras y barras de herramientas.
 *
 * Conmuta entre los idiomas disponibles (por defecto 'es' y 'en') o
 * despliega las opciones según la configuración del servicio.
 *
 * Uso:
 * ```html
 * <sirem-lang-toggle />
 * <sirem-lang-toggle [compact]="true" />
 * ```
 */
@Component({
  selector: 'sirem-lang-toggle',
  standalone: true,
  template: `
    <div
      class="inline-flex items-center p-0.5 border text-xs font-semibold transition"
      style="
        border-radius: var(--sirem-radius-pill);
        border-color: var(--sirem-border);
        background: var(--sirem-surface);
      "
      role="group"
      [attr.aria-label]="i18n.lang() === 'es' ? 'Cambiar idioma' : 'Switch language'"
    >
      <button
        type="button"
        (click)="select('es')"
        class="px-2 py-1 transition cursor-pointer"
        [style.border-radius]="'var(--sirem-radius-pill)'"
        [style.background]="i18n.lang() === 'es' ? 'var(--sirem-primary)' : 'transparent'"
        [style.color]="i18n.lang() === 'es' ? 'var(--sirem-primary-text)' : 'var(--sirem-text-muted)'"
        [attr.aria-pressed]="i18n.lang() === 'es'"
      >
        ES
      </button>
      <button
        type="button"
        (click)="select('en')"
        class="px-2 py-1 transition cursor-pointer"
        [style.border-radius]="'var(--sirem-radius-pill)'"
        [style.background]="i18n.lang() === 'en' ? 'var(--sirem-primary)' : 'transparent'"
        [style.color]="i18n.lang() === 'en' ? 'var(--sirem-primary-text)' : 'var(--sirem-text-muted)'"
        [attr.aria-pressed]="i18n.lang() === 'en'"
      >
        EN
      </button>
    </div>
  `,
})
export class SiremLangToggle {
  readonly i18n = inject(SiremI18nService);
  readonly compact = input<boolean>(false);

  select(lang: SiremLang): void {
    this.i18n.setLang(lang);
  }
}
