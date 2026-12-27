import { InjectionToken } from '@angular/core';

/** Código de idioma soportado por defecto o personalizado. */
export type SiremLang = 'es' | 'en' | (string & {});

/** Diccionario con todos los textos y etiquetas configurables de SIREM UI. */
export interface SiremI18nDictionary {
  // Comunes
  'common.save': string;
  'common.cancel': string;
  'common.close': string;
  'common.delete': string;
  'common.search': string;
  'common.loading': string;
  'common.noResults': string;
  'common.selectAll': string;
  'common.select': string;
  'common.selectOptions': string;
  'common.clear': string;
  'common.today': string;
  'common.previous': string;
  'common.next': string;
  'common.confirm': string;

  // Formularios
  'form.loadingOptions': string;
  'form.loadingMoreOptions': string;
  'form.uploadImage': string;
  'form.submit': string;
  'form.cancel': string;
  'form.searchPlaceholder': string;
  'form.showPassword': string;
  'form.hidePassword': string;
  'form.phoneCountry': string;
  'form.phoneCountryList': string;
  'form.phoneSearchCountry': string;
  'form.phoneNoCountries': string;
  'form.phoneNumber': string;

  // Overlays y accesibilidad
  'overlay.closeDialog': string;
  'overlay.closePanel': string;
  'overlay.closeWindow': string;

  // Visualización de datos
  'chart.loading': string;
  'dataTable.selectAll': string;
  'dataTable.selectRow': string;

  // Paleta de búsqueda
  'searchPalette.placeholder': string;
  'searchPalette.noResults': string;
  'searchPalette.searchAria': string;

  // Calendario y Agenda
  'calendar.prevMonth': string;
  'calendar.nextMonth': string;
  'calendar.prevYear': string;
  'calendar.nextYear': string;
  'agenda.day': string;
  'agenda.week': string;
  'agenda.month': string;
  'agenda.list': string;
  'agenda.today': string;
  'agenda.prev': string;
  'agenda.next': string;

  // Facturación
  'invoice.cancel': string;
  'invoice.save': string;
  'invoice.deleteItem': string;

  'countdown.aria': string;
  'countdown.remaining': string;

  // Claves dinámicas adicionales
  // Nombres de países para `sirem-phone-field`: `country.<ISO>` (p. ej. `country.CO`).
  [key: string]: string | undefined;
}

/** Claves reconocidas del diccionario base de SIREM. */
export type SiremI18nKey = string & keyof SiremI18nDictionary;

/** Configuración del proveedor de internacionalización SIREM. */
export interface SiremI18nConfig {
  /** Idioma por defecto cuando no se detecta ninguno (por defecto: 'es'). */
  defaultLang?: SiremLang;

  /** Clave de localStorage para recordar la elección del usuario (por defecto: 'sirem-lang'). */
  storageKey?: string;

  /** Si debe autodetectar el idioma del navegador cuando no haya valor guardado (por defecto: true). */
  autoDetect?: boolean;

  /** Diccionarios adicionales o sobreescritura de textos por idioma. */
  dictionaries?: Record<string, Partial<SiremI18nDictionary>>;
}

/** Token de inyección para la configuración de internacionalización. */
export const SIREM_I18N_CONFIG = new InjectionToken<SiremI18nConfig>('SIREM_I18N_CONFIG');
