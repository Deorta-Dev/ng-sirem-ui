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
  DestroyRef,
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
 * - Con `optionsValuesParam` (por defecto `'value'`) consulta al endpoint los
 *   labels de los valores actuales (único o múltiple) que no estén entre las
 *   opciones cargadas. `optionsValuesEndpoint` y `optionsValuesResponsePath`
 *   permiten usar otro endpoint o ruta para esa consulta.
 * - Con `optionsPaginated` carga más páginas al llegar al final del listado
 *   (`optionsPageParam`=`$page`, `optionsSizeParam`=`$size`, `optionsPageSize`,
 *   `optionsPageStart`) y se detiene con página vacía/incompleta, sin
 *   resultados nuevos o cuando `total`/`hasMore` indican el final.
 * - Con `optionsSearchParam` (p. ej. `'search'`) hace búsqueda remota con
 *   antirrebote y reinicia la paginación; sin él, filtra localmente.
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
        #panelList
        role="listbox"
        [id]="listId()"
        [attr.aria-label]="label() || 'Opciones'"
        class="sirem-input__panel"
        (scroll)="onPanelScroll($event)"
      >

          @if (loading()) {
            <li class="sirem-input__state" aria-disabled="true">{{ loadingText() }}</li>
          } @else if (remoteError() && !allOptions().length) {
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
              @if (!loadingMore() && !remoteError()) {
                <li class="sirem-input__state" aria-disabled="true">
                  @if (strictEffective()) {
                    Sin coincidencias.
                  } @else {
                    Pulsa Enter para usar “{{ text() }}”.
                  }
                </li>
              }
            }
            @if (loadingMore()) {
              <li class="sirem-input__state sirem-input__state--more" aria-disabled="true">
                {{ loadingMoreText() }}
              </li>
            } @else if (remoteError()) {
              <li class="sirem-input__state sirem-input__state--error" aria-disabled="true">
                {{ remoteError() }}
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

  protected readonly loadingMoreText = computed(() => {
    return this.i18n ? this.i18n.t('form.loadingMoreOptions') : 'Cargando más opciones…';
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
  /**
   * Query param para consultar labels de los valores seleccionados actuales
   * (único o múltiple). Por defecto `'value'`; `null` desactiva la consulta.
   */
  readonly optionsValuesParam = input<string | null>('value');
  /**
   * URL opcional para obtener los labels de los valores actuales. Si se omite
   * se usa el mismo `optionsEndpoint`.
   */
  readonly optionsValuesEndpoint = input<string | null>(null);
  /**
   * Ruta de respuesta para los labels de valores actuales; si se omite usa
   * `optionsResponsePath` (acepta array o mapa `{ value: label }`).
   */
  readonly optionsValuesResponsePath = input<string | null>(null);
  /** Activa la carga de más páginas al llegar al final del listado. */
  readonly optionsPaginated = input(false, { transform: booleanAttribute });
  /** Query param de página (defecto `$page`). */
  readonly optionsPageParam = input('$page');
  /** Query param de tamaño de página (defecto `$size`). */
  readonly optionsSizeParam = input('$size');
  /** Tamaño de página solicitado cuando `optionsPaginated` está activo. */
  readonly optionsPageSize = input(20);
  /** Número de la primera página (1 por defecto; usa 0 para APIs base 0). */
  readonly optionsPageStart = input(1);
  /**
   * Query param de búsqueda remota (p. ej. `'search'`). Si se define, al
   * escribir se consulta de nuevo el endpoint con antirrebote y se reinicia
   * la paginación. Si se omite, el filtrado es local.
   */
  readonly optionsSearchParam = input<string | null>(null);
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
  private readonly destroyRef = inject(DestroyRef);
  private readonly filterBox = viewChild<ElementRef<HTMLInputElement>>('filterInput');
  private readonly panelList = viewChild<ElementRef<HTMLElement>>('panelList');
  private readonly overlayTrigger = viewChild(SiremOverlayTrigger);

  readonly open = signal(false);
  readonly text = signal('');
  /** Indica si el usuario está modificando activamente el texto del campo. */
  readonly userIsFiltering = signal(false);
  /** Estado del botón mostrar/ocultar cuando `type="password"`. */
  readonly passwordVisible = signal(false);
  readonly active = signal(0);
  readonly loading = signal(false);
  /** Carga de una página adicional al final del listado. */
  readonly loadingMore = signal(false);
  readonly remoteError = signal('');
  readonly strictError = signal('');
  private readonly remote = signal<SiremSelectOption[]>([]);
  private readonly valueLabels = signal<SiremSelectOption[]>([]);
  private loadedKey: string | null = null;
  private activeRemoteKey: string | null = null;
  private remoteSeq = 0;
  private remotePage = 0;
  private remoteHasMore = false;
  private labelsRequestKey = '';
  private labelsConfigSig = '';
  private remoteConfigSig = '';
  private searchTimer: ReturnType<typeof setTimeout> | null = null;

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
  readonly pathEffective = computed(() => parseDottedPath(this.optionsResponsePath()));
  /** Endpoint efectivo para labels de valores actuales. */
  readonly valuesEndpointEffective = computed(
    () => this.optionsValuesEndpoint() ?? this.endpointEffective(),
  );
  /** Ruta efectiva para labels de valores actuales. */
  readonly valuesPathEffective = computed(() =>
    parseDottedPath(this.optionsValuesResponsePath() ?? this.optionsResponsePath()),
  );

  readonly hasList = computed(
    () => this.options().length > 0 || !!this.endpointEffective(),
  );

  protected readonly allOptions = computed(() => {
    const merged: SiremSelectOption[] = [];
    const seen = new Set<string>();
    for (const source of [this.options(), this.remote(), this.valueLabels()]) {
      for (const option of source) {
        const key = String(option.value);
        if (seen.has(key)) continue;
        seen.add(key);
        merged.push(option);
      }
    }
    return merged;
  });

  readonly suggestions = computed(() => {
    const all = this.allOptions();
    const remote = !!this.endpointEffective();
    // Si hay un valor seleccionado y el usuario no está modificando activamente el
    // texto (solo hizo foco o clic para abrir el menú), muestra todas las disponibles.
    if (!this.userIsFiltering() && this.value() !== null && !this.multipleEffective()) {
      return remote ? all : all.slice(0, 50);
    }
    // Con búsqueda remota activa el backend ya filtró: no se recorta localmente.
    if (remote && this.optionsSearchParam() && this.userIsFiltering()) {
      return all;
    }
    const q = this.text().trim().toLowerCase();
    const filtered = all.filter((o) => !q || o.label.toLowerCase().includes(q));
    return remote ? filtered : filtered.slice(0, 50);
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
     * Reinicia la lista remota y la paginación cuando cambia la configuración
     * del endpoint (URL, params, ruta, paginación o búsqueda remota).
     */
    effect(() => {
      const signature = JSON.stringify({
        endpoint: this.endpointEffective(),
        params: this.paramsEffective(),
        path: this.pathEffective(),
        paginated: this.optionsPaginated(),
        pageParam: this.optionsPageParam(),
        sizeParam: this.optionsSizeParam(),
        pageSize: this.optionsPageSize(),
        pageStart: this.optionsPageStart(),
        searchParam: this.optionsSearchParam(),
      });
      if (signature === this.remoteConfigSig) return;
      const initial = this.remoteConfigSig === '';
      this.remoteConfigSig = signature;
      untracked(() => {
        if (!initial) this.resetRemoteState();
        if (!initial && this.open() && this.endpointEffective()) this.loadRemote();
      });
    });

    /* Reinicia los labels de valores cuando cambia su endpoint/params/ruta. */
    effect(() => {
      const signature = JSON.stringify({
        endpoint: this.valuesEndpointEffective(),
        params: this.paramsEffective(),
        path: this.valuesPathEffective(),
        param: this.optionsValuesParam(),
        paginated: this.optionsPaginated(),
        pageParam: this.optionsPageParam(),
        sizeParam: this.optionsSizeParam(),
        pageSize: this.optionsPageSize(),
        pageStart: this.optionsPageStart(),
      });
      if (signature === this.labelsConfigSig) return;
      const initial = this.labelsConfigSig === '';
      this.labelsConfigSig = signature;
      if (!initial) {
        this.valueLabels.set([]);
        this.labelsRequestKey = '';
      }
    });

    /*
     * Sincroniza el texto visible cuando el valor llega desde fuera (carga
     * inicial, formulario restaurado o etiqueta de una opción remota). No
     * interfiere al escribir: mientras se teclea cambia `text`, no `value`.
     */
    let prevVal: string | number | null = null;
    let prevLabel: string | null = null;
    effect(() => {
      const value = this.value();
      if (Array.isArray(value) || value === null || value === undefined || value === '') {
        prevVal = null;
        prevLabel = null;
        return;
      }
      const all = this.allOptions();
      const filtering = this.userIsFiltering();
      const option = all.find((o) => String(o.value) === String(value));
      const label = option ? option.label : String(value);
      if (value !== prevVal) {
        prevVal = value;
        prevLabel = label;
        untracked(() => {
          if (this.text() !== label) this.text.set(label);
        });
        return;
      }
      if (label !== prevLabel && !filtering) {
        const previous = prevLabel;
        prevLabel = label;
        untracked(() => {
          const current = this.text();
          if (current === String(value) || current === (previous ?? '') || current === '') {
            this.text.set(label);
          }
        });
      }
    });

    /*
     * Obtiene del endpoint los labels de los valores actuales (único o
     * múltiple) que todavía no estén entre las opciones cargadas.
     */
    effect(() => {
      const value = this.value();
      const endpoint = this.valuesEndpointEffective();
      const param = this.optionsValuesParam();
      const path = this.valuesPathEffective();
      const params = this.paramsEffective();
      const paginated = this.optionsPaginated();
      const pageParam = this.optionsPageParam();
      const sizeParam = this.optionsSizeParam();
      const pageSize = normalizePageSize(this.optionsPageSize());
      const pageStart = this.optionsPageStart();
      const values = extractSelectedValues(value);
      if (!endpoint || !param || !values.length) return;
      const all = this.allOptions();
      const missing = values.filter((v) => !all.some((o) => String(o.value) === v));
      if (!missing.length) return;
      untracked(() =>
        this.loadValueLabels(endpoint, param, missing, path, params, {
          paginated,
          pageParam,
          sizeParam,
          pageSize,
          pageStart,
        }),
      );
    });

    this.destroyRef.onDestroy(() => {
      if (this.searchTimer) clearTimeout(this.searchTimer);
      this.remoteSeq++;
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
    if (this.optionsSearchParam()) this.scheduleRemoteSearch();
    else this.loadRemote();
    this.open.set(true);
    this.active.set(0);
  }

  /** Al hacer scroll al final del listado solicita la siguiente página remota. */
  onPanelScroll(event: Event): void {
    const panel = event.target as HTMLElement | null;
    if (!panel) return;
    if (panel.scrollHeight - panel.scrollTop - panel.clientHeight <= 32) {
      this.loadMoreRemote();
    }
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
      const list = this.suggestions();
      if (list.length && this.active() >= list.length - 1) this.loadMoreRemote();
      this.active.update((i) => Math.min(i + 1, Math.max(0, list.length - 1)));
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

  /** Carga la primera página (o la única página) de opciones remotas. */
  private loadRemote(): void {
    const url = this.endpointEffective();
    if (!url) return;
    const key = this.remoteKey();
    if (this.loadedKey === key) return;
    if (this.loading() && this.activeRemoteKey === key) return;
    if (!this.http) {
      this.remoteError.set('HttpClient no disponible: agrega provideHttpClient().');
      return;
    }
    this.remoteSeq++;
    const seq = this.remoteSeq;
    this.activeRemoteKey = key;
    this.loading.set(true);
    this.loadingMore.set(false);
    this.remoteError.set('');
    this.remote.set([]);
    this.remotePage = 0;
    this.remoteHasMore = false;
    const page = this.normalizedPageStart();
    this.fetchRemotePage(url, key, page, seq, false);
  }

  /** Carga la página siguiente; se invoca al llegar al final del listado. */
  loadMoreRemote(): void {
    const url = this.endpointEffective();
    if (
      !url ||
      !this.optionsPaginated() ||
      !this.remoteHasMore ||
      this.loading() ||
      this.loadingMore()
    ) {
      return;
    }
    if (!this.http) return;
    const key = this.remoteKey();
    if (this.loadedKey !== key) {
      this.loadRemote();
      return;
    }
    const seq = this.remoteSeq;
    const page = this.remotePage + 1;
    this.loadingMore.set(true);
    this.remoteError.set('');
    this.fetchRemotePage(url, key, page, seq, true);
  }

  private fetchRemotePage(
    url: string,
    key: string,
    page: number,
    seq: number,
    isMore: boolean,
  ): void {
    const params = this.buildRemoteHttpParams({
      page,
      search: this.activeRemoteSearch(),
    });
    this.http!.get<unknown>(url, { params }).subscribe({
      next: (res) => {
        if (seq !== this.remoteSeq) return;
        if (isMore) this.loadingMore.set(false);
        else this.loading.set(false);
        const list = resolveResponseList(res, this.pathEffective());
        if (!Array.isArray(list)) {
          this.remoteError.set('El endpoint debe devolver { objects: [...] }.');
          if (!isMore) {
            this.loadedKey = null;
            this.remoteHasMore = false;
          }
          return;
        }
        const mapped = mapOptions(list, this.optionsMapper() ?? defaultMapper);
        if (!isMore) {
          const unique = mergeUniqueOptions([], mapped);
          this.remote.set(unique);
          this.loadedKey = key;
          this.remotePage = page;
          this.remoteHasMore = this.computeHasMore(
            res,
            list,
            page,
            unique.length,
            unique.length,
          );
        } else {
          const before = this.remote();
          const merged = mergeUniqueOptions(before, mapped);
          const added = merged.length - before.length;
          this.remote.set(merged);
          this.remotePage = page;
          this.remoteHasMore = this.computeHasMore(
            res,
            list,
            page,
            added,
            merged.length,
          );
        }
        this.maybeAutoLoadMore();
      },
      error: () => {
        if (seq !== this.remoteSeq) return;
        if (isMore) {
          this.loadingMore.set(false);
          this.remoteError.set('No se pudieron cargar más opciones.');
          this.remoteHasMore = false;
        } else {
          this.loading.set(false);
          this.remoteError.set('No se pudieron cargar las opciones.');
          this.loadedKey = null;
          this.remoteHasMore = false;
        }
      },
    });
  }

  private computeHasMore(
    res: unknown,
    rawList: unknown[],
    page: number,
    addedCount: number,
    loadedCount: number,
  ): boolean {
    if (!this.optionsPaginated()) return false;
    if (!rawList.length) return false;
    if (addedCount <= 0) return false;
    const pageSize = normalizePageSize(this.optionsPageSize());
    if (rawList.length < pageSize) return false;
    const hasMore = resolveHasMoreFlag(res);
    if (hasMore === false) return false;
    const total = resolveTotalCount(res);
    if (total !== null && loadedCount >= total) return false;
    const totalPages = resolveTotalPages(res);
    if (totalPages !== null) {
      const currentIndex = page - this.normalizedPageStart() + 1;
      if (currentIndex >= totalPages) return false;
    }
    return true;
  }

  private maybeAutoLoadMore(): void {
    if (!this.remoteHasMore || this.loading() || this.loadingMore()) return;
    setTimeout(() => {
      if (!this.open() || !this.remoteHasMore || this.loadingMore() || this.loading()) return;
      const panel = this.panelList()?.nativeElement;
      if (panel && panel.scrollHeight <= panel.clientHeight + 2) this.loadMoreRemote();
    }, 0);
  }

  private remoteKey(): string {
    return JSON.stringify({
      endpoint: this.endpointEffective() ?? '',
      params: this.paramsEffective(),
      path: this.optionsResponsePath() ?? '',
      paginated: this.optionsPaginated(),
      pageParam: this.optionsPageParam(),
      sizeParam: this.optionsSizeParam(),
      pageSize: normalizePageSize(this.optionsPageSize()),
      pageStart: this.normalizedPageStart(),
      searchParam: this.optionsSearchParam() ?? '',
      search: this.activeRemoteSearch(),
    });
  }

  private activeRemoteSearch(): string {
    if (!this.optionsSearchParam() || !this.userIsFiltering()) return '';
    return this.text().trim();
  }

  private normalizedPageStart(): number {
    const raw = Number(this.optionsPageStart());
    return Number.isFinite(raw) ? Math.trunc(raw) : 1;
  }

  private buildRemoteHttpParams(options: {
    page?: number;
    search?: string;
    values?: string[];
  }): HttpParams {
    const base = this.paramsEffective();
    const baseKeys = new Set(Object.keys(base));
    const sizeKey = this.optionsSizeParam();
    const sizeParamPresent =
      this.optionsPaginated() || (!!sizeKey && baseKeys.has(sizeKey));
    let params = new HttpParams();
    for (const [key, value] of Object.entries(base)) {
      params = appendHttpParam(params, key, value);
    }
    if (options.page !== undefined && this.optionsPaginated()) {
      if (this.optionsPageParam()) {
        params = params.set(this.optionsPageParam(), String(options.page));
      }
      if (sizeKey) {
        params = params.set(sizeKey, String(normalizePageSize(this.optionsPageSize())));
      }
    }
    const searchParamName = this.optionsSearchParam();
    if (options.search && searchParamName) {
      params = params.set(searchParamName, options.search);
    }
    if (options.values && options.values.length) {
      const valueParam = this.optionsValuesParam();
      if (valueParam) {
        for (const value of options.values) params = params.append(valueParam, value);
      }
      if (sizeKey && sizeParamPresent) {
        const requested = Number(params.get(sizeKey));
        const current =
          Number.isFinite(requested) && requested > 0
            ? requested
            : normalizePageSize(this.optionsPageSize());
        if (options.values.length > current) {
          params = params.set(sizeKey, String(options.values.length));
        }
      }
    }
    return params;
  }

  private scheduleRemoteSearch(): void {
    if (this.searchTimer) clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.searchTimer = null;
      if (!this.open()) return;
      this.loadRemote();
    }, 300);
  }

  private resetRemoteState(): void {
    this.remoteSeq++;
    this.remote.set([]);
    this.loadedKey = null;
    this.activeRemoteKey = null;
    this.remotePage = 0;
    this.remoteHasMore = false;
    this.loading.set(false);
    this.loadingMore.set(false);
    this.remoteError.set('');
  }

  /**
   * Consulta al endpoint (o `optionsValuesEndpoint`) los labels de los valores
   * seleccionados actualmente, tanto para un valor único como para múltiples.
   */
  private loadValueLabels(
    endpoint: string,
    param: string,
    missing: string[],
    path: string[],
    baseParams: Record<string, unknown>,
    pageOptions: {
      paginated: boolean;
      pageParam: string;
      sizeParam: string;
      pageSize: number;
      pageStart: number;
    },
  ): void {
    if (!this.http) return;
    const key = JSON.stringify({
      endpoint,
      param,
      path,
      baseParams,
      missing,
      pageOptions,
    });
    if (this.labelsRequestKey === key) return;
    this.labelsRequestKey = key;
    const params = this.buildRemoteHttpParams({
      page: pageOptions.paginated ? pageOptions.pageStart : undefined,
      values: missing,
    });
    this.http.get<unknown>(endpoint, { params }).subscribe({
      next: (res) => {
        const entries = resolveValueEntries(res, path);
        if (!Array.isArray(entries)) return;
        const mapped = mapOptions(entries, this.optionsMapper() ?? defaultMapper);
        if (!mapped.length) return;
        this.valueLabels.update((current) => mergeUniqueOptions(current, mapped));
      },
      error: () => {
        if (this.labelsRequestKey === key) this.labelsRequestKey = '';
      },
    });
  }
}

function parseDottedPath(path: string | null | undefined): string[] {
  return (path ?? '')
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
}

function normalizePageSize(value: number): number {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) && n > 0 ? n : 20;
}

function extractSelectedValues(value: unknown): string[] {
  const raw = Array.isArray(value)
    ? value
    : value === null || value === undefined || value === ''
      ? []
      : [value];
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (item === null || item === undefined) continue;
    const text = String(item);
    if (!text.trim() || seen.has(text)) continue;
    seen.add(text);
    result.push(text);
  }
  return result;
}

function appendHttpParam(params: HttpParams, key: string, value: unknown): HttpParams {
  if (value === null || value === undefined) return params;
  if (Array.isArray(value)) {
    let next = params;
    for (const item of value) {
      if (item === null || item === undefined) continue;
      next = next.append(key, String(item));
    }
    return next;
  }
  return params.set(key, String(value));
}

function mapOptions(
  list: unknown[],
  mapper: SiremOptionsMapper,
): SiremSelectOption[] {
  return list.map((item) => {
    try {
      return mapper(item);
    } catch {
      return { value: String(item), label: String(item) };
    }
  });
}

function mergeUniqueOptions(
  base: SiremSelectOption[],
  incoming: SiremSelectOption[],
): SiremSelectOption[] {
  const result = [...base];
  const indexByValue = new Map<string, number>();
  result.forEach((option, index) => indexByValue.set(String(option.value), index));
  for (const option of incoming) {
    const key = String(option.value);
    const existingIndex = indexByValue.get(key);
    if (existingIndex === undefined) {
      indexByValue.set(key, result.length);
      result.push(option);
    } else {
      const current = result[existingIndex];
      if (
        (!current.label || current.label === String(current.value)) &&
        option.label &&
        option.label !== String(option.value)
      ) {
        result[existingIndex] = option;
      }
    }
  }
  return result;
}

function readPathValue(res: unknown, path: string[]): unknown {
  let node: unknown = res;
  for (const key of path) {
    if (!node || typeof node !== 'object') return undefined;
    node = (node as Record<string, unknown>)[key];
  }
  return node;
}

function resolveTotalCount(res: unknown): number | null {
  const candidates: string[][] = [
    ['total'],
    ['totalCount'],
    ['totalItems'],
    ['pagination', 'total'],
    ['pagination', 'totalCount'],
    ['pagination', 'count'],
    ['meta', 'total'],
    ['meta', 'totalCount'],
  ];
  for (const path of candidates) {
    const raw = readPathValue(res, path);
    if (raw === undefined || raw === null || raw === '') continue;
    const value = Number(raw);
    if (Number.isFinite(value) && value >= 0) return value;
  }
  return null;
}

function resolveTotalPages(res: unknown): number | null {
  const candidates: string[][] = [
    ['totalPages'],
    ['pages'],
    ['pagination', 'totalPages'],
    ['pagination', 'pages'],
    ['meta', 'totalPages'],
  ];
  for (const path of candidates) {
    const raw = readPathValue(res, path);
    if (raw === undefined || raw === null || raw === '') continue;
    const value = Number(raw);
    if (Number.isFinite(value) && value > 0) return Math.trunc(value);
  }
  return null;
}

function resolveHasMoreFlag(res: unknown): boolean | null {
  const candidates: string[][] = [
    ['hasMore'],
    ['hasNext'],
    ['pagination', 'hasMore'],
    ['pagination', 'hasNext'],
    ['meta', 'hasMore'],
    ['meta', 'hasNext'],
  ];
  for (const path of candidates) {
    const value = readPathValue(res, path);
    if (typeof value === 'boolean') return value;
  }
  return null;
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

/**
 * Extrae los labels de valores actuales: acepta un array de opciones en la
 * ruta indicada o un mapa `{ valor: label }` (también anidado en `result.labels`).
 */
function resolveValueEntries(res: unknown, path: string[]): unknown[] | null {
  let node: unknown = res;
  if (path.length) {
    for (const key of path) {
      if (!node || typeof node !== 'object') return null;
      node = (node as Record<string, unknown>)[key];
    }
    if (Array.isArray(node)) return node;
  } else {
    if (Array.isArray(res)) return res;
    const obj = res && typeof res === 'object' ? (res as Record<string, unknown>) : null;
    if (obj && Array.isArray(obj['objects'])) return obj['objects'] as unknown[];
    if (obj && Array.isArray(obj['items'])) return obj['items'] as unknown[];
    if (obj && Array.isArray(obj['data'])) return obj['data'] as unknown[];
    if (obj) {
      const entries = Object.entries(obj);
      if (
        entries.length &&
        entries.every(
          ([, value]) => typeof value === 'string' || typeof value === 'number',
        )
      ) {
        return entries.map(([value, label]) => ({ value, label }));
      }
    }
    return null;
  }
  if (node && typeof node === 'object') {
    return Object.entries(node as Record<string, unknown>).map(([value, label]) => {
      if (label && typeof label === 'object' && !Array.isArray(label)) {
        return { value, ...(label as Record<string, unknown>) };
      }
      return { value, label };
    });
  }
  return null;
}
