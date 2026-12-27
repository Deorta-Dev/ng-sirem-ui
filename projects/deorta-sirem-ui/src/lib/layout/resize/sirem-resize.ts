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
  SiremResizeActivation,
  SiremResizeAxis,
  SiremResizeEdge,
  SiremResizeHandleContext,
  SiremResizeHandleVariant,
  SiremResizeInfo,
  SiremResizeSizeMode,
  SiremResizeStyle,
  SiremResizeVariant,
} from './sirem-resize.types';
import {
  SiremSelectionEntry,
  attachOutsideDeselect,
  siremResizeSelection,
} from '../../shared/sirem-selection-registry';

interface ResizeSession {
  pointerId: number;
  edge: SiremResizeEdge;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  startColumnSpan: number;
  startRowSpan: number;
}

const EDGE_LABELS: Record<SiremResizeEdge, string> = {
  n: 'Redimensionar desde el borde superior',
  s: 'Redimensionar desde el borde inferior',
  e: 'Redimensionar desde el borde derecho',
  w: 'Redimensionar desde el borde izquierdo',
  ne: 'Redimensionar desde la esquina superior derecha',
  nw: 'Redimensionar desde la esquina superior izquierda',
  se: 'Redimensionar desde la esquina inferior derecha',
  sw: 'Redimensionar desde la esquina inferior izquierda',
};

function clampResize(value: number, min: number, max: number): number {
  const floor = Number.isFinite(min) ? min : 0;
  const ceiling = Number.isFinite(max) ? Math.max(max, floor) : Number.POSITIVE_INFINITY;
  return Math.min(Math.max(value, floor), ceiling);
}

function snapResize(value: number, step: number | null): number {
  if (!step || step <= 0) return value;
  return Math.round(value / step) * step;
}

/**
 * Contenedor redimensionable por puntero o teclado, con variantes propias y
 * una variante `custom` totalmente personalizable.
 *
 * Selector: `sirem-resize`
 *
 * - Variantes de contenedor: `plain`, `outlined`, `card`, `soft`, `ghost`
 *   (casi imperceptible, con controles sutiles) y `custom` (sin estilos
 *   propios: usa `containerClass`/`containerStyle`).
 * - Variantes de asa: `dots`, `line`, `pill` y `custom` (con `handleTemplate`,
 *   `handleClass` y `handleStyle`).
 * - Dos modos de medida (`sizeMode`): `px` con `[(width)]`/`[(height)]` y
 *   `grid` con `[(columnSpan)]`/`[(rowSpan)]` para ocupar más o menos columnas
 *   y filas en un CSS grid (`grid-column: span N` / `grid-row: span M`).
 * - Restricciones: `handles`, `minWidth`, `minHeight`, `maxWidth`, `maxHeight`,
 *   `aspectRatio`, `grid`, `minColumns`, `maxColumns`, `minRows`, `maxRows`,
 *   `gridColumnWidth`, `gridRowHeight`, `gridGap`, `disabled`.
 * - Arrastre con puntero o flechas del teclado cuando el asa tiene el foco.
 *
 * Uso:
 * ```html
 * <sirem-resize
 *   variant="card"
 *   handleVariant="pill"
 *   [width]="320"
 *   [height]="200"
 *   [(width)]="ancho"
 *   [(height)]="alto"
 *   [minWidth]="160"
 *   [minHeight]="120"
 * >
 *   Contenido redimensionable
 * </sirem-resize>
 * ```
 */
@Component({
  selector: 'sirem-resize',
  standalone: true,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './sirem-resize.scss',
  host: {
    '[style.width.px]': 'hostWidth()',
    '[style.height.px]': 'hostHeight()',
    '[style.grid-column]': 'hostGridColumn()',
    '[style.grid-row]': 'hostGridRow()',
    '[class.sirem-resize-host--active]': 'activated()',
    '[class.sirem-resize-host--hover]': 'hoverActivation()',
  },
  template: `
    <div [class]="shellClasses()">
      <div
        [class]="containerClasses()"
        [style]="containerStyle()"
        (click)="onContainerClick($event)"
      >
        <div class="sirem-resize__content">
          <ng-content />
        </div>
      </div>

      @for (edge of visibleHandles(); track edge) {
        <button
          type="button"
          [class]="handleClasses(edge)"
          [style]="handleStyle()"
          [attr.aria-label]="handleLabel(edge)"
          [attr.title]="handleLabel(edge)"
          [attr.aria-orientation]="orientation(edge)"
          [disabled]="disabled()"
          data-sirem-sortable-ignore
          (pointerdown)="onPointerDown($event, edge)"
          (keydown)="onKeydown($event, edge)"
        >
          @if (handleTemplate(); as tpl) {
            <ng-container *ngTemplateOutlet="tpl; context: handleContext(edge)" />
          } @else {
            <span class="sirem-resize__grip" aria-hidden="true"></span>
          }
        </button>
      }
    </div>
  `,
})
export class SiremResize {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  /** Modo de medida: `px` (píxeles con `width`/`height`) o `grid` (celdas con `columnSpan`/`rowSpan`). */
  readonly sizeMode = input<SiremResizeSizeMode>('px');
  /** Eje permitido: `both`, `x` (solo ancho/columnas) o `y` (solo alto/filas). */
  readonly axis = input<SiremResizeAxis>('both');
  /** Ancho en px; `null` deja que lo determine el contenido/CSS. Admite `[(width)]`. Aplica en `sizeMode="px"`. */
  readonly width = model<number | null>(null);
  /** Alto en px; `null` deja que lo determine el contenido/CSS. Admite `[(height)]`. Aplica en `sizeMode="px"`. */
  readonly height = model<number | null>(null);
  /** Columnas de grid que ocupa; aplica en `sizeMode="grid"` y estiliza el host con `grid-column: span N`. */
  readonly columnSpan = model<number | null>(null);
  /** Filas de grid que ocupa; aplica en `sizeMode="grid"` y estiliza el host con `grid-row: span M`. */
  readonly rowSpan = model<number | null>(null);
  /** Estilo visual del contenedor: `plain`, `outlined`, `card`, `soft`, `ghost` o `custom`. */
  readonly variant = input<SiremResizeVariant>('card');
  /** Cuándo mostrar los controles: `always`, `hover`, `selected` (solo seleccionado) o `click` (alias de `selected`). */
  readonly activation = input<SiremResizeActivation>('selected');
  /** Estado activo (doble vía). En `activation="selected"`/`"click"`/`"always"` se alterna al pulsar el contenedor. */
  readonly active = model(false);
  /** Grupo de selección única: al activar otra instancia del mismo grupo se desactiva la anterior. */
  readonly selectionGroup = input('default');
  /** Estilo visual del asa: `dots`, `line`, `pill` o `custom`. */
  readonly handleVariant = input<SiremResizeHandleVariant>('pill');
  /** Bordes o esquinas que muestran asa (p. ej. `['se']` o `['e', 's', 'se']`). */
  readonly handles = input<SiremResizeEdge[]>(['se']);
  /** Ancho de una columna de grid en px para convertir el arrastre en columnas (`sizeMode="grid"`). */
  readonly gridColumnWidth = input(220);
  /** Alto de una fila de grid en px para convertir el arrastre en filas (`sizeMode="grid"`). */
  readonly gridRowHeight = input(140);
  /** Separación entre celdas del grid en px (`sizeMode="grid"`). */
  readonly gridGap = input(0);
  /** Mínimo de columnas de grid que puede ocupar (`sizeMode="grid"`). */
  readonly minColumns = input(1);
  /** Máximo de columnas de grid que puede ocupar; `null` = sin máximo (`sizeMode="grid"`). */
  readonly maxColumns = input<number | null>(null);
  /** Mínimo de filas de grid que puede ocupar (`sizeMode="grid"`). */
  readonly minRows = input(1);
  /** Máximo de filas de grid que puede ocupar; `null` = sin máximo (`sizeMode="grid"`). */
  readonly maxRows = input<number | null>(null);
  /** Ancho mínimo en px (`sizeMode="px"`). */
  readonly minWidth = input(120);
  /** Alto mínimo en px (`sizeMode="px"`). */
  readonly minHeight = input(80);
  /** Ancho máximo en px; `null` = sin máximo (`sizeMode="px"`). */
  readonly maxWidth = input<number | null>(null);
  /** Alto máximo en px; `null` = sin máximo (`sizeMode="px"`). */
  readonly maxHeight = input<number | null>(null);
  /** Relación de aspecto width/height a mantener en `sizeMode="px"` (p. ej. `16 / 9`). */
  readonly aspectRatio = input<number | null>(null);
  /** Paso de ajuste a cuadrícula en px (`sizeMode="px"`); `null` = movimiento libre. */
  readonly grid = input<number | null>(null);
  /** Incremento en px (o en celdas) al redimensionar con las flechas del teclado. */
  readonly step = input(8);
  /** Desactiva el redimensionado. */
  readonly disabled = input(false);
  /** Clases CSS extra para el contenedor (útil con `variant="custom"`). */
  readonly containerClass = input<string>('');
  /** Estilos CSS extra para el contenedor (útil con `variant="custom"`). */
  readonly containerStyle = input<SiremResizeStyle | null>(null);
  /** Clases CSS extra para cada asa (útil con `handleVariant="custom"`). */
  readonly handleClass = input<string>('');
  /** Estilos CSS extra para cada asa (útil con `handleVariant="custom"`). */
  readonly handleStyle = input<SiremResizeStyle | null>(null);
  /** Plantilla personalizada para el contenido de cada asa. */
  readonly handleTemplate = input<TemplateRef<SiremResizeHandleContext> | null>(null);

  /** Se emite al empezar a redimensionar. */
  readonly resizeStart = output<SiremResizeInfo>();
  /** Se emite en cada cambio de tamaño. */
  readonly resizeMove = output<SiremResizeInfo>();
  /** Se emite al terminar el redimensionado. */
  readonly resizeEnd = output<SiremResizeInfo>();

  protected readonly resizing = signal(false);
  protected readonly activeEdge = signal<SiremResizeEdge | null>(null);

  protected readonly activated = computed(() => this.active() || this.resizing());
  protected readonly activationMode = computed<'always' | 'hover' | 'selected'>(() => {
    const mode = this.activation();
    return mode === 'click' ? 'selected' : mode;
  });
  protected readonly hoverActivation = computed(() => this.activationMode() === 'hover');

  protected readonly shellClasses = computed(() => {
    const classes = [
      'sirem-resize-shell',
      `sirem-resize-shell--variant-${this.variant()}`,
      `sirem-resize-shell--handle-${this.handleVariant()}`,
      `sirem-resize-shell--activation-${this.activationMode()}`,
      this.activated() ? 'sirem-resize-shell--active' : '',
      this.resizing() ? 'sirem-resize-shell--resizing' : '',
      this.disabled() ? 'sirem-resize-shell--disabled' : '',
    ];
    return classes.filter(Boolean).join(' ');
  });

  protected readonly hostWidth = computed(() =>
    this.sizeMode() === 'px' ? this.width() : null,
  );

  protected readonly hostHeight = computed(() =>
    this.sizeMode() === 'px' ? this.height() : null,
  );

  protected readonly hostGridColumn = computed(() => {
    if (this.sizeMode() !== 'grid') return null;
    const span = this.columnSpan();
    return span && span > 0 ? `span ${span}` : null;
  });

  protected readonly hostGridRow = computed(() => {
    if (this.sizeMode() !== 'grid') return null;
    const span = this.rowSpan();
    return span && span > 0 ? `span ${span}` : null;
  });

  protected readonly visibleHandles = computed(() => {
    const axis = this.axis();
    if (axis === 'both') return this.handles();
    return this.handles().filter((edge) =>
      axis === 'x'
        ? edge.includes('e') || edge.includes('w')
        : edge.includes('n') || edge.includes('s'),
    );
  });

  protected readonly containerClasses = computed(() => {
    const classes = [
      'sirem-resize',
      `sirem-resize--variant-${this.variant()}`,
      `sirem-resize--handle-${this.handleVariant()}`,
      `sirem-resize--activation-${this.activationMode()}`,
      this.activated() ? 'sirem-resize--active' : '',
      this.resizing() ? 'sirem-resize--resizing' : '',
      this.disabled() ? 'sirem-resize--disabled' : '',
      this.containerClass().trim(),
    ];
    return classes.filter(Boolean).join(' ');
  });

  protected onContainerClick(event: MouseEvent): void {
    if (this.activationMode() === 'hover' || this.disabled() || this.resizing()) return;
    const target = event.target as Element | null;
    if (
      target &&
      target.closest(
        'button, a, input, textarea, select, label, [contenteditable="true"], [data-sirem-resize-ignore], [data-sirem-sortable-handle]',
      )
    ) {
      return;
    }
    if (!this.active()) {
      this.active.set(true);
      siremResizeSelection.activate(this.selectionEntry);
    } else {
      this.active.set(false);
    }
  }

  private session: ResizeSession | null = null;
  private listenersAttached = false;

  private readonly selectionEntry: SiremSelectionEntry = {
    group: () => this.selectionGroup(),
    deactivate: () => {
      if (this.active()) this.active.set(false);
    },
  };

  constructor() {
    const unregister = siremResizeSelection.register(this.selectionEntry);
    this.destroyRef.onDestroy(() => {
      unregister();
      this.removeListeners();
    });
    effect((onCleanup) => {
      if (!this.active()) return;
      onCleanup(
        attachOutsideDeselect(this.host.nativeElement, () => {
          if (this.active()) this.active.set(false);
        }),
      );
    });
  }

  protected handleClasses(edge: SiremResizeEdge): string {
    const kind = this.isCorner(edge)
      ? 'sirem-resize__handle--corner'
      : edge === 'e' || edge === 'w'
        ? 'sirem-resize__handle--vertical'
        : 'sirem-resize__handle--horizontal';
    const classes = [
      'sirem-resize__handle',
      `sirem-resize__handle--${edge}`,
      kind,
      this.activeEdge() === edge ? 'sirem-resize__handle--active' : '',
      this.handleClass().trim(),
    ];
    return classes.filter(Boolean).join(' ');
  }

  protected handleLabel(edge: SiremResizeEdge): string {
    return EDGE_LABELS[edge];
  }

  protected orientation(edge: SiremResizeEdge): 'vertical' | 'horizontal' | null {
    if (edge === 'e' || edge === 'w') return 'vertical';
    if (edge === 'n' || edge === 's') return 'horizontal';
    return null;
  }

  protected handleContext(edge: SiremResizeEdge): SiremResizeHandleContext {
    return {
      $implicit: edge,
      edge,
      width: this.width(),
      height: this.height(),
      resizing: this.resizing() && this.activeEdge() === edge,
    };
  }

  protected onPointerDown(event: PointerEvent, edge: SiremResizeEdge): void {
    if (this.disabled() || this.session) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();

    const rect = this.host.nativeElement.getBoundingClientRect();
    this.session = {
      pointerId: event.pointerId,
      edge,
      startX: event.clientX,
      startY: event.clientY,
      startWidth: this.width() ?? rect.width,
      startHeight: this.height() ?? rect.height,
      startColumnSpan: this.columnSpan() ?? 1,
      startRowSpan: this.rowSpan() ?? 1,
    };
    this.resizing.set(true);
    this.activeEdge.set(edge);
    this.resizeStart.emit(this.currentInfo(edge));
    this.attachListeners();
  }

  protected onKeydown(event: KeyboardEvent, edge: SiremResizeEdge): void {
    if (this.disabled()) return;
    const key = event.key;
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    const vertical = key === 'ArrowUp' || key === 'ArrowDown';
    if (!horizontal && !vertical) return;

    const controlsWidth = edge.includes('e') || edge.includes('w');
    const controlsHeight = edge.includes('n') || edge.includes('s');
    const axis = this.axis();
    if (horizontal && (!controlsWidth || axis === 'y')) return;
    if (vertical && (!controlsHeight || axis === 'x')) return;
    event.preventDefault();
    event.stopPropagation();

    if (this.sizeMode() === 'grid') {
      this.resizeGridWithKeyboard(event, edge, horizontal, vertical);
      return;
    }

    const rect = this.host.nativeElement.getBoundingClientRect();
    const ratio = axis === 'both' ? this.aspectRatio() : null;
    const baseStep = this.grid() && this.grid()! > 0 ? this.grid()! : this.step();
    const amount = baseStep * (event.shiftKey ? 4 : 1);
    const beforeWidth = this.width();
    const beforeHeight = this.height();
    const baseWidth = beforeWidth ?? rect.width;
    const baseHeight = beforeHeight ?? rect.height;

    let nextWidth = baseWidth;
    let nextHeight = baseHeight;

    if (ratio && ratio > 0) {
      if (horizontal) {
        const direction = key === 'ArrowRight' ? 1 : -1;
        const sign = edge.includes('e') ? 1 : -1;
        nextWidth = baseWidth + sign * direction * amount;
      } else {
        const direction = key === 'ArrowDown' ? 1 : -1;
        const sign = edge.includes('s') ? 1 : -1;
        nextHeight = baseHeight + sign * direction * amount;
        nextWidth = nextHeight * ratio;
      }
      const minW = Math.max(this.minWidth(), this.minHeight() * ratio);
      const maxW = Math.min(
        this.maxWidth() ?? Number.POSITIVE_INFINITY,
        (this.maxHeight() ?? Number.POSITIVE_INFINITY) * ratio,
      );
      nextWidth = clampResize(nextWidth, minW, maxW);
      nextHeight = nextWidth / ratio;
      this.resizeStart.emit(this.currentInfo(edge));
      this.width.set(Math.round(nextWidth));
      this.height.set(Math.round(nextHeight));
    } else if (horizontal) {
      const direction = key === 'ArrowRight' ? 1 : -1;
      const sign = edge.includes('e') ? 1 : -1;
      nextWidth = clampResize(
        baseWidth + sign * direction * amount,
        this.minWidth(),
        this.maxWidth() ?? Number.POSITIVE_INFINITY,
      );
      this.resizeStart.emit(this.currentInfo(edge));
      this.width.set(Math.round(nextWidth));
    } else {
      const direction = key === 'ArrowDown' ? 1 : -1;
      const sign = edge.includes('s') ? 1 : -1;
      nextHeight = clampResize(
        baseHeight + sign * direction * amount,
        this.minHeight(),
        this.maxHeight() ?? Number.POSITIVE_INFINITY,
      );
      this.resizeStart.emit(this.currentInfo(edge));
      this.height.set(Math.round(nextHeight));
    }

    const info = this.currentInfo(edge);
    this.resizeMove.emit(info);
    this.resizeEnd.emit(info);
  }

  private resizeGridWithKeyboard(
    event: KeyboardEvent,
    edge: SiremResizeEdge,
    horizontal: boolean,
    vertical: boolean,
  ): void {
    const amount = event.shiftKey ? 2 : 1;
    const before = this.currentInfo(edge);
    if (horizontal) {
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const sign = edge.includes('e') ? 1 : -1;
      const current = this.columnSpan() ?? 1;
      const next = clampResize(
        current + sign * direction * amount,
        this.minColumns(),
        this.maxColumns() ?? Number.POSITIVE_INFINITY,
      );
      if (next === current) return;
      this.resizeStart.emit(before);
      this.columnSpan.set(Math.round(next));
    } else if (vertical) {
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const sign = edge.includes('s') ? 1 : -1;
      const current = this.rowSpan() ?? 1;
      const next = clampResize(
        current + sign * direction * amount,
        this.minRows(),
        this.maxRows() ?? Number.POSITIVE_INFINITY,
      );
      if (next === current) return;
      this.resizeStart.emit(before);
      this.rowSpan.set(Math.round(next));
    }
    const info = this.currentInfo(edge);
    this.resizeMove.emit(info);
    this.resizeEnd.emit(info);
  }

  private attachListeners(): void {
    if (this.listenersAttached) return;
    window.addEventListener('pointermove', this.onWindowPointerMove, { passive: false });
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerCancel);
    this.listenersAttached = true;
  }

  private removeListeners(): void {
    if (!this.listenersAttached) return;
    window.removeEventListener('pointermove', this.onWindowPointerMove);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerCancel);
    this.listenersAttached = false;
  }

  private readonly onWindowPointerMove = (event: PointerEvent): void => {
    const session = this.session;
    if (!session || event.pointerId !== session.pointerId) return;
    event.preventDefault();

    const dx = event.clientX - session.startX;
    const dy = event.clientY - session.startY;
    const axis = this.axis();
    const controlsWidth = (session.edge.includes('e') || session.edge.includes('w')) && axis !== 'y';
    const controlsHeight = (session.edge.includes('n') || session.edge.includes('s')) && axis !== 'x';
    const signX = session.edge.includes('e') ? 1 : session.edge.includes('w') ? -1 : 0;
    const signY = session.edge.includes('s') ? 1 : session.edge.includes('n') ? -1 : 0;

    if (this.sizeMode() === 'grid') {
      if (controlsWidth) {
        const unitX = this.gridColumnWidth() + this.gridGap();
        const deltaCols = unitX > 0 ? Math.round((signX * dx) / unitX) : 0;
        const nextCols = clampResize(
          session.startColumnSpan + deltaCols,
          this.minColumns(),
          this.maxColumns() ?? Number.POSITIVE_INFINITY,
        );
        this.columnSpan.set(Math.max(1, Math.round(nextCols)));
      }
      if (controlsHeight) {
        const unitY = this.gridRowHeight() + this.gridGap();
        const deltaRows = unitY > 0 ? Math.round((signY * dy) / unitY) : 0;
        const nextRows = clampResize(
          session.startRowSpan + deltaRows,
          this.minRows(),
          this.maxRows() ?? Number.POSITIVE_INFINITY,
        );
        this.rowSpan.set(Math.max(1, Math.round(nextRows)));
      }
      this.resizeMove.emit(this.currentInfo(session.edge));
      return;
    }

    const ratio = axis === 'both' ? this.aspectRatio() : null;

    if (ratio && ratio > 0) {
      let nextWidth = session.startWidth;
      if (controlsWidth && controlsHeight) {
        const fromWidth = session.startWidth + signX * dx;
        const fromHeight = (session.startHeight + signY * dy) * ratio;
        nextWidth =
          Math.abs(fromWidth - session.startWidth) >= Math.abs(fromHeight - session.startWidth)
            ? fromWidth
            : fromHeight;
      } else if (controlsWidth) {
        nextWidth = session.startWidth + signX * dx;
      } else if (controlsHeight) {
        nextWidth = (session.startHeight + signY * dy) * ratio;
      }
      const minW = Math.max(this.minWidth(), this.minHeight() * ratio);
      const maxW = Math.min(
        this.maxWidth() ?? Number.POSITIVE_INFINITY,
        (this.maxHeight() ?? Number.POSITIVE_INFINITY) * ratio,
      );
      nextWidth = snapResize(nextWidth, this.grid());
      nextWidth = clampResize(nextWidth, minW, maxW);
      this.width.set(Math.round(nextWidth));
      this.height.set(Math.round(nextWidth / ratio));
    } else {
      if (controlsWidth) {
        let nextWidth = session.startWidth + signX * dx;
        nextWidth = snapResize(nextWidth, this.grid());
        nextWidth = clampResize(
          nextWidth,
          this.minWidth(),
          this.maxWidth() ?? Number.POSITIVE_INFINITY,
        );
        this.width.set(Math.round(nextWidth));
      }
      if (controlsHeight) {
        let nextHeight = session.startHeight + signY * dy;
        nextHeight = snapResize(nextHeight, this.grid());
        nextHeight = clampResize(
          nextHeight,
          this.minHeight(),
          this.maxHeight() ?? Number.POSITIVE_INFINITY,
        );
        this.height.set(Math.round(nextHeight));
      }
    }

    this.resizeMove.emit(this.currentInfo(session.edge));
  };

  private readonly onWindowPointerUp = (event: PointerEvent): void => {
    this.finishResize(event, true);
  };

  private readonly onWindowPointerCancel = (event: PointerEvent): void => {
    this.finishResize(event, false);
  };

  private finishResize(event: PointerEvent, commit: boolean): void {
    const session = this.session;
    if (!session || event.pointerId !== session.pointerId) return;
    this.removeListeners();
    this.session = null;
    this.resizing.set(false);
    this.activeEdge.set(null);
    if (commit) {
      this.resizeEnd.emit(this.currentInfo(session.edge));
    }
  }

  private currentInfo(edge: SiremResizeEdge): SiremResizeInfo {
    return {
      width: this.width(),
      height: this.height(),
      columnSpan: this.columnSpan(),
      rowSpan: this.rowSpan(),
      edge,
    };
  }

  private isCorner(edge: SiremResizeEdge): boolean {
    return edge.length === 2;
  }
}
