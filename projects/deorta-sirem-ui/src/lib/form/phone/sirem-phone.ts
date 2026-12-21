import { Component, ElementRef, computed, effect, inject, input, model, signal, untracked, viewChild } from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';
import { SiremOverlayTrigger } from '../../overlays/overlay/sirem-overlay-trigger';
import {
  SIREM_PHONE_COUNTRIES,
  type SiremPhoneCountryData,
} from './sirem-phone-countries';

/** País telefónico con su nombre localizado o configurado por i18n. */
export interface SiremPhoneCountry extends SiremPhoneCountryData {
  /** Nombre visible del país (i18n / `Intl.DisplayNames`). */
  name: string;
}

/** País preferido cuando varios comparten el mismo indicativo. */
const PREFERRED_COUNTRY_BY_DIAL: Record<string, string> = {
  '1': 'US',
  '7': 'RU',
  '39': 'IT',
  '44': 'GB',
  '47': 'NO',
  '61': 'AU',
  '212': 'MA',
  '262': 'RE',
  '290': 'SH',
  '358': 'FI',
  '590': 'GP',
  '599': 'CW',
};

const FALLBACK_DIAL_CODE = '57';
const FALLBACK_COUNTRY = 'CO';

let phoneFieldUid = 0;

function normalizeDial(value: string | number | null | undefined): string {
  return String(value ?? '').replace(/\D/g, '');
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function countryDataByIso(iso: string | null | undefined): SiremPhoneCountryData | null {
  const key = (iso ?? '').trim().toUpperCase();
  if (!key) return null;
  return SIREM_PHONE_COUNTRIES.find((country) => country.iso === key) ?? null;
}

function preferredCountryForDial(dialCode: string, currentIso: string): SiremPhoneCountryData {
  const candidates = SIREM_PHONE_COUNTRIES.filter((country) => country.dialCode === dialCode);
  const current = countryDataByIso(currentIso);
  if (current && current.dialCode === dialCode) return current;
  const preferredIso = PREFERRED_COUNTRY_BY_DIAL[dialCode];
  const preferred = preferredIso
    ? candidates.find((country) => country.iso === preferredIso)
    : undefined;
  return preferred ?? candidates[0] ?? countryDataByIso(FALLBACK_COUNTRY) ?? SIREM_PHONE_COUNTRIES[0];
}

function detectCountryForDigits(
  digits: string,
  currentIso: string,
): SiremPhoneCountryData | null {
  const current = countryDataByIso(currentIso);
  if (current && digits.startsWith(current.dialCode)) return current;
  let best: SiremPhoneCountryData | null = null;
  for (const country of SIREM_PHONE_COUNTRIES) {
    if (digits.startsWith(country.dialCode) && (!best || country.dialCode.length > best.dialCode.length)) {
      best = country;
    }
  }
  if (!best) return current;
  return preferredCountryForDial(best.dialCode, currentIso);
}

type RegionDisplayNames = { of(code: string): string | undefined };

function buildRegionDisplayNames(lang: string): RegionDisplayNames | null {
  const ctor = (
    Intl as unknown as {
      DisplayNames?: new (
        locales: string[],
        options: { type: string; fallback?: string },
      ) => RegionDisplayNames;
    }
  ).DisplayNames;
  if (!ctor) return null;
  for (const locale of [lang, 'es', 'en']) {
    try {
      return new ctor([locale], { type: 'region', fallback: 'none' });
    } catch {
      // Intenta con el siguiente locale.
    }
  }
  return null;
}

function flagEmoji(iso: string): string {
  const code = iso.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return '🌐';
  return String.fromCodePoint(
    ...[...code].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65),
  );
}

/**
 * Campo de teléfono internacional con selector de país e indicativo.
 *
 * - Incluye los 245 países y territorios con su indicativo telefónico.
 * - El botón de país abre un panel en la capa de overlays con búsqueda por
 *   **nombre de país**, **código ISO** o **indicativo** (`+57`, `57`, `colombia`,
 *   `CO`…). Navegación con ↑ / ↓ / Enter / Escape.
 * - `value` es el teléfono internacional en formato `+<indicativo><número>`
 *   (p. ej. `+573001112233`). Si se carga un valor externo con `+`, el país se
 *   infiere automáticamente del indicativo.
 * - `defaultDialCode` configura el indicativo predeterminado (acepta `57`, `'+57'`
 *   o `57`). `defaultCountry` permite fijar un país cuando varios comparten
 *   indicativo (p. ej. `CA` con el `+1`).
 * - `country` es un modelo de doble vía con el código ISO del país seleccionado.
 * - Los nombres de países se localizan con `Intl.DisplayNames` según el idioma
 *   activo de `SiremI18nService` y pueden sobrescribirse en los diccionarios i18n
 *   con claves `country.<ISO>` (p. ej. `'country.CO': 'Colombia (Bogotá)'`).
 *
 * Uso:
 * ```html
 * <sirem-phone-field label="Teléfono" [(value)]="telefono" />
 * <sirem-phone-field
 *   label="Teléfono"
 *   defaultDialCode="+44"
 *   [(value)]="telefono"
 * />
 * ```
 */
@Component({
  selector: 'sirem-phone-field',
  standalone: true,
  imports: [SiremOverlayTrigger],
  styleUrl: './sirem-phone.scss',
  template: `
    <div class="sirem-field">
      @if (label()) {
        <span class="sirem-field__label" [id]="labelId()">
          {{ label() }}
          @if (required()) {
            <span class="sirem-field__required" aria-hidden="true">*</span>
          }
        </span>
      }

      <!--
        Disparador del overlay en modo manual: el menú de países se proyecta
        en la capa .sirem-overlay-layer (bajo body), fuera del flujo del campo
        y por encima del resto de la página, sin recortes por overflow.
      -->
      <div
        class="sirem-phone__wrap"
        [siremOverlay]="countryTpl"
        [open]="open()"
        (openChange)="open.set($event)"
        siremOverlayTrigger="manual"
        siremOverlayPlacement="bottom-start"
        [siremOverlayOffset]="4"
        [siremOverlayMaxHeight]="320"
      >
        <div [class]="boxClass()">
          <button
            type="button"
            class="sirem-phone__country"
            (click)="toggleDropdown()"
            [disabled]="disabled() || readonly()"
            [attr.aria-label]="countryButtonLabel()"
            [attr.title]="countryButtonLabel()"
            [attr.aria-expanded]="open()"
            aria-haspopup="listbox"
          >
            <span class="sirem-phone__flag" aria-hidden="true">{{ flagOf(selectedCountry().iso) }}</span>
            <span class="sirem-phone__dial">+{{ selectedCountry().dialCode }}</span>
            <i
              class="fi fi-rr-angle-small-down sirem-phone__chev"
              [class.sirem-phone__chev--open]="open()"
              aria-hidden="true"
            ></i>
          </button>
          <span class="sirem-phone__divider" aria-hidden="true"></span>
          <input
            #phoneInput
            type="tel"
            inputmode="tel"
            autocomplete="tel-national"
            class="sirem-phone__input"
            [value]="national()"
            (input)="onNationalInput($event)"
            [placeholder]="placeholder()"
            [disabled]="disabled()"
            [readOnly]="readonly()"
            [required]="required()"
            [attr.aria-label]="label() ? null : resolvedPhoneAria()"
            [attr.aria-labelledby]="label() ? labelId() : null"
            [attr.aria-invalid]="!!error()"
            [attr.aria-describedby]="hint() && !error() ? hintId() : null"
          />
        </div>
      </div>

      @if (error()) {
        <span role="alert" class="sirem-field__error">{{ error() }}</span>
      } @else if (hint()) {
        <span [id]="hintId()" class="sirem-field__hint">{{ hint() }}</span>
      }
    </div>

    <ng-template #countryTpl>
      <div class="sirem-phone__panel" [id]="panelId">
        <div class="sirem-phone__search-wrap">
          <i class="fi fi-rr-search sirem-phone__search-icon" aria-hidden="true"></i>
          <input
            type="search"
            class="sirem-phone__search"
            [value]="search()"
            (input)="onSearch($event)"
            (keydown)="onSearchKeydown($event)"
            [placeholder]="resolvedSearchPlaceholder()"
            [attr.aria-label]="resolvedSearchPlaceholder()"
            [attr.aria-controls]="panelId + '-list'"
            [attr.aria-activedescendant]="
              filteredCountries().length ? panelId + '-opt-' + activeIndex() : null
            "
          />
        </div>
        <ul
          class="sirem-phone__list"
          role="listbox"
          [id]="panelId + '-list'"
          [attr.aria-label]="resolvedCountryListLabel()"
        >
          @for (country of filteredCountries(); track country.iso; let i = $index) {
            <li role="presentation">
              <button
                type="button"
                role="option"
                [id]="panelId + '-opt-' + i"
                [attr.aria-selected]="country.iso === selectedCountry().iso"
                class="sirem-phone__option"
                [class.sirem-phone__option--active]="i === activeIndex()"
                [class.sirem-phone__option--selected]="country.iso === selectedCountry().iso"
                (mousedown)="$event.preventDefault()"
                (click)="selectCountry(country)"
                (mouseenter)="activeIndex.set(i)"
              >
                <span class="sirem-phone__flag" aria-hidden="true">{{ flagOf(country.iso) }}</span>
                <span class="sirem-phone__name">{{ country.name }}</span>
                <span class="sirem-phone__dial">+{{ country.dialCode }}</span>
              </button>
            </li>
          } @empty {
            <li class="sirem-phone__empty">{{ resolvedNoCountries() }}</li>
          }
        </ul>
      </div>
    </ng-template>
  `,
})
export class SiremPhone {
  private readonly i18n = inject(SiremI18nService, { optional: true });
  private readonly phoneInput = viewChild<ElementRef<HTMLInputElement>>('phoneInput');
  private internalValue: string | null = null;

  /** Teléfono internacional en formato `+<indicativo><número>` (doble vía). */
  readonly value = model<string | null>(null);
  /** Código ISO del país seleccionado (doble vía). Si es `null` usa el predeterminado. */
  readonly country = model<string | null>(null);
  /** Etiqueta visible sobre el control. */
  readonly label = input('');
  /** Texto de ejemplo del número nacional. */
  readonly placeholder = input('');
  /** Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay. */
  readonly hint = input('');
  /** Mensaje de error. Con texto, el campo se marca en rojo y se anuncia. */
  readonly error = input('');
  /** Marca el campo como obligatorio (`aria-required` e indicador visual). */
  readonly required = input(false);
  /** Deshabilita el control: no se puede enfocar ni editar. */
  readonly disabled = input(false);
  /** Solo lectura: se puede enfocar y copiar, pero no editar ni cambiar de país. */
  readonly readonly = input(false);
  /**
   * Indicativo predeterminado (acepta `57`, `'+57'` o `57`). Se usa mientras
   * `country` no tenga un país seleccionado explícitamente.
   */
  readonly defaultDialCode = input<string | number>('57');
  /**
   * País predeterminado (ISO 3166-1 alpha-2, p. ej. `CA`) para desempatar
   * países que comparten indicativo. Tiene prioridad sobre `defaultDialCode`.
   */
  readonly defaultCountry = input<string | null>(null);
  /** Placeholder del buscador de países. Si se omite, usa i18n `form.phoneSearchCountry`. */
  readonly searchPlaceholder = input<string>();

  readonly open = signal(false);
  readonly search = signal('');
  readonly activeIndex = signal(0);
  /** Dígitos del número nacional sin el indicativo. */
  readonly national = signal('');
  private readonly uid = ++phoneFieldUid;
  protected readonly panelId = `sirem-phone-panel-${this.uid}`;

  /** Países con nombres localizados/sobrescribibles por i18n, ordenados por nombre. */
  readonly resolvedCountries = computed<SiremPhoneCountry[]>(() => {
    const lang = this.i18n?.lang() ?? 'es';
    const display = buildRegionDisplayNames(lang);
    const list = SIREM_PHONE_COUNTRIES.map((country) => {
      const fallback = display?.of(country.iso) ?? country.iso;
      const key = `country.${country.iso}`;
      const name = this.i18n ? this.i18n.t(key, undefined, fallback) : fallback;
      return { ...country, name };
    });
    return list.sort((a, b) =>
      a.name.localeCompare(b.name, lang, { sensitivity: 'base' }),
    );
  });

  /** País predeterminado resuelto a partir de `defaultCountry` / `defaultDialCode`. */
  private readonly defaultIso = computed(() => {
    const explicit = countryDataByIso(this.defaultCountry());
    if (explicit) return explicit.iso;
    const dial = normalizeDial(this.defaultDialCode());
    const candidates = SIREM_PHONE_COUNTRIES.filter((country) => country.dialCode === dial);
    if (candidates.length) return preferredCountryForDial(dial, '').iso;
    return (
      countryDataByIso(FALLBACK_COUNTRY)?.iso ??
      SIREM_PHONE_COUNTRIES[0]?.iso ??
      FALLBACK_COUNTRY
    );
  });

  /** ISO efectivo: el seleccionado o el predeterminado. */
  readonly resolvedIso = computed(() => {
    const explicit = countryDataByIso(this.country());
    return explicit ? explicit.iso : this.defaultIso();
  });

  /** País seleccionado con su nombre localizado. */
  readonly selectedCountry = computed<SiremPhoneCountry>(() => {
    const iso = this.resolvedIso();
    const list = this.resolvedCountries();
    return (
      list.find((country) => country.iso === iso) ??
      list.find((country) => country.iso === FALLBACK_COUNTRY) ??
      list[0]
    );
  });

  /** Indicativo activo sin `+` (p. ej. `57`). */
  readonly dialCode = computed(() => this.selectedCountry().dialCode);

  protected readonly resolvedSearchPlaceholder = computed(() => {
    const custom = this.searchPlaceholder();
    if (custom !== undefined) return custom;
    return this.i18n
      ? this.i18n.t('form.phoneSearchCountry')
      : 'Buscar país o indicativo…';
  });

  protected readonly resolvedCountryListLabel = computed(() =>
    this.i18n ? this.i18n.t('form.phoneCountryList') : 'Países e indicativos',
  );

  protected readonly resolvedNoCountries = computed(() => {
    const q = this.search().trim();
    return this.i18n
      ? this.i18n.t('form.phoneNoCountries', { query: q })
      : `Sin países para “${q}”.`;
  });

  protected readonly resolvedPhoneAria = computed(() => {
    if (this.label()) return this.label();
    if (this.placeholder()) return this.placeholder();
    return this.i18n ? this.i18n.t('form.phoneNumber') : 'Número de teléfono';
  });

  protected readonly countryButtonLabel = computed(() => {
    const selected = this.selectedCountry();
    const base = this.i18n ? this.i18n.t('form.phoneCountry') : 'País e indicativo';
    return `${base}: ${selected.name} +${selected.dialCode}`;
  });

  /** Países filtrados por nombre, ISO o indicativo. */
  readonly filteredCountries = computed<SiremPhoneCountry[]>(() => {
    const raw = this.search();
    const text = normalizeSearch(raw);
    if (!text) return this.resolvedCountries();
    const dialQuery = raw.replace(/[^0-9]/g, '');
    const onlyDial = dialQuery.length > 0 && /^[+\d\s().-]+$/.test(raw.trim());
    const matches = this.resolvedCountries().filter((country) => {
      const name = normalizeSearch(country.name);
      if (name.includes(text)) return true;
      if (country.iso.toLowerCase().includes(text)) return true;
      if (onlyDial && country.dialCode.startsWith(dialQuery)) return true;
      return false;
    });
    if (onlyDial) {
      return [...matches].sort((a, b) => {
        const aExact = a.dialCode === dialQuery ? 0 : 1;
        const bExact = b.dialCode === dialQuery ? 0 : 1;
        return aExact - bExact;
      });
    }
    return matches;
  });

  constructor() {
    // Sincroniza cambios externos de `value` (carga inicial, reset o formateo).
    effect(() => {
      const external = this.value();
      if (external === this.internalValue) return;
      const currentIso = untracked(() => this.resolvedIso());
      untracked(() => this.applyExternalValue(external, currentIso));
    });
  }

  flagOf(iso: string): string {
    return flagEmoji(iso);
  }

  boxClass(): string {
    return `sirem-field__box sirem-phone${
      this.error() ? ' sirem-field__box--error' : ''
    }${this.disabled() ? ' sirem-phone--disabled' : ''}`;
  }

  labelId(): string {
    return `sirem-phone-label-${this.uid}`;
  }

  hintId(): string {
    return `sirem-phone-hint-${this.uid}`;
  }

  toggleDropdown(): void {
    if (this.disabled() || this.readonly()) return;
    if (this.open()) {
      this.open.set(false);
      return;
    }
    this.search.set('');
    const selectedIso = this.selectedCountry().iso;
    const index = this.resolvedCountries().findIndex(
      (country) => country.iso === selectedIso,
    );
    this.activeIndex.set(index >= 0 ? index : 0);
    this.open.set(true);
    this.focusPanelWhenReady();
  }

  /** Espera a que el panel esté visible en la capa de overlays y enfoca el buscador. */
  private focusPanelWhenReady(): void {
    let attempts = 0;
    const tryFocus = (): void => {
      if (!this.open()) return;
      const panel = document.getElementById(this.panelId);
      const searchInput = panel?.querySelector('.sirem-phone__search') as HTMLInputElement | null;
      if (searchInput) {
        if (document.activeElement !== searchInput) {
          searchInput.focus({ preventScroll: true });
        }
        if (document.activeElement === searchInput) {
          this.scrollOptionIntoView('.sirem-phone__option--selected');
          return;
        }
      }
      if (attempts++ < 100) setTimeout(tryFocus, 20);
    };
    setTimeout(tryFocus, 0);
  }

  selectCountry(country: SiremPhoneCountry): void {
    if (this.disabled() || this.readonly()) return;
    this.country.set(country.iso);
    this.writeValue(this.national());
    this.open.set(false);
    this.search.set('');
    this.activeIndex.set(0);
    setTimeout(() => this.phoneInput()?.nativeElement.focus({ preventScroll: true }), 0);
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(0);
  }

  onSearchKeydown(event: KeyboardEvent): void {
    const list = this.filteredCountries();
    if (event.key === 'Escape') {
      this.open.set(false);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!list.length) return;
      this.activeIndex.update((index) => Math.min(index + 1, list.length - 1));
      this.scrollOptionIntoView('.sirem-phone__option--active');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!list.length) return;
      this.activeIndex.update((index) => Math.max(index - 1, 0));
      this.scrollOptionIntoView('.sirem-phone__option--active');
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const country = list[this.activeIndex()];
      if (country) this.selectCountry(country);
    }
  }

  onNationalInput(event: Event): void {
    const el = event.target as HTMLInputElement;
    const raw = el.value;
    if (raw.trim().startsWith('+')) {
      const digits = raw.replace(/\D/g, '');
      const detected = detectCountryForDigits(digits, this.resolvedIso());
      if (detected) {
        this.country.set(detected.iso);
        const national = digits.slice(detected.dialCode.length);
        this.national.set(national);
        el.value = national;
        this.writeValue(national);
        return;
      }
    }
    const digits = raw.replace(/\D/g, '');
    if (el.value !== digits) el.value = digits;
    this.national.set(digits);
    this.writeValue(digits);
  }

  private writeValue(nationalDigits: string): void {
    const full = nationalDigits ? `+${this.dialCode()}${nationalDigits}` : null;
    this.internalValue = full;
    this.value.set(full);
  }

  private applyExternalValue(raw: string | null, currentIso: string): void {
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      this.national.set('');
      this.internalValue = raw ?? null;
      return;
    }
    const text = String(raw).trim();
    if (text.startsWith('+')) {
      const digits = text.replace(/\D/g, '');
      if (!digits) {
        this.national.set('');
        this.internalValue = text;
        return;
      }
      const detected = detectCountryForDigits(digits, currentIso);
      if (detected) {
        if (detected.iso !== currentIso) this.country.set(detected.iso);
        const national = digits.slice(detected.dialCode.length);
        this.national.set(national);
        this.internalValue = `+${detected.dialCode}${national}`;
        return;
      }
    }
    this.national.set(text.replace(/\D/g, ''));
    this.internalValue = text;
  }

  private scrollOptionIntoView(selector: string): void {
    if (typeof document === 'undefined') return;
    setTimeout(() => {
      const panel = document.getElementById(this.panelId);
      const option = panel?.querySelector(selector) as HTMLElement | null;
      option?.scrollIntoView?.({ block: 'nearest' });
    }, 0);
  }
}
