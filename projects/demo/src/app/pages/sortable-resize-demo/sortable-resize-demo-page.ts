import { Component, computed, signal } from '@angular/core';
import {
  SiremBadge,
  SiremBadgeTone,
  SiremButton,
  SiremResize,
  SiremResizeEdge,
  SiremResizeHandleVariant,
  SiremResizeStyle,
  SiremResizeVariant,
  SiremSortable,
  SiremSortableHandle,
  SiremSortableStyle,
} from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';

interface WidgetDemo {
  id: string;
  titulo: string;
  detalle: string;
  estado: string;
  tono: SiremBadgeTone;
  variant: SiremResizeVariant;
  handleVariant: SiremResizeHandleVariant;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  maxWidth: number | null;
  maxHeight: number | null;
  customClass?: string;
  customStyle?: SiremResizeStyle;
}

function crearWidgets(): WidgetDemo[] {
  return [
    {
      id: 'agenda',
      titulo: 'Agenda del día',
      detalle: 'Citas y recordatorios',
      estado: 'Hoy',
      tono: 'accent',
      variant: 'card',
      handleVariant: 'pill',
      width: 330,
      height: 185,
      minWidth: 210,
      minHeight: 130,
      maxWidth: 520,
      maxHeight: 340,
    },
    {
      id: 'pacientes',
      titulo: 'Pacientes',
      detalle: 'Altas y controles activos',
      estado: 'Activo',
      tono: 'success',
      variant: 'outlined',
      handleVariant: 'dots',
      width: 250,
      height: 165,
      minWidth: 190,
      minHeight: 120,
      maxWidth: 480,
      maxHeight: 300,
    },
    {
      id: 'ordenes',
      titulo: 'Órdenes',
      detalle: 'Laboratorio y entregas',
      estado: 'En curso',
      tono: 'info',
      variant: 'soft',
      handleVariant: 'line',
      width: 250,
      height: 150,
      minWidth: 190,
      minHeight: 120,
      maxWidth: 480,
      maxHeight: 300,
    },
    {
      id: 'caja',
      titulo: 'Caja del turno',
      detalle: 'Ingresos y egresos',
      estado: 'Cuadrado',
      tono: 'success',
      variant: 'plain',
      handleVariant: 'dots',
      width: 220,
      height: 145,
      minWidth: 180,
      minHeight: 115,
      maxWidth: 420,
      maxHeight: 280,
    },
    {
      id: 'meta',
      titulo: 'Meta semanal',
      detalle: 'Widget con variante custom',
      estado: 'Personalizado',
      tono: 'accent',
      variant: 'custom',
      handleVariant: 'custom',
      width: 270,
      height: 165,
      minWidth: 200,
      minHeight: 120,
      maxWidth: 460,
      maxHeight: 300,
      customClass: 'mi-widget-custom',
      customStyle: {
        background: 'var(--sirem-surface-sage)',
        border: '1px solid var(--sirem-border-strong)',
        'border-radius': 'var(--sirem-radius-lg)',
        padding: '1rem',
      },
    },
    {
      id: 'indicadores',
      titulo: 'Indicadores',
      detalle: 'Consultas, ventas y entregas',
      estado: 'Resumen',
      tono: 'neutral',
      variant: 'card',
      handleVariant: 'pill',
      width: 300,
      height: 180,
      minWidth: 210,
      minHeight: 130,
      maxWidth: 500,
      maxHeight: 340,
    },
  ];
}

/**
 * Página de ejemplo que combina `sirem-sortable` y `sirem-resize` en un tablero
 * de widgets: se reordenan arrastrando el asa de la cabecera y se redimensionan
 * desde las asas del contenedor.
 */
@Component({
  selector: 'app-sortable-resize-demo-page',
  standalone: true,
  imports: [
    DemoPageLayout,
    SiremSortable,
    SiremSortableHandle,
    SiremResize,
    SiremBadge,
    SiremButton,
  ],
  template: `
    <app-demo-page-layout
      title="Sortable + Resize"
      category="Ejemplos"
      subtitle="Dashboard de widgets con aspecto de cartas: al seleccionar una se muestran sus controles; al seleccionar otra, los controles pasan a la nueva."
    >
      <div class="mb-4 flex flex-wrap items-center gap-3">
        <sirem-button variant="secondary" size="sm" (pressed)="reset()">
          Restablecer
        </sirem-button>
        <span class="text-xs" style="color: var(--sirem-text-muted)">
          Clic: selecciona la carta y muestra sus controles · clic en otra: cambia la selección ·
          arrastra ⋮⋮ para reordenar · arrastra la esquina para redimensionar.
        </span>
      </div>

      <div
        class="w-full rounded-3xl border p-4 md:p-6"
        style="border-color: var(--sirem-border-soft); background: var(--sirem-surface-alt)"
      >
        <sirem-sortable
          layout="custom"
          variant="plain"
          ariaLabel="Widgets del dashboard"
          activation="selected"
          [showHandle]="false"
          [handleOnly]="true"
          [gap]="'1rem'"
          [listStyle]="listStyle"
          [itemStyle]="itemStyle"
          [itemClass]="itemClass"
          [(activeKey)]="widgetActivo"
          [(items)]="widgets"
          [itemTemplate]="widgetTpl"
        />
      </div>

      <p class="mt-4 text-xs" style="color: var(--sirem-text-muted)">
        Orden actual: {{ orden() }}
      </p>

      <ng-template #widgetTpl let-w>
        <sirem-resize
          activation="selected"
          [variant]="w.variant"
          [handleVariant]="w.handleVariant"
          [width]="w.width"
          [height]="w.height"
          [minWidth]="w.minWidth"
          [minHeight]="w.minHeight"
          [maxWidth]="w.maxWidth"
          [maxHeight]="w.maxHeight"
          [handles]="resizeHandles"
          [grid]="8"
          [containerClass]="w.customClass ?? ''"
          [containerStyle]="w.customStyle ?? null"
          (widthChange)="cambiarAncho(w.id, $event)"
          (heightChange)="cambiarAlto(w.id, $event)"
        >
          <div class="flex h-full flex-col justify-between gap-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p
                  class="truncate text-sm font-bold"
                  style="color: var(--sirem-text)"
                >
                  {{ w.titulo }}
                </p>
                <p class="truncate text-xs" style="color: var(--sirem-text-muted)">
                  {{ w.detalle }}
                </p>
              </div>
              <span
                siremSortableHandle
                class="flex h-7 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-full opacity-0 transition-opacity duration-150"
                style="background: var(--sirem-surface); color: var(--sirem-text-muted)"
                [style.opacity]="widgetActivo() === w.id ? '1' : null"
                title="Arrastrar para reordenar"
              >
                <i class="fi fi-rr-grip-dots-vertical" aria-hidden="true"></i>
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <sirem-badge [tone]="w.tono">{{ w.estado }}</sirem-badge>
              <span class="text-[11px]" style="color: var(--sirem-text-muted)">
                {{ w.width }} × {{ w.height }} px
              </span>
            </div>
          </div>
        </sirem-resize>
      </ng-template>
    </app-demo-page-layout>
  `,
})
export class SortableResizeDemoPage {
  readonly widgets = signal<WidgetDemo[]>(crearWidgets());
  readonly widgetActivo = signal<unknown | null>(null);

  readonly resizeHandles: SiremResizeEdge[] = ['e', 's', 'se'];

  readonly listStyle: SiremSortableStyle = {
    display: 'flex',
    'flex-wrap': 'wrap',
    'align-items': 'flex-start',
  };

  readonly itemStyle = (): SiremSortableStyle => ({
    padding: '0',
    background: 'transparent',
    border: '0',
    'box-shadow': 'none',
    display: 'block',
  });

  readonly itemClass = (): string => 'group';

  readonly orden = computed(() => this.widgets().map((widget) => widget.titulo).join(' → '));

  cambiarAncho(id: string, width: number | null): void {
    if (width === null) return;
    this.widgets.update((list) =>
      list.map((widget) => (widget.id === id ? { ...widget, width } : widget)),
    );
  }

  cambiarAlto(id: string, height: number | null): void {
    if (height === null) return;
    this.widgets.update((list) =>
      list.map((widget) => (widget.id === id ? { ...widget, height } : widget)),
    );
  }

  reset(): void {
    this.widgets.set(crearWidgets());
    this.widgetActivo.set(null);
  }
}
