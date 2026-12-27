import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  TemplateRef,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {
  SiremSortableActivation,
  SiremSortableContainer,
  SiremSortableContainerHeaderContext,
  SiremSortableContainerMoveEvent,
  SiremSortableItemClassFn,
  SiremSortableItemContext,
  SiremSortableItemStyleFn,
  SiremSortableLayout,
  SiremSortableMoveEvent,
  SiremSortableSize,
  SiremSortableStyle,
  SiremSortableTrackFn,
  SiremSortableVariant,
} from './sirem-sortable.types';
import {
  SiremSelectionEntry,
  attachOutsideDeselect,
  siremSortableSelection,
} from '../../shared/sirem-selection-registry';

interface DragSession<T> {
  pointerId: number;
  item: T;
  sourceIndex: number;
  sourceContainerId: string | null;
  sourceEl: HTMLElement;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  active: boolean;
}

interface DragView<T> {
  item: T;
  sourceIndex: number;
  sourceContainerId: string | null;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

interface DropView {
  containerId: string | null;
  index: number;
  width: number;
  height: number;
}

type CustomSlot<T> =
  | {
      kind: 'item';
      key: unknown;
      item: T;
      sourceIndex: number;
      displayIndex: number;
    }
  | {
      kind: 'placeholder';
      key: unknown;
      displayIndex: number;
    };

function defaultTrack<T>(item: T, index: number): unknown {
  if (item === null || item === undefined) return index;
  if (typeof item === 'object') {
    if ('id' in item) {
      const id = (item as { id?: unknown }).id;
      if (id !== undefined && id !== null) return id;
    }
    return item;
  }
  return item;
}

/**
 * Lista, cuadrícula o tablero de elementos ordenables por arrastre o teclado.
 *
 * Selector: `sirem-sortable`
 *
 * - Modos (`layout`): `list` (vertical), `grid` (cuadrícula configurable),
 *   `custom` (grid/CSS y estilos por elemento totalmente libres) y
 *   `containers` (varios contenedores con arrastre entre ellos).
 * - Datos: `[(items)]` en lista/cuadrícula/custom o `[(containers)]` en modo tablero.
 * - Personalización: `variant`, `size`, `columns`, `gridTemplateColumns`,
 *   `gridTemplateRows`, `gridTemplateAreas`, `gridAutoFlow`, `gap`,
 *   `listClass`/`listStyle`, `itemClass`/`itemStyle`, `itemTemplate` y
 *   `containerHeaderTemplate`.
 * - Arrastre con puntero (ratón/táctil, desde el asa o desde toda la tarjeta)
 *   y con teclado (flechas cuando el elemento tiene el foco).
 * - Sin dependencias externas: usa punteros nativos y plantillas de Angular.
 *
 * Uso:
 * ```html
 * <sirem-sortable
 *   layout="grid"
 *   variant="card"
 *   [columns]="3"
 *   [(items)]="tareas"
 *   (reordered)="guardarOrden($event)"
 * />
 *
 * <sirem-sortable
 *   layout="containers"
 *   containerVariant="soft"
 *   [(containers)]="columnas"
 * >
 *   <ng-template #item let-tarea>
 *     <strong>{{ tarea.titulo }}</strong>
 *   </ng-template>
 * </sirem-sortable>
 * ```
 */
@Component({
  selector: 'sirem-sortable',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './sirem-sortable.scss',
  template: `
    <div
      class="sirem-sortable"
      [class.sirem-sortable--containers]="layout() === 'containers'"
      [class.sirem-sortable--dragging]="dragging()"
      [class.sirem-sortable--disabled]="disabled()"
      [class.sirem-sortable--handle-only]="handleOnly()"
      [class.sirem-sortable--activation-hover]="activationMode() === 'hover'"
      [class.sirem-sortable--activation-selected]="activationMode() === 'selected'"
      [class.sirem-sortable--activation-never]="activationMode() === 'never'"
      [style.--sirem-sortable-gap]="gap()"
      [style.--sirem-sortable-min]="minItemWidth()"
      [style.--sirem-sortable-board-min]="containerMinWidth()"
    >
      @if (layout() === 'containers') {
        <div
          class="sirem-sortable__board"
          role="group"
          [attr.aria-label]="ariaLabel()"
          [style.grid-template-columns]="boardGridColumns()"
        >
          @for (c of containers(); track c.id; let ci = $index) {
            <section [class]="containerClass(c.id)" role="group" [attr.aria-label]="c.title ?? c.id">
              <header class="sirem-sortable__container-head">
                @if (containerHeaderTemplate(); as headTpl) {
                  <ng-container
                    *ngTemplateOutlet="
                      headTpl;
                      context: { $implicit: c, container: c, index: ci, count: c.items.length }
                    "
                  />
                } @else {
                  <div class="sirem-sortable__container-titles">
                    <h3 class="sirem-sortable__container-title">{{ c.title ?? c.id }}</h3>
                    @if (c.description) {
                      <p class="sirem-sortable__container-desc">{{ c.description }}</p>
                    }
                  </div>
                  <span class="sirem-sortable__count">{{ c.items.length }}</span>
                }
              </header>

              <div
                class="sirem-sortable__list"
                [class.sirem-sortable__list--grid]="containerItemLayout() === 'grid'"
                [style.grid-template-columns]="itemGridColumns()"
                role="list"
                [attr.aria-label]="c.title ?? c.id"
                [attr.data-sirem-sortable-container]="''"
                [attr.data-container-id]="c.id"
                [attr.data-sortable-layout]="containerItemLayout()"
              >
                @for (item of c.items; track trackItem(item, $index); let i = $index) {
                  @if (placeholderSlot(c.id) === i) {
                    <div
                      class="sirem-sortable__placeholder"
                      [style]="placeholderStyles()"
                      aria-hidden="true"
                    ></div>
                  }
                  <div
                    [class]="
                      itemClassFor(
                        item,
                        i,
                        drag()?.sourceContainerId === c.id && drag()?.sourceIndex === i
                      )
                    "
                    [style]="itemStyleFor(item, i)"
                    role="listitem"
                    tabindex="0"
                    [attr.aria-disabled]="disabled() ? 'true' : null"
                    [attr.aria-keyshortcuts]="keyboard() ? 'ArrowUp ArrowDown ArrowLeft ArrowRight' : null"
                    [attr.data-sirem-sortable-item]="''"
                    [attr.data-container-id]="c.id"
                    [attr.data-item-index]="i"
                    (pointerdown)="onPointerDown($event, item, i, c.id)"
                    (keydown)="onItemKeydown($event, item, i, c.id)"
                    (click)="onItemClick($event, item, i)"
                  >
                    @if (showHandle()) {
                      <span
                        class="sirem-sortable__handle"
                        data-sirem-sortable-handle
                        aria-hidden="true"
                      >
                        <i class="fi fi-rr-grip-dots-vertical"></i>
                      </span>
                    }
                    <div class="sirem-sortable__content">
                      @if (itemTemplate(); as tpl) {
                        <ng-container
                          *ngTemplateOutlet="
                            tpl;
                            context: { $implicit: item, item: item, index: i, containerId: c.id }
                          "
                        />
                      } @else {
                        <span class="sirem-sortable__label">{{ defaultLabel(item) }}</span>
                      }
                    </div>
                  </div>
                }
                @if (placeholderSlot(c.id) === c.items.length) {
                  <div
                    class="sirem-sortable__placeholder"
                    [style]="placeholderStyles()"
                    aria-hidden="true"
                  ></div>
                }
                @if (!c.items.length && placeholderSlot(c.id) === null) {
                  <p class="sirem-sortable__empty">{{ containerEmptyText() }}</p>
                }
              </div>
            </section>
          }
        </div>
      } @else if (layout() === 'custom') {
        <div
          [class]="listClasses()"
          [style]="listStyles()"
          role="list"
          [attr.aria-label]="ariaLabel()"
          [attr.data-sirem-sortable-container]="''"
          [attr.data-container-id]="''"
          [attr.data-sortable-layout]="'custom'"
        >
          @for (slot of customSlots(); track slot.key) {
            @if (slot.kind === 'placeholder') {
              <div
                class="sirem-sortable__placeholder"
                [style]="placeholderStyles()"
                aria-hidden="true"
              ></div>
            } @else {
              <div
                [class]="itemClassFor(slot.item, slot.displayIndex, false)"
                [style]="itemStyleFor(slot.item, slot.displayIndex)"
                role="listitem"
                tabindex="0"
                [attr.aria-disabled]="disabled() ? 'true' : null"
                [attr.aria-keyshortcuts]="keyboard() ? 'ArrowUp ArrowDown ArrowLeft ArrowRight' : null"
                [attr.data-sirem-sortable-item]="''"
                [attr.data-container-id]="''"
                [attr.data-item-index]="slot.sourceIndex"
                (pointerdown)="onPointerDown($event, slot.item, slot.sourceIndex, null)"
                (keydown)="onItemKeydown($event, slot.item, slot.sourceIndex, null)"
                (click)="onItemClick($event, slot.item, slot.sourceIndex)"
              >
                @if (showHandle()) {
                  <span
                    class="sirem-sortable__handle"
                    data-sirem-sortable-handle
                    aria-hidden="true"
                  >
                    <i class="fi fi-rr-grip-dots-vertical"></i>
                  </span>
                }
                <div class="sirem-sortable__content">
                  @if (itemTemplate(); as tpl) {
                    <ng-container
                      *ngTemplateOutlet="
                        tpl;
                        context: {
                          $implicit: slot.item,
                          item: slot.item,
                          index: slot.displayIndex,
                          containerId: null,
                        }
                      "
                    />
                  } @else {
                    <span class="sirem-sortable__label">{{ defaultLabel(slot.item) }}</span>
                  }
                </div>
              </div>
            }
          }
          @if (!items().length) {
            <p class="sirem-sortable__empty">{{ emptyText() }}</p>
          }
        </div>
      } @else {
        <div
          [class]="listClasses()"
          [style]="listStyles()"
          role="list"
          [attr.aria-label]="ariaLabel()"
          [attr.data-sirem-sortable-container]="''"
          [attr.data-container-id]="''"
          [attr.data-sortable-layout]="layout()"
        >
          @for (item of items(); track trackItem(item, $index); let i = $index) {
            @if (placeholderSlot(null) === i) {
              <div
                class="sirem-sortable__placeholder"
                [style]="placeholderStyles()"
                aria-hidden="true"
              ></div>
            }
            <div
              [class]="
                itemClassFor(item, i, drag()?.sourceContainerId === null && drag()?.sourceIndex === i)
              "
              [style]="itemStyleFor(item, i)"
              role="listitem"
              tabindex="0"
              [attr.aria-disabled]="disabled() ? 'true' : null"
              [attr.aria-keyshortcuts]="keyboard() ? 'ArrowUp ArrowDown ArrowLeft ArrowRight' : null"
              [attr.data-sirem-sortable-item]="''"
              [attr.data-container-id]="''"
              [attr.data-item-index]="i"
              (pointerdown)="onPointerDown($event, item, i, null)"
              (keydown)="onItemKeydown($event, item, i, null)"
              (click)="onItemClick($event, item, i)"
            >
              @if (showHandle()) {
                <span class="sirem-sortable__handle" data-sirem-sortable-handle aria-hidden="true">
                  <i class="fi fi-rr-grip-dots-vertical"></i>
                </span>
              }
              <div class="sirem-sortable__content">
                @if (itemTemplate(); as tpl) {
                  <ng-container
                    *ngTemplateOutlet="
                      tpl;
                      context: { $implicit: item, item: item, index: i, containerId: null }
                    "
                  />
                } @else {
                  <span class="sirem-sortable__label">{{ defaultLabel(item) }}</span>
                }
              </div>
            </div>
          }
          @if (placeholderSlot(null) === items().length) {
            <div
              class="sirem-sortable__placeholder"
              [style]="placeholderStyles()"
              aria-hidden="true"
            ></div>
          }
          @if (!items().length && placeholderSlot(null) === null) {
            <p class="sirem-sortable__empty">{{ emptyText() }}</p>
          }
        </div>
      }

      @if (drag(); as d) {
        <div
          [class]="ghostClass()"
          [style]="ghostStyles()"
          aria-hidden="true"
        >
          @if (showHandle()) {
            <span class="sirem-sortable__handle">
              <i class="fi fi-rr-grip-dots-vertical"></i>
            </span>
          }
          <div class="sirem-sortable__content">
            @if (itemTemplate(); as tpl) {
              <ng-container
                *ngTemplateOutlet="
                  tpl;
                  context: {
                    $implicit: d.item,
                    item: d.item,
                    index: d.sourceIndex,
                    containerId: d.sourceContainerId,
                  }
                "
              />
            } @else {
              <span class="sirem-sortable__label">{{ defaultLabel(d.item) }}</span>
            }
          </div>
        </div>
      }

      <div class="sirem-sortable__sr" aria-live="polite">{{ announcement() }}</div>
    </div>
  `,
})
export class SiremSortable<T = unknown> {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  /** Disposición: `list` (lista vertical), `grid` (cuadrícula), `custom` (grid libre + estilos por elemento) o `containers` (tablero con contenedores). */
  readonly layout = input<SiremSortableLayout>('list');
  /** Elementos de la lista o cuadrícula; admite doble vía `[(items)]`. */
  readonly items = model<T[]>([]);
  /** Contenedores del modo tablero (`layout="containers"`); admite doble vía `[(containers)]`. */
  readonly containers = model<SiremSortableContainer<T>[]>([]);
  /** Estilo visual de cada elemento. */
  readonly variant = input<SiremSortableVariant>('card');
  /** Tamaño de cada elemento: `sm`, `md` o `lg`. */
  readonly size = input<SiremSortableSize>('md');
  /** Estilo visual de cada contenedor en modo `containers`. */
  readonly containerVariant = input<SiremSortableVariant>('soft');
  /** Disposición interna de los elementos de cada contenedor: `list` o `grid`. */
  readonly containerItemLayout = input<'list' | 'grid'>('list');
  /** Número fijo de columnas para la cuadrícula (lista/cuadrícula y contenedores). */
  readonly columns = input<number | null>(null);
  /** `grid-template-columns` CSS propio para la cuadrícula de elementos (tiene prioridad sobre `columns`). */
  readonly gridTemplateColumns = input<string | null>(null);
  /** `grid-template-rows` CSS propio (aplica en `layout="grid"` y `layout="custom"`). */
  readonly gridTemplateRows = input<string | null>(null);
  /** `grid-template-areas` CSS propio: define zonas con nombre para organizar el grid a medida. */
  readonly gridTemplateAreas = input<string | null>(null);
  /** `grid-auto-flow` CSS (`row`, `column`, `dense`, `row dense`, `column dense`…). */
  readonly gridAutoFlow = input<string | null>(null);
  /** `grid-auto-rows` CSS para las filas generadas automáticamente. */
  readonly gridAutoRows = input<string | null>(null);
  /** Ancho mínimo de cada elemento cuando se usa la cuadrícula automática. */
  readonly minItemWidth = input('12rem');
  /** Clases CSS extra para el contenedor de la lista/cuadrícula (`layout` distinto de `containers`). */
  readonly listClass = input<string>('');
  /** Estilos CSS extra para el contenedor de la lista/cuadrícula; permite cualquier layout (grid, flex, columnas…). */
  readonly listStyle = input<SiremSortableStyle | null>(null);
  /** Función que devuelve clases CSS extra por elemento: `(item, index) => 'mi-clase'`. */
  readonly itemClass = input<SiremSortableItemClassFn<T>>(() => '');
  /** Función que devuelve estilos CSS extra por elemento: `(item, index) => ({ 'grid-area': 'hero' })`. */
  readonly itemStyle = input<SiremSortableItemStyleFn<T>>(() => null);
  /** Columnas del tablero en modo `containers`. */
  readonly containerColumns = input<number | null>(null);
  /** `grid-template-columns` CSS propio para el tablero de contenedores. */
  readonly containerGridTemplateColumns = input<string | null>(null);
  /** Ancho mínimo de cada contenedor en modo `containers`. */
  readonly containerMinWidth = input('17rem');
  /** Separación entre elementos y contenedores (cualquier longitud CSS). */
  readonly gap = input('0.75rem');
  /** Muestra el asa de arrastre integrada; si se oculta, usa toda la tarjeta o una asa propia con `siremSortableHandle`. */
  readonly showHandle = input(true);
  /** Permite iniciar el arrastre solo desde un asa (`siremSortableHandle`/`data-sirem-sortable-handle`). */
  readonly handleOnly = input(false);
  /** Cuándo mostrar los controles: `always`, `hover`, `selected` (seleccionado), `click` (alias de `selected`) o `never` (nunca). */
  readonly activation = input<SiremSortableActivation>('selected');
  /** Elemento seleccionado (clave de `trackBy` o índice); `null` = ninguno. */
  readonly activeKey = model<unknown | null>(null);
  /** Grupo de selección única: al activar otro elemento o componente del mismo grupo se desactiva el anterior. */
  readonly selectionGroup = input('default');
  /** Habilita mover elementos con las flechas del teclado cuando tienen el foco. */
  readonly keyboard = input(true);
  /** Desactiva la reordenación (visual y por teclado). */
  readonly disabled = input(false);
  /** Clave del objeto que se usa como etiqueta por defecto cuando no se da `itemTemplate`. */
  readonly labelKey = input<string | null>(null);
  /** Función de seguimiento para `@for`; por defecto usa `item.id` o el índice. */
  readonly trackBy = input<SiremSortableTrackFn<T>>(defaultTrack);
  /** Plantilla personalizada para cada elemento; recibe `let-item`, `let-index` y `let-containerId`. */
  readonly itemTemplate = input<TemplateRef<SiremSortableItemContext<T>> | null>(null);
  /** Plantilla personalizada para la cabecera de cada contenedor; recibe `let-container`, `let-index` y `let-count`. */
  readonly containerHeaderTemplate = input<TemplateRef<SiremSortableContainerHeaderContext<T>> | null>(null);
  /** Texto accesible del grupo o lista. */
  readonly ariaLabel = input('Elementos ordenables');
  /** Texto cuando la lista está vacía. */
  readonly emptyText = input('Sin elementos.');
  /** Texto cuando un contenedor está vacío. */
  readonly containerEmptyText = input('Arrastra elementos aquí.');

  /** Se emite después de reordenar en modo `list`, `grid` o `custom`. */
  readonly reordered = output<SiremSortableMoveEvent<T>>();
  /** Se emite después de mover un elemento dentro o entre contenedores. */
  readonly containerMoved = output<SiremSortableContainerMoveEvent<T>>();

  protected readonly drag = signal<DragView<T> | null>(null);
  protected readonly drop = signal<DropView | null>(null);
  protected readonly announcement = signal('');
  protected readonly dragging = computed(() => this.drag() !== null);
  protected readonly activationMode = computed<'always' | 'hover' | 'selected' | 'never'>(() => {
    const mode = this.activation();
    return mode === 'click' ? 'selected' : mode;
  });

  protected readonly itemGridColumns = computed(() => {
    const custom = this.gridTemplateColumns();
    if (custom) return custom;
    const n = this.columns();
    return n && n > 0 ? `repeat(${n}, minmax(0, 1fr))` : null;
  });

  protected readonly boardGridColumns = computed(() => {
    const custom = this.containerGridTemplateColumns();
    if (custom) return custom;
    const n = this.containerColumns();
    return n && n > 0 ? `repeat(${n}, minmax(0, 1fr))` : null;
  });

  protected readonly listClasses = computed(() => {
    const base = 'sirem-sortable__list';
    const layoutClass =
      this.layout() === 'grid'
        ? ' sirem-sortable__list--grid'
        : this.layout() === 'custom'
          ? ' sirem-sortable__list--custom'
          : '';
    const custom = this.listClass().trim();
    return base + layoutClass + (custom ? ` ${custom}` : '');
  });

  protected readonly listStyles = computed<SiremSortableStyle | null>(() => {
    const style: SiremSortableStyle = {};
    const columns = this.itemGridColumns();
    if (columns) style['grid-template-columns'] = columns;
    if (this.layout() === 'grid' || this.layout() === 'custom') {
      if (this.gridTemplateRows()) style['grid-template-rows'] = this.gridTemplateRows();
      if (this.gridTemplateAreas()) style['grid-template-areas'] = this.gridTemplateAreas();
      if (this.gridAutoFlow()) style['grid-auto-flow'] = this.gridAutoFlow();
      if (this.gridAutoRows()) style['grid-auto-rows'] = this.gridAutoRows();
    }
    const extra = this.listStyle();
    if (extra) Object.assign(style, extra);
    return Object.keys(style).length ? style : null;
  });

  protected readonly customSlots = computed<CustomSlot<T>[]>(() => {
    const items = this.items();
    const drag = this.drag();
    const drop = this.drop();
    if (
      this.layout() !== 'custom' ||
      !drag ||
      !drop ||
      drag.sourceContainerId !== null ||
      drop.containerId !== null
    ) {
      return items.map((item, index) => ({
        kind: 'item' as const,
        key: this.slotKey(item, index),
        item,
        sourceIndex: index,
        displayIndex: index,
      }));
    }

    const remaining: Array<{ item: T; sourceIndex: number }> = [];
    items.forEach((item, sourceIndex) => {
      if (sourceIndex !== drag.sourceIndex) remaining.push({ item, sourceIndex });
    });
    const to = Math.max(0, Math.min(drop.index, remaining.length));
    const sequence: Array<{ item: T; sourceIndex: number } | 'placeholder'> = [...remaining];
    sequence.splice(to, 0, 'placeholder');
    return sequence.map((entry, displayIndex) =>
      entry === 'placeholder'
        ? { kind: 'placeholder' as const, key: this.placeholderKey, displayIndex }
        : {
            kind: 'item' as const,
            key: this.slotKey(entry.item, entry.sourceIndex),
            item: entry.item,
            sourceIndex: entry.sourceIndex,
            displayIndex,
          },
    );
  });

  protected readonly placeholderStyles = computed<SiremSortableStyle | null>(() => {
    const drag = this.drag();
    const drop = this.drop();
    if (!drag || !drop) return null;
    const style: SiremSortableStyle = {};
    const itemStyles = this.itemStyleFor(drag.item, drop.index);
    if (itemStyles) {
      for (const key of Object.keys(itemStyles)) {
        const normalized = key.toLowerCase();
        if (
          normalized.startsWith('grid') ||
          normalized === 'order' ||
          normalized === 'align-self' ||
          normalized === 'alignself' ||
          normalized === 'justify-self' ||
          normalized === 'justifyself'
        ) {
          style[key] = itemStyles[key];
        }
      }
    }
    if (drop.height > 0) style['height'] = `${drop.height}px`;
    if (this.layout() === 'custom' && !this.gridTemplateAreas() && drop.width > 0) {
      style['width'] = `${drop.width}px`;
    }
    return Object.keys(style).length ? style : null;
  });

  protected readonly ghostClass = computed(() => {
    const drag = this.drag();
    const extra = drag ? this.itemClass().call(this, drag.item, drag.sourceIndex).trim() : '';
    return (
      `sirem-sortable__ghost sirem-sortable__item sirem-sortable__item--${this.variant()} sirem-sortable__item--${this.size()}` +
      (extra ? ` ${extra}` : '')
    );
  });

  protected readonly ghostStyles = computed<SiremSortableStyle | null>(() => {
    const drag = this.drag();
    if (!drag) return null;
    return {
      ...(this.itemStyleFor(drag.item, drag.sourceIndex) ?? {}),
      left: `${drag.x - drag.offsetX}px`,
      top: `${drag.y - drag.offsetY}px`,
      width: `${drag.width}px`,
      height: `${drag.height}px`,
    };
  });

  private readonly placeholderKey = Symbol('sirem-sortable-placeholder');
  private session: DragSession<T> | null = null;
  private listenersAttached = false;
  private focusTimer: ReturnType<typeof setTimeout> | null = null;
  private suppressClick = false;

  private readonly selectionEntry: SiremSelectionEntry = {
    group: () => this.selectionGroup(),
    deactivate: () => {
      if (this.activeKey() !== null) this.activeKey.set(null);
    },
  };

  constructor() {
    const unregister = siremSortableSelection.register(this.selectionEntry);
    this.destroyRef.onDestroy(() => {
      unregister();
      this.removeDragListeners();
      if (this.focusTimer !== null) clearTimeout(this.focusTimer);
    });
    effect((onCleanup) => {
      const key = this.activeKey();
      if (key === null || key === undefined) return;
      if (!this.activeKeyExists(key)) {
        this.activeKey.set(null);
        return;
      }
      onCleanup(
        attachOutsideDeselect(this.host.nativeElement, () => {
          if (this.activeKey() !== null) this.activeKey.set(null);
        }),
      );
    });
  }

  private activeKeyExists(key: unknown): boolean {
    if (this.layout() === 'containers') {
      return this.containers().some((container) =>
        container.items.some((item, index) => this.trackItem(item, index) === key),
      );
    }
    return this.items().some((item, index) => this.trackItem(item, index) === key);
  }

  protected trackItem(item: T, index: number): unknown {
    return this.trackBy()(item, index);
  }

  protected slotKey(item: T, index: number): unknown {
    return this.trackBy()(item, index);
  }

  protected itemClassFor(item: T, index: number, isDragging: boolean): string {
    const base = `sirem-sortable__item sirem-sortable__item--${this.variant()} sirem-sortable__item--${this.size()}`;
    const extra = this.itemClass().call(this, item, index).trim();
    const active = this.isItemActive(item, index)
      ? ' sirem-sortable__item--active'
      : '';
    const classes = `${base}${extra ? ` ${extra}` : ''}${active}`;
    return isDragging ? `${classes} sirem-sortable__item--dragging` : classes;
  }

  protected isItemActive(item: T, index: number): boolean {
    const key = this.activeKey();
    return key !== null && key !== undefined && key === this.trackItem(item, index);
  }

  protected onItemClick(event: MouseEvent, item: T, index: number): void {
    if (
      this.activationMode() === 'hover' ||
      this.activationMode() === 'never' ||
      this.disabled() ||
      this.suppressClick
    ) {
      return;
    }
    const target = event.target as Element | null;
    if (
      target &&
      target.closest(
        'button, a, input, textarea, select, label, [contenteditable="true"], [data-sirem-sortable-handle], [data-sirem-resize-ignore]',
      )
    ) {
      return;
    }
    const key = this.trackItem(item, index);
    if (this.activeKey() === key) {
      this.activeKey.set(null);
    } else {
      this.activeKey.set(key);
      siremSortableSelection.activate(this.selectionEntry);
    }
  }

  protected itemStyleFor(item: T, index: number): SiremSortableStyle | null {
    return this.itemStyle()(item, index);
  }

  protected containerClass(id: string): string {
    const base = `sirem-sortable__container sirem-sortable__container--${this.containerVariant()}`;
    return this.isDropContainer(id) ? `${base} sirem-sortable__container--over` : base;
  }

  protected isDropContainer(id: string): boolean {
    return this.drag() !== null && this.drop()?.containerId === id;
  }

  protected placeholderHeight(): number | null {
    return this.drop()?.height ?? null;
  }

  protected placeholderSlot(containerId: string | null): number | null {
    const drop = this.drop();
    const drag = this.drag();
    if (!drop || !drag || drop.containerId !== containerId) return null;
    if (drag.sourceContainerId === containerId) {
      return drop.index <= drag.sourceIndex ? drop.index : drop.index + 1;
    }
    return drop.index;
  }

  protected defaultLabel(item: T): string {
    if (item === null || item === undefined) return '';
    if (typeof item === 'string' || typeof item === 'number') return String(item);
    if (typeof item === 'object') {
      const record = item as Record<string, unknown>;
      const key = this.labelKey();
      if (key) {
        const value = record[key];
        return value === null || value === undefined ? '' : String(value);
      }
      for (const candidate of ['label', 'title', 'name', 'nombre', 'titulo']) {
        const value = record[candidate];
        if (typeof value === 'string' || typeof value === 'number') return String(value);
      }
    }
    return '';
  }

  protected onPointerDown(
    event: PointerEvent,
    item: T,
    index: number,
    containerId: string | null,
  ): void {
    if (this.disabled() || this.dragging() || this.session) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const target = event.target as Element | null;
    if (!target) return;
    const handle = target.closest('[data-sirem-sortable-handle]');
    if (this.handleOnly() && !handle) return;
    if (
      !handle &&
      target.closest(
        'button, a, input, textarea, select, label, [contenteditable="true"], [data-sirem-sortable-ignore]',
      )
    ) {
      return;
    }

    const sourceEl = event.currentTarget as HTMLElement | null;
    if (!sourceEl) return;
    const rect = sourceEl.getBoundingClientRect();
    this.session = {
      pointerId: event.pointerId,
      item,
      sourceIndex: index,
      sourceContainerId: containerId,
      sourceEl,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      active: false,
    };
    this.attachDragListeners();
  }

  protected onItemKeydown(
    event: KeyboardEvent,
    item: T,
    index: number,
    containerId: string | null,
  ): void {
    if (!this.keyboard() || this.disabled() || this.dragging()) return;
    const target = event.target as HTMLElement | null;
    if (
      target &&
      target !== event.currentTarget &&
      target.closest('button, a, input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }
    const previous = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    const next = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    if (!previous && !next) return;
    const delta = previous ? -1 : 1;

    if (this.layout() === 'containers') {
      if (containerId === null) return;
      const containers = this.containers().map((c) => ({ ...c, items: [...c.items] }));
      const container = containers.find((c) => c.id === containerId);
      if (!container) return;
      const to = index + delta;
      if (to < 0 || to >= container.items.length) return;
      event.preventDefault();
      const [moved] = container.items.splice(index, 1);
      container.items.splice(to, 0, moved);
      this.containers.set(containers);
      this.containerMoved.emit({
        item: moved,
        fromContainerId: containerId,
        fromIndex: index,
        toContainerId: containerId,
        toIndex: to,
        containers,
      });
      this.announceMove(moved, to, container.items.length, container.title ?? container.id);
      this.focusItem(containerId, to);
      return;
    }

    const items = [...this.items()];
    const to = index + delta;
    if (to < 0 || to >= items.length) return;
    event.preventDefault();
    const [moved] = items.splice(index, 1);
    items.splice(to, 0, moved);
    this.items.set(items);
    this.reordered.emit({ item: moved, fromIndex: index, toIndex: to, items });
    this.announceMove(moved, to, items.length);
    this.focusItem(null, to);
  }

  private attachDragListeners(): void {
    if (this.listenersAttached) return;
    window.addEventListener('pointermove', this.onWindowPointerMove, { passive: false });
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerCancel);
    this.listenersAttached = true;
  }

  private removeDragListeners(): void {
    if (!this.listenersAttached) return;
    window.removeEventListener('pointermove', this.onWindowPointerMove);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerCancel);
    this.listenersAttached = false;
  }

  private readonly onWindowPointerMove = (event: PointerEvent): void => {
    const session = this.session;
    if (!session || event.pointerId !== session.pointerId) return;
    if (!session.active) {
      const distance = Math.hypot(
        event.clientX - session.startX,
        event.clientY - session.startY,
      );
      if (distance < 4) return;
      session.active = true;
      this.drag.set({
        item: session.item,
        sourceIndex: session.sourceIndex,
        sourceContainerId: session.sourceContainerId,
        x: event.clientX,
        y: event.clientY,
        offsetX: session.offsetX,
        offsetY: session.offsetY,
        width: session.width,
        height: session.height,
      });
    } else {
      this.drag.update((current) =>
        current ? { ...current, x: event.clientX, y: event.clientY } : current,
      );
    }
    event.preventDefault();
    this.updateDropTarget(session, event.clientX, event.clientY);
  };

  private readonly onWindowPointerUp = (event: PointerEvent): void => {
    this.finishDrag(event, true);
  };

  private readonly onWindowPointerCancel = (event: PointerEvent): void => {
    this.finishDrag(event, false);
  };

  private finishDrag(event: PointerEvent, commit: boolean): void {
    const session = this.session;
    if (!session || event.pointerId !== session.pointerId) return;
    const drop = this.drop();
    const wasActive = session.active;
    this.removeDragListeners();
    this.session = null;
    if (!wasActive) return;
    this.suppressClick = true;
    setTimeout(() => (this.suppressClick = false), 0);
    this.drag.set(null);
    this.drop.set(null);
    if (commit && drop) this.commitDrop(session, drop);
  }

  private updateDropTarget(session: DragSession<T>, x: number, y: number): void {
    const host = this.host.nativeElement;
    const containers = Array.from(
      host.querySelectorAll<HTMLElement>('[data-sirem-sortable-container]'),
    );
    if (!containers.length) return;

    let chosen: HTMLElement | null = null;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const container of containers) {
      const rect = container.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        chosen = container;
        break;
      }
      const dx = x < rect.left ? rect.left - x : x > rect.right ? x - rect.right : 0;
      const dy = y < rect.top ? rect.top - y : y > rect.bottom ? y - rect.bottom : 0;
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        bestDistance = distance;
        chosen = container;
      }
    }
    if (!chosen) return;

    const containerId = chosen.dataset['containerId'] || null;
    const layout = chosen.dataset['sortableLayout'] ?? 'list';
    const items = Array.from(
      chosen.querySelectorAll<HTMLElement>('[data-sirem-sortable-item]'),
    ).filter((el) => el !== session.sourceEl);

    let index = items.length;
    if (layout === 'custom' && items.length) {
      let nearestIndex = -1;
      let nearestRect: DOMRect | null = null;
      let nearestDistance = Number.POSITIVE_INFINITY;
      for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect();
        const dx = x - (rect.left + rect.width / 2);
        const dy = y - (rect.top + rect.height / 2);
        const distance = dx * dx + dy * dy;
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = i;
          nearestRect = rect;
        }
      }
      if (nearestRect && nearestIndex >= 0) {
        const cx = nearestRect.left + nearestRect.width / 2;
        const cy = nearestRect.top + nearestRect.height / 2;
        const dx = x - cx;
        const dy = y - cy;
        let before: boolean;
        if (nearestRect.width > nearestRect.height * 1.4) {
          before = dx < 0;
        } else if (nearestRect.height > nearestRect.width * 1.4) {
          before = dy < 0;
        } else {
          before = Math.abs(dx) > Math.abs(dy) ? dx < 0 : dy < 0;
        }
        index = before ? nearestIndex : nearestIndex + 1;
      }
    } else {
      for (let i = 0; i < items.length; i++) {
        const rect = items[i].getBoundingClientRect();
        if (layout === 'grid') {
          if (y < rect.top + rect.height / 2) {
            index = i;
            break;
          }
          if (y <= rect.bottom && x < rect.left + rect.width / 2) {
            index = i;
            break;
          }
        } else if (y < rect.top + rect.height / 2) {
          index = i;
          break;
        }
      }
    }

    const current = this.drop();
    if (
      !current ||
      current.containerId !== containerId ||
      current.index !== index ||
      current.height !== session.height ||
      current.width !== session.width
    ) {
      this.drop.set({
        containerId,
        index,
        width: session.width,
        height: session.height,
      });
    }
  }

  private commitDrop(session: DragSession<T>, drop: DropView): void {
    if (this.layout() === 'containers') {
      this.commitContainerDrop(session, drop);
      return;
    }
    const next = [...this.items()];
    if (session.sourceIndex < 0 || session.sourceIndex >= next.length) return;
    const to = Math.max(0, Math.min(drop.index, next.length - 1));
    if (to === session.sourceIndex) return;
    const [moved] = next.splice(session.sourceIndex, 1);
    next.splice(to, 0, moved);
    this.items.set(next);
    this.reordered.emit({ item: moved, fromIndex: session.sourceIndex, toIndex: to, items: next });
    this.announceMove(moved, to, next.length);
  }

  private commitContainerDrop(session: DragSession<T>, drop: DropView): void {
    if (session.sourceContainerId === null || drop.containerId === null) return;
    const containers = this.containers().map((c) => ({ ...c, items: [...c.items] }));
    const source = containers.find((c) => c.id === session.sourceContainerId);
    const target = containers.find((c) => c.id === drop.containerId);
    if (!source || !target) return;
    if (session.sourceIndex < 0 || session.sourceIndex >= source.items.length) return;

    const [moved] = source.items.splice(session.sourceIndex, 1);
    const to = Math.max(0, Math.min(drop.index, target.items.length));
    target.items.splice(to, 0, moved);

    if (source === target && to === session.sourceIndex) return;
    this.containers.set(containers);
    this.containerMoved.emit({
      item: moved,
      fromContainerId: session.sourceContainerId,
      fromIndex: session.sourceIndex,
      toContainerId: drop.containerId,
      toIndex: to,
      containers,
    });
    this.announceMove(moved, to, target.items.length, target.title ?? target.id);
  }

  private announceMove(
    item: T,
    index: number,
    total: number,
    containerLabel?: string,
  ): void {
    const label = this.defaultLabel(item) || 'Elemento';
    const place = containerLabel ? ` en ${containerLabel}` : '';
    this.announcement.set(`${label}: posición ${index + 1} de ${total}${place}.`);
  }

  private focusItem(containerId: string | null, index: number): void {
    if (typeof window === 'undefined') return;
    if (this.focusTimer !== null) clearTimeout(this.focusTimer);
    this.focusTimer = setTimeout(() => {
      const host = this.host.nativeElement;
      const items = Array.from(
        host.querySelectorAll<HTMLElement>('[data-sirem-sortable-item]'),
      );
      const target = items.find(
        (el) =>
          (el.dataset['containerId'] ?? '') === (containerId ?? '') &&
          el.dataset['itemIndex'] === String(index),
      );
      target?.focus({ preventScroll: true });
    }, 0);
  }
}
