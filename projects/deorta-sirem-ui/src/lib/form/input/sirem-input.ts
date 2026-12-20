import { HttpClient, HttpParams } from '@angular/common/http';
import { SiremOverlayTrigger } from '../../overlays/overlay/sirem-overlay-trigger';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';
import {
  SiremMaskDirective,
  type SiremMaskPattern,
} from '../../directives/mask/sirem-mask.directive';
import {
  booleanAttribute,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { SiremSelectOption } from '../select/sirem-select';

/** Tipo nativo del campo (atributo `type` del input HTML). */
export type SiremInputType = 'text' | 'number' | 'email' | 'password' | 'tel' | 'url';

/** Convierte cada elemento de `objects` en una opción del listado. */
export type SiremOptionsMapper = (item: unknown) => SiremSelectOption;

/**
 * Campo de texto con autocompletado integrado (doble vía con `[(value)]`).
 *
 * - Sin `options`: input normal.
 * - Con `type="password"`: muestra un botón de ojo dentro del campo para
 *   alternar entre valor oculto (`password`) y visible (`text`).
 * - Con `options`: combobox con sugerencias (permite texto libre) e indicador
 *   ✎ (`fi fi-rr-pen-field`) a la derecha del campo.
 * - Con `strictOptions` (alias `isStrict`): se comporta como **select**
 *   (solo admite valores de la lista) e indicador ▾ (`fi fi-rr-angle-small-down`).
 * - Con `multiple` (alias `isMultiple`): multi-selección con chips
 *   (`value` pasa a ser un array).
 * - Con `optionsEndpoint`: las opciones se descargan por HTTP (GET) esperando
 *   `{ objects: [...] }` (también acepta un array directo) + `optionsParams`
 *   como query params + `optionsMapper` para convertir cada elemento.
 *   Requiere `provideHttpClient()` en la app consumidora.
 * - Con `optionsResponsePath` (`"items"`, `"result.objects"`…): la lista se
 *   extrae navegando ese path dentro de la respuesta en vez de `objects`.
 * - Sin `optionsMapper`, el mapeo por defecto entiende
 *   `label/name/nombre/code/value/id` como etiqueta y
 *   `value/valor/id/code` como valor (p. ej. `{ nombre, valor }` directo).
 *
 * Uso:
 * ```html
 * <sirem-input-field label="EPS" [options]="eps" [(value)]="epsVal" />
 * <sirem-input-field label="Contraseña" type="password" [(value)]="clave" />
 * <sirem-input-field label="Lentes" [options]="lentes" strictOptions [(value)]="lente" />
 * <sirem-input-field label="Diagnósticos" optionsEndpoint="choices/choice"
 *   [optionsParams]="{ fieldKey: 'diagnoses' }" [optionsMapper]="mapDx"
 *   strictOptions multiple [(value)]="dx" />
 * <sirem-input-field label="EPS" optionsEndpoint="/api/eps"
 *   optionsResponsePath="result.objects" strictOptions [(value)]="eps" />
 * ```
 */
@Component({
  selector: 'sirem-input-field',
  standalone: true,
  imports: [SiremOverlayTrigger, SiremMaskDirective],
  styleUrl: './sirem-input.scss',
  template: `
    <!--
      El contenedor del campo es el disparador del overlay. Va en modo manual
      porque el panel se abre al enfocar (ver ensureOpen), no al hacer clic.
    -->
    <div
      class="sirem-field"
      [siremOverlay]="panelTpl"
      [open]="open()"
      (openChange)="open.set($event)"
      siremOverlayTrigger="manual"
      siremOverlayPlacement="bottom-start"
      [siremOverlayMatchTriggerWidth]="true"
      [siremOverlayLockScroll]="true"
    >
      @if (label()) {
        <span class="sirem-field__label" [id]="labelId()">
          {{ label() }}
          @if (required()) {
            <span class="sirem-field__required" aria-hidden="true">*</span>
          }
        </span>
      }

      @if (!hasList()) {
        <div class="sirem-input__wrap">
          @if (prefixIcon()) {
            <i [class]="prefixIcon() + ' sirem-input__prefix'" aria-hidden="true"></i>
          }
          <input
            [type]="effectiveType()"
            [value]="textValue()"
            (input)="onInput($event)"
            [siremMask]="mask()"
            (maskedChange)="onMaskedChange($event)"
            [placeholder]="placeholder()"
            [disabled]="disabled()"
            [readOnly]="readonly()"
            [required]="required()"
            [attr.min]="min() ?? null"
            [attr.max]="max() ?? null"
            [attr.aria-invalid]="!!error()"
            [attr.aria-labelledby]="label() ? labelId() : null"
            [attr.aria-describedby]="hintId()"
            [class]="boxClass()"
            [style.padding-left.rem]="padLeft()"
            [style.padding-right.rem]="padRight()"
          />
          @if (showPasswordToggle()) {
            <button
              type="button"
              (mousedown)="$event.preventDefault()"
              (click)="togglePasswordVisibility()"
              [disabled]="disabled()"
              [attr.aria-label]="passwordToggleLabel()"
              [attr.title]="passwordToggleLabel()"
              [attr.aria-pressed]="passwordVisible()"
              class="sirem-input__toggle"
            >
              <i
                [class]="passwordVisible() ? 'fi fi-rr-eye-crossed' : 'fi fi-rr-eye'"
                aria-hidden="true"
              ></i>
            </button>
          }
          @if (suffixIcon()) {
            <i
              [class]="suffixIcon() + ' sirem-input__suffix'"
              [style.right.rem]="showPasswordToggle() ? 2 : 0.75"
              aria-hidden="true"
            ></i>
          }
        </div>
      } @else {
        <div class="sirem-input__combo">
          @if (multipleEffective()) {
            <div
              [class]="boxClass() + ' sirem-input__multi'"
              (click)="focusBox()"
            >
              @if (prefixIcon()) {
                <i [class]="prefixIcon() + ' sirem-input__prefix-inline'" aria-hidden="true"></i>
              }
              @for (chip of chips(); track chip.value) {
                <span class="sirem-input__chip">
                  {{ chip.label }}
                  <button
                    type="button"
                    (click)="removeChip(chip.value, $event)"
                    [disabled]="disabled()"
                    [attr.aria-label]="'Quitar ' + chip.label"
                    class="sirem-input__chip-x"
                  >
                    ✕
                  </button>
                </span>
              }
              <input
                #filterInput
                [value]="text()"
                (input)="onFilter($event)"
                (focus)="ensureOpen()"
                (click)="ensureOpen()"
                (keydown)="onKeydown($event)"
                (blur)="onBlur()"
                [placeholder]="chips().length ? '' : placeholder()"
                [disabled]="disabled()"
                [readOnly]="readonly()"
                role="combobox"
                aria-autocomplete="list"
                [attr.aria-expanded]="open()"
                [attr.aria-controls]="listId()"
                [attr.aria-labelledby]="label() ? labelId() : null"
                [attr.aria-invalid]="!!error()"
                [style.padding-left.rem]="padLeft()"
                class="sirem-input__filter"
              />
            </div>
          } @else {
            @if (prefixIcon()) {
              <i [class]="prefixIcon() + ' sirem-input__prefix'" aria-hidden="true"></i>
            }
            <input
              [type]="type()"
              [value]="text()"
              (input)="onFilter($event)"
              (focus)="ensureOpen()"
              (click)="ensureOpen()"
              (keydown)="onKeydown($event)"
              (blur)="onBlur()"
              [placeholder]="placeholder()"
              [disabled]="disabled()"
              [readOnly]="readonly()"
              [required]="required()"
              [attr.min]="min() ?? null"
              [attr.max]="max() ?? null"
              role="combobox"
              aria-autocomplete="list"
              [attr.aria-expanded]="open()"
              [attr.aria-controls]="listId()"
              [attr.aria-labelledby]="label() ? labelId() : null"
              [attr.aria-invalid]="!!error() || !!strictError()"
              [attr.aria-describedby]="hintId()"
              [class]="boxClass()"
              [style.padding-left.rem]="padLeft()"
              [style.padding-right.rem]="padRight()"
            />
            @if (showClear()) {
              <button
                type="button"
                (mousedown)="$event.preventDefault()"
                (click)="clear()"
                [disabled]="disabled()"
                aria-label="Quitar selección"
                title="Quitar selección"
                class="sirem-input__clear"
              >
                <i class="fi fi-rr-trash" aria-hidden="true"></i>
              </button>
            }
            <span
              aria-hidden="true"
              class="sirem-input__chev"
              [class.sirem-input__chev--free]="!strictEffective()"
              [class.sirem-input__chev--open]="open()"
            >
              <i
                [class]="strictEffective() ? 'fi fi-rr-angle-small-down' : 'fi fi-rr-pen-field'"
                aria-hidden="true"
              ></i>
            </span>
            @if (suffixIcon()) {
              <i
                [class]="suffixIcon() + ' sirem-input__suffix'"
                [style.right.rem]="suffixRight()"
                aria-hidden="true"
              ></i>
            }
          }

        </div>
      }

      @if (error() || strictError()) {
        <span role="alert" class="sirem-field__error">
          {{ error() || strictError() }}
        </span>
      } @else if (hint()) {
        <span [id]="hintId()" class="sirem-field__hint">{{ hint() }}</span>
      }
    </div>

    <!--
      Sugerencias en la capa de overlays. Se conecta en modo manual porque el
      campo se abre al recibir el foco, no al hacer clic; el vinculo open mantiene
      el estado propio del componente como unica fuente de verdad.
    -->
    <ng-template #panelTpl>
      <ul
        role="listbox"
        [id]="listId()"
        [attr.aria-label]="label() || 'Opciones'"
        class="sirem-input__panel"
      >

          @if (loading()) {
            <li class="sirem-input__state" aria-disabled="true">{{ loadingText() }}</li>
          } @else if (remoteError()) {
            <li class="sirem-input__state sirem-input__state--error" aria-disabled="true">
              {{ remoteError() }}
            </li>
          } @else {
            @for (opt of suggestions(); track opt.value; let i = $index) {
              <li role="option" [id]="listId() + '-' + i" [attr.aria-selected]="isSelected(opt)">
                <button
                  type="button"
                  (mousedown)="$event.preventDefault()"
                  (click)="choose(opt)"
                  (mouseenter)="active.set(i)"
                  class="sirem-input__option-btn"
                  [class.sirem-input__option-btn--active]="i === active()"
                >
                  <span class="sirem-input__option-label">{{ opt.label }}</span>
                  @if (isSelected(opt)) {
                    <span class="sirem-input__check" aria-hidden="true">
                      <i class="fi fi-rr-check" aria-hidden="true"></i>
                    </span>
                  }
                </button>
              </li>
            } @empty {
              <li class="sirem-input__state" aria-disabled="true">
                @if (strictEffective()) {
                  Sin coincidencias.
                } @else {
                  Pulsa Enter para usar “{{ text() }}”.
                }
              </li>
            }
          }

      </ul>
    </ng-template>
  `,
})
export class SiremInput {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  protected readonly loadingText = computed(() => {
    return this.i18n ? this.i18n.t('form.loadingOptions') : 'Cargando opciones…';
  });

  /** Valor del campo (texto, número o array en multiselección), con enlace de dos vías. */
  readonly value = model<string | number | (string | number)[] | null>(null);
  /** Máscara configurable para el campo (patrón string con tokens, RegExp o SiremMaskConfig). */
  readonly mask = input<SiremMaskPattern | null>(null);
  /** Tipo de control nativo: `text`, `number`, `email`, `password`, `tel` o `url`. */
  readonly type = input<SiremInputType>('text');
  /** Etiqueta visible sobre el control. */
  readonly label = input('');
  /** Texto de ayuda que aparece mientras el campo está vacío. */
  readonly placeholder = input('');
  /** Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay. */
  readonly hint = input('');
  /** Mensaje de error. Con texto, el campo se marca en rojo y se anuncia. */
  readonly error = input('');
  /** Marca el campo como obligatorio (`aria-required` e indicador visual). */
  readonly required = input(false);
  /** Deshabilita el control: no se puede enfocar ni editar. */
  readonly disabled = input(false);
  /** Solo lectura: se puede enfocar y copiar, pero no editar. */
  readonly readonly = input(false);
  /** Valor mínimo con `type="number"`. */
  readonly min = input<number | null>(null);
  /** Valor máximo con `type="number"`. */
  readonly max = input<number | null>(null);

  /** Opciones estáticas del autocompletado. */
  readonly options = input<SiremSelectOption[]>([]);
  /** URL GET que devuelve `{ objects: [...] }` (o un array directo). */
  readonly optionsEndpoint = input<string | null>(null);
  /** Alias de `optionsEndpoint`. */
  readonly endpointOptions = input<string | null>(null);
  /** Query params del endpoint. */
  readonly optionsParams = input<Record<string, unknown>>({});
  /** Alias de `optionsParams` (formato Lion: `optionsEndpointParams`). */
  readonly optionsEndpointParams = input<Record<string, unknown> | null>(null);
  /**
   * Ruta por puntos hasta el array dentro de la respuesta
   * (p. ej. `"items"`, `"result.objects"`, `"data.items"`).
   * Sin definir acepta un array directo o `{ objects: [...] }`.
   */
  readonly optionsResponsePath = input<string | null>(null);
  /** Convierte cada elemento remoto en `{ value, label }`. */
  readonly optionsMapper = input<SiremOptionsMapper | null>(null);
  /** Solo admite valores de la lista → se comporta como select. */
  readonly strictOptions = input(false, { transform: booleanAttribute });
  /** Alias de `strictOptions`. */
  readonly isStrict = input(false, { transform: booleanAttribute });
  /** Multi-selección con chips (`value` es un array). */
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Alias de `multiple`. */
  readonly isMultiple = input(false, { transform: booleanAttribute });
  /** Icono inicial (clase `fi fi-rr-user`). Reserva espacio a la izquierda. */
  readonly prefixIcon = input('');
  /** Icono final (clase `fi fi-rr-eye`). Reserva espacio a la derecha. */
  readonly suffixIcon = input('');

  private readonly http = inject(HttpClient, { optional: true });
  private readonly filterBox = viewChild<ElementRef<HTMLInputElement>>('filterInput');
  private readonly overlayTrigger = viewChild(SiremOverlayTrigger);

  readonly open = signal(false);
  readonly text = signal('');
  /** Indica si el usuario está modificando activamente el texto del campo. */
  readonly userIsFiltering = signal(false);
  /** Estado del botón mostrar/ocultar cuando `type="password"`. */
  readonly passwordVisible = signal(false);
  readonly active = signal(0);
  readonly loading = signal(false);
  readonly remoteError = signal('');
  readonly strictError = signal('');
  private readonly remote = signal<SiremSelectOption[]>([]);
  private loadedKey: string | null = null;

  readonly strictEffective = computed(() => this.strictOptions() || this.isStrict());
  readonly multipleEffective = computed(() => this.multiple() || this.isMultiple());
  /** Tipo efectivo del `<input>`: `text` mientras la contraseña está visible. */
  readonly effectiveType = computed(() =>
    this.type() === 'password' && this.passwordVisible() ? 'text' : this.type(),
  );
  /** El botón de ojo solo existe para campos de contraseña sin lista de opciones. */
  readonly showPasswordToggle = computed(() => this.type() === 'password' && !this.hasList());
  /** Etiqueta accesible y tooltip del botón mostrar/ocultar contraseña. */
  readonly passwordToggleLabel = computed(() => {
    const visible = this.passwordVisible();
    if (this.i18n) return this.i18n.t(visible ? 'form.hidePassword' : 'form.showPassword');
    return visible ? 'Ocultar contraseña' : 'Mostrar contraseña';
  });
  readonly endpointEffective = computed(() => this.optionsEndpoint() ?? this.endpointOptions());
  readonly paramsEffective = computed(() => ({
    ...this.optionsParams(),
    ...(this.optionsEndpointParams() ?? {}),
  }));
  /** Ruta normalizada (`"result.objects"` → `["result", "objects"]`). */
  readonly pathEffective = computed(() =>
    (this.optionsResponsePath() ?? '')
      .split('.')
      .map((p) => p.trim())
      .filter(Boolean),
  );

  readonly hasList = computed(
    () => this.options().length > 0 || !!this.endpointEffective(),
  );

  private readonly allOptions = computed(() => [
    ...this.options(),
    ...this.remote().filter(
      (r) => !this.options().some((o) => String(o.value) === String(r.value)),
    ),
  ]);

  readonly suggestions = computed(() => {
    // Si hay un valor seleccionado y el usuario no está modificando activamente el texto
    // (solo hizo foco o clic para abrir el menú), muestra todas las opciones disponibles.
    if (!this.userIsFiltering() && this.value() !== null && !this.multipleEffective()) {
      return this.allOptions().slice(0, 50);
    }
    const q = this.text().trim().toLowerCase();
    return this.allOptions().filter((o) => !q || o.label.toLowerCase().includes(q)).slice(0, 50);
  });

  /** Texto del input simple (sin lista). */
  readonly textValue = computed(() => {
    const v = this.value();
    return Array.isArray(v) ? '' : (v ?? '');
  });

  readonly chips = computed(() => {
    const v = this.value();
    if (!Array.isArray(v)) return [];
    const all = this.allOptions();
    return v.map((val) => {
      const found = all.find((o) => String(o.value) === String(val));
      return { value: val, label: found ? found.label : String(val) };
    });
  });

  constructor() {
    /* Al dejar de ser contraseña se oculta de nuevo el valor. */
    effect(() => {
      const type = this.type();
      untracked(() => {
        if (type !== 'password') this.passwordVisible.set(false);
      });
    });

    /*
     * Sincroniza el texto visible cuando el valor llega desde fuera (carga
     * inicial, formulario restaurado o etiqueta de una opción remota). No
     * interfiere al escribir: mientras se teclea cambia `text`, no `value`.
     */
    let prevVal: string | number | null = null;
    effect(() => {
      const value = this.value();
      if (Array.isArray(value) || value === null || value === undefined || value === '') {
        prevVal = null;
        return;
      }
      if (value !== prevVal) {
        prevVal = value;
        const option = this.allOptions().find((o) => String(o.value) === String(value));
        const label = option ? option.label : String(value);
        untracked(() => {
          if (this.text() !== label) this.text.set(label);
        });
      }
    });

    /*
     * Cuando cambia la lista de sugerencias filtradas y el menú está abierto,
     * se recalcula la posición para que si el panel está situado arriba se
     * mantenga siempre pegado al borde superior del campo a medida que se filtra.
     */
    effect(() => {
      this.suggestions();
      if (this.open()) {
        untracked(() => {
          setTimeout(() => {
            this.overlayTrigger()?.reposition();
          });
        });
      }
    });
  }

  boxClass(): string {
    const invalid = !!(this.error() || this.strictError());
    const sizing = this.multipleEffective() ? 'sirem-input__multi' : 'sirem-input';
    return `sirem-field__box ${sizing}${invalid ? ' sirem-field__box--error' : ''}`;
  }

  /** ✕ lateral con valor: quita el texto/selección (estricto y autocompletado). */
  readonly showClear = computed(() => {
    if (this.multipleEffective() || this.disabled() || this.readonly()) return false;
    if (!this.hasList()) return false;
    const v = this.value();
    const hasValue = v !== null && v !== undefined && !(typeof v === 'string' && v === '');
    return hasValue || this.text().trim() !== '';
  });

  /** Reserva espacio a la derecha para ✕ y ▾/✎ sin tapar el texto. */
  readonly padRight = computed<number | null>(() => {
    if (!this.hasList() || this.multipleEffective()) {
      if (this.showPasswordToggle()) {
        return 0.75 + (this.suffixIcon() ? 2.5 : 1.25);
      }
      return this.suffixIcon() ? 2.5 : null;
    }
    let slots = 1; // ▾ (estricto) o ✎ (texto libre), siempre presente en la lista
    if (this.showClear()) slots++;
    if (this.suffixIcon()) slots++;
    return 0.75 + slots * 1.25;
  });

  readonly padLeft = computed<number | null>(() => (this.prefixIcon() ? 2.5 : null));

  /** Posición del sufijo contando el indicador ▾/✎ y la ✕ previos desde el borde. */
  readonly suffixRight = computed(() => {
    let n = 0;
    if (!this.multipleEffective()) {
      n++; // ▾ (estricto) o ✎ (texto libre)
      if (this.showClear()) n++;
    }
    return 0.75 + n * 1.25;
  });

  clear(): void {
    this.value.set(null);
    this.text.set('');
    this.strictError.set('');
    this.close();
  }

  /** Alterna entre contraseña oculta (`password`) y visible (`text`). */
  togglePasswordVisibility(): void {
    if (this.type() !== 'password' || this.hasList()) return;
    this.passwordVisible.update((visible) => !visible);
  }

  labelId(): string {
    return `lbl-${this.label().replace(/\W+/g, '-').toLowerCase() || 'field'}`;
  }

  hintId(): string {
    return `hint-${this.label().replace(/\W+/g, '-').toLowerCase() || 'field'}`;
  }

  listId(): string {
    return `${this.hintId()}-opts`;
  }

  // ---- entrada sin lista ----
  onInput(event: Event): void {
    const el = event.target as HTMLInputElement;
    this.value.set(
      this.type() === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value,
    );
  }

  onMaskedChange(masked: string): void {
    if (this.type() !== 'number') {
      this.value.set(masked);
    }
  }

  // ---- combobox ----
  ensureOpen(): void {
    if (this.disabled() || this.readonly()) return;
    this.userIsFiltering.set(false);
    this.loadRemote();
    this.open.set(true);
    const selIdx = this.allOptions().findIndex((o) => this.isSelected(o));
    this.active.set(selIdx >= 0 ? selIdx : 0);
  }

  close(): void {
    this.userIsFiltering.set(false);
    this.open.set(false);
  }

  focusBox(): void {
    this.ensureOpen();
    this.filterBox()?.nativeElement.focus();
  }

  onFilter(event: Event): void {
    this.userIsFiltering.set(true);
    this.text.set((event.target as HTMLInputElement).value);
    this.strictError.set('');
    if (this.disabled() || this.readonly()) return;
    this.loadRemote();
    this.open.set(true);
    this.active.set(0);
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.open() && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      this.ensureOpen();
      event.preventDefault();
      return;
    }
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.active.update((i) => Math.min(i + 1, this.suggestions().length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.active.update((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const opt = this.suggestions()[this.active()];
      if (opt) this.choose(opt);
      else if (!this.strictEffective() && this.text().trim()) this.commitFree(this.text().trim());
      else if (this.strictEffective()) this.revertStrict();
    }
  }

  onBlur(): void {
    if (!this.open()) {
      if (this.strictEffective()) this.revertStrict();
      return;
    }
    // El backdrop cierra el panel; si se sale con Tab, valida estricto.
    setTimeout(() => {
      if (this.strictEffective()) this.revertStrict();
    });
  }

  choose(opt: SiremSelectOption): void {
    this.strictError.set('');
    if (this.multipleEffective()) {
      const current = Array.isArray(this.value()) ? [...(this.value() as (string | number)[])] : [];
      if (!current.some((v) => String(v) === String(opt.value))) current.push(opt.value);
      this.value.set(current);
      this.text.set('');
    } else {
      this.value.set(opt.value);
      this.text.set(opt.label);
    }
    this.close();
  }

  commitFree(raw: string): void {
    if (this.multipleEffective()) {
      const current = Array.isArray(this.value()) ? [...(this.value() as (string | number)[])] : [];
      if (!current.some((v) => String(v) === raw)) current.push(raw);
      this.value.set(current);
      this.text.set('');
    } else {
      this.value.set(this.type() === 'number' && raw !== '' ? Number(raw) : raw);
    }
    this.close();
  }

  removeChip(val: string | number, event: Event): void {
    event.stopPropagation();
    if (!Array.isArray(this.value())) return;
    this.value.set((this.value() as (string | number)[]).filter((v) => String(v) !== String(val)));
  }

  isSelected(opt: SiremSelectOption): boolean {
    const v = this.value();
    if (Array.isArray(v)) return v.some((x) => String(x) === String(opt.value));
    return v !== null && v !== undefined && String(v) === String(opt.value);
  }

  private revertStrict(): void {
    this.userIsFiltering.set(false);
    if (this.multipleEffective()) {
      this.text.set('');
      return;
    }
    const v = this.value();
    if (v === null || v === undefined || v === '') {
      this.text.set('');
      this.strictError.set('');
      return;
    }
    const found = this.allOptions().find((o) => String(o.value) === String(v));
    if (found) {
      this.text.set(found.label);
      this.strictError.set('');
    } else if (this.text().trim() !== '') {
      // Texto libre no permitido en modo estricto: se revierte.
      const byLabel = this.allOptions().find(
        (o) => o.label.toLowerCase() === this.text().trim().toLowerCase(),
      );
      if (byLabel) {
        this.value.set(byLabel.value);
        this.text.set(byLabel.label);
        this.strictError.set('');
      } else {
        this.value.set(null);
        this.text.set('');
        this.strictError.set('Selecciona una opción válida de la lista.');
      }
    }
  }

  private loadRemote(): void {
    const url = this.endpointEffective();
    if (!url || this.loading()) return;
    const key = url + JSON.stringify(this.paramsEffective());
    if (this.loadedKey === key) return;
    if (!this.http) {
      this.remoteError.set('HttpClient no disponible: agrega provideHttpClient().');
      return;
    }
    this.loading.set(true);
    this.remoteError.set('');
    let params = new HttpParams();
    for (const [k, v] of Object.entries(this.paramsEffective())) {
      if (v !== null && v !== undefined) params = params.set(k, String(v));
    }
    this.http.get<unknown>(url, { params }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.loadedKey = key;
        const list = resolveResponseList(res, this.pathEffective());
        if (!Array.isArray(list)) {
          this.remoteError.set('El endpoint debe devolver { objects: [...] }.');
          return;
        }
        const map = this.optionsMapper() ?? defaultMapper;
        const mapped = list.map((item) => {
          try {
            return map(item);
          } catch {
            return { value: String(item), label: String(item) };
          }
        });
        this.remote.set(mapped);
        // Si ya había un valor remoto seleccionado, muestra su etiqueta.
        if (!this.multipleEffective()) {
          const v = this.value();
          const found = mapped.find((o) => String(o.value) === String(v));
          if (found && this.text() === String(v ?? '')) this.text.set(found.label);
        }
      },
      error: () => {
        this.loading.set(false);
        this.remoteError.set('No se pudieron cargar las opciones.');
      },
    });
  }
}

function defaultMapper(item: unknown): SiremSelectOption {
  if (item && typeof item === 'object') {
    const o = item as Record<string, unknown>;
    const label =
      o['label'] ?? o['name'] ?? o['nombre'] ?? o['code'] ?? o['value'] ?? o['id'];
    const value = o['value'] ?? o['valor'] ?? o['id'] ?? o['code'] ?? label;
    return { value: String(value ?? ''), label: String(label ?? '') };
  }
  return { value: String(item), label: String(item) };
}

/**
 * Extrae el array de opciones de la respuesta: con `path` navega
 * por puntos (`"result.objects"`); sin path acepta un array directo
 * o `{ objects: [...] }`. Devuelve `null` si no hay array válido.
 */
function resolveResponseList(res: unknown, path: string[]): unknown {
  if (!path.length) {
    if (Array.isArray(res)) return res;
    return (res as { objects?: unknown } | null)?.objects ?? null;
  }
  let node: unknown = res;
  for (const key of path) {
    if (!node || typeof node !== 'object') return null;
    node = (node as Record<string, unknown>)[key];
  }
  return Array.isArray(node) ? node : null;
}
