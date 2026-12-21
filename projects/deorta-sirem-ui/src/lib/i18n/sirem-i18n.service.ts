import {
  Injectable,
  inject,
  signal,
  computed,
  makeEnvironmentProviders,
  EnvironmentProviders,
} from '@angular/core';
import {
  SiremI18nConfig,
  SiremI18nDictionary,
  SiremI18nKey,
  SiremLang,
  SIREM_I18N_CONFIG,
} from './sirem-i18n.types';
import { SIREM_I18N_ES, SIREM_I18N_EN } from './sirem-i18n.dictionaries';

/**
 * Servicio reactivo de internacionalización para SIREM UI.
 *
 * Características:
 * - Detecta el idioma del navegador automáticamente si el usuario no tiene preferencia guardada.
 * - Persiste la selección del usuario en `localStorage`.
 * - Emite cambios reactivos mediante Angular Signals (`lang()` y `t()`).
 * - Permite registrar o sobreescribir textos a nivel global o por idioma.
 *
 * Uso:
 * ```ts
 * const i18n = inject(SiremI18nService);
 * console.log(i18n.t('common.save')); // 'Guardar' o 'Save'
 * i18n.setLang('en');
 * ```
 */
@Injectable({ providedIn: 'root' })
export class SiremI18nService {
  private readonly config = inject(SIREM_I18N_CONFIG, { optional: true }) ?? {};
  private readonly storageKey = this.config.storageKey ?? 'sirem-lang';
  private readonly defaultLang: SiremLang = this.config.defaultLang ?? 'es';

  /** Diccionarios registrados por idioma. */
  private readonly dictionaries = signal<Record<string, SiremI18nDictionary>>({
    // Se preservan los diccionarios base al fusionar overrides de es/en y se
    // mantienen los idiomas personalizados tal cual (con fallback al base).
    ...(this.config.dictionaries as Record<string, SiremI18nDictionary> | undefined),
    es: {
      ...SIREM_I18N_ES,
      ...(this.config.dictionaries?.['es'] as SiremI18nDictionary | undefined),
    },
    en: {
      ...SIREM_I18N_EN,
      ...(this.config.dictionaries?.['en'] as SiremI18nDictionary | undefined),
    },
  });

  /** Idioma activo actual. */
  private readonly _lang = signal<SiremLang>(this.detectInitialLang());

  /** Señal de solo lectura con el idioma activo. */
  readonly lang = this._lang.asReadonly();

  /** Lista de idiomas disponibles registrados. */
  readonly availableLangs = computed(() => Object.keys(this.dictionaries()));

  /**
   * Cambia el idioma activo y lo guarda en el navegador del usuario.
   */
  setLang(newLang: SiremLang): void {
    this.saveToStorage(newLang);
    if (this._lang() === newLang) return;
    this._lang.set(newLang);
  }

  /**
   * Registra o sobreescribe textos para un idioma específico.
   *
   * ```ts
   * i18n.registerDictionary('fr', { 'common.save': 'Enregistrer' });
   * ```
   */
  registerDictionary(lang: string, dictionary: Partial<SiremI18nDictionary>): void {
    this.dictionaries.update((prev) => {
      const base = prev[lang] ?? (lang === 'en' ? SIREM_I18N_EN : SIREM_I18N_ES);
      return {
        ...prev,
        [lang]: {
          ...base,
          ...dictionary,
        } as SiremI18nDictionary,
      };
    });
  }

  /**
   * Traduce una clave en el idioma activo, con soporte de parámetros `{param}` y fallback.
   *
   * ```ts
   * i18n.t('searchPalette.noResults', { query: 'test' });
   * ```
   */
  t(
    key: SiremI18nKey | string,
    params?: Record<string, string | number>,
    fallback?: string,
  ): string {
    const active = this._lang();
    const dicts = this.dictionaries();
    const currentDict = dicts[active] ?? dicts[this.defaultLang] ?? SIREM_I18N_ES;
    const defaultDict = dicts[this.defaultLang] ?? SIREM_I18N_ES;

    const raw = currentDict[key] ?? defaultDict[key] ?? fallback ?? key;
    let text = String(raw ?? key);

    if (params) {
      for (const [paramKey, paramVal] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramVal));
      }
    }

    return text;
  }

  /**
   * Detecta el idioma inicial siguiendo la prioridad:
   * 1. Valor guardado en localStorage.
   * 2. Idioma del navegador (si autoDetect !== false).
   * 3. Idioma por defecto configurado ('es').
   */
  private detectInitialLang(): SiremLang {
    // 1. Preferencia guardada en el navegador
    const stored = this.readFromStorage();
    if (stored) return stored;

    // 2. Detección automática del navegador (en entorno real de navegador)
    const proc = (globalThis as unknown as { process?: { env?: Record<string, string> } })?.process;
    const isTest = Boolean(proc?.env?.['NODE_ENV'] === 'test' || proc?.env?.['VITEST']);

    if (!isTest && this.config.autoDetect !== false && typeof navigator !== 'undefined') {
      const browserLocales = navigator.languages?.length ? navigator.languages : [navigator.language];
      for (const raw of browserLocales) {
        if (!raw) continue;
        const normalized = raw.toLowerCase().split('-')[0];
        if (normalized in this.dictionaries() || normalized === 'es' || normalized === 'en') {
          return normalized as SiremLang;
        }
      }
    }

    // 3. Fallback
    return this.defaultLang;
  }

  private readFromStorage(): SiremLang | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return (localStorage.getItem(this.storageKey) as SiremLang) || null;
      }
    } catch {
      // Ignorar restricciones en iframes o modo incógnito restringido
    }
    return null;
  }

  private saveToStorage(lang: SiremLang): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(this.storageKey, lang);
      }
    } catch {
      // Ignorar restricciones
    }
  }
}

/**
 * Función proveedora para registrar la configuración de internacionalización en `app.config.ts`.
 *
 * ```ts
 * export const appConfig: ApplicationConfig = {
 *   providers: [
 *     provideSiremI18n({
 *       defaultLang: 'es',
 *       autoDetect: true,
 *       dictionaries: {
 *         en: { 'common.save': 'Save Changes' }
 *       }
 *     }),
 *   ],
 * };
 * ```
 */
export function provideSiremI18n(config?: SiremI18nConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: SIREM_I18N_CONFIG,
      useValue: config ?? {},
    },
    SiremI18nService,
  ]);
}
