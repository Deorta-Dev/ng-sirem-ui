import { Pipe, PipeTransform, inject } from '@angular/core';
import { SiremI18nService } from './sirem-i18n.service';
import { SiremI18nKey } from './sirem-i18n.types';

/**
 * Pipe reactivo para traducir claves de internacionalización de SIREM UI.
 *
 * Uso:
 * ```html
 * <span>{{ 'common.save' | siremTranslate }}</span>
 * <p>{{ 'searchPalette.noResults' | siremTranslate:{ query: 'abc' } }}</p>
 * ```
 */
@Pipe({
  name: 'siremTranslate',
  standalone: true,
  pure: false,
})
export class SiremTranslatePipe implements PipeTransform {
  private readonly i18n = inject(SiremI18nService);

  transform(
    key: SiremI18nKey | string,
    params?: Record<string, string | number>,
    fallback?: string,
  ): string {
    return this.i18n.t(key, params, fallback);
  }
}
