import { Component, computed, signal } from '@angular/core';
import {
  SiremBadge,
  SiremBadgeTone,
  SiremSortable,
  SiremSortableContainer,
  SiremSortableHandle,
  SiremSortableMoveEvent,
  SiremSortableStyle,
} from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

interface TareaDemo {
  id: string;
  codigo: string;
  titulo: string;
  detalle: string;
  estado: string;
  tono: SiremBadgeTone;
}

/**
 * Página demo de `sirem-sortable`: listado, cuadrícula, estilos y contenedores.
 */
@Component({
  selector: 'app-sortable-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremSortable, SiremBadge, SiremSortableHandle],
  template: `
    <app-demo-page-layout
      title="Sortable"
      category="Datos"
      subtitle="sirem-sortable — listas, cuadrículas y tableros de elementos ordenables por arrastre o teclado."
    >
      <app-demo-variant-card
        title="Listado"
        description="Lista vertical con asa. Arrastra con el puntero (desde el asa o la tarjeta) o mueve con las flechas del teclado."
        [htmlCode]="htmlLista"
        [tsCode]="tsLista"
      >
        <div class="w-full max-w-xl">
          <sirem-sortable
            layout="list"
            variant="card"
            labelKey="titulo"
            [(items)]="tareasLista"
            (reordered)="alReordenar($event)"
          />
          <p class="mt-4 text-center text-xs" style="color: var(--sirem-text-muted)">
            Orden actual: {{ ordenLista() }}
            @if (ultimo()) {
              · Último movimiento: {{ ultimo() }}
            }
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Cuadrícula personalizada"
        description="Grilla de 3 columnas con plantilla propia para cada tarjeta (código, título, detalle y badge)."
        [htmlCode]="htmlGrid"
        [tsCode]="tsGrid"
      >
        <div class="w-full">
          <sirem-sortable
            layout="grid"
            variant="soft"
            size="lg"
            [columns]="3"
            [(items)]="tareasGrid"
            [itemTemplate]="tarjetaItem"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Totalmente personalizable · layout custom"
        description="Grid CSS libre con áreas de distintos tamaños (gridTemplateAreas), estilos por elemento (itemStyle) y asa propia dentro de itemTemplate."
        [htmlCode]="htmlCustom"
        [tsCode]="tsCustom"
      >
        <div class="w-full">
          <sirem-sortable
            layout="custom"
            variant="plain"
            ariaLabel="Tablero Bento personalizable"
            [showHandle]="false"
            [handleOnly]="true"
            gridTemplateColumns="repeat(4, minmax(0, 1fr))"
            gridTemplateRows="repeat(3, minmax(7rem, auto))"
            [gridTemplateAreas]="bentoAreas"
            [(items)]="bentoTareas"
            [itemStyle]="estiloBento"
            [itemTemplate]="bentoItem"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Variantes y tamaños"
        description="Estilos plain, outlined, card y soft; tamaños sm, md y lg."
        [htmlCode]="htmlEstilos"
        [tsCode]="tsEstilos"
      >
        <div class="flex flex-wrap items-start justify-center gap-6">
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              plain · sm
            </p>
            <sirem-sortable
              variant="plain"
              size="sm"
              [(items)]="estiloPlain"
              ariaLabel="Lista plain"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              outlined · md
            </p>
            <sirem-sortable
              variant="outlined"
              size="md"
              [(items)]="estiloOutlined"
              ariaLabel="Lista outlined"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              card · lg
            </p>
            <sirem-sortable
              variant="card"
              size="lg"
              [(items)]="estiloCard"
              ariaLabel="Lista card"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              soft · md
            </p>
            <sirem-sortable
              variant="soft"
              size="md"
              [(items)]="estiloSoft"
              ariaLabel="Lista soft"
            />
          </div>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Activación: selected / hover / always"
        description="Los controles pueden mostrarse al seleccionar (selected), al pasar el cursor (hover) o siempre (always). Sin bordes de activación."
        [htmlCode]="htmlActivacion"
        [tsCode]="tsActivacion"
      >
        <div class="flex flex-wrap items-start justify-center gap-6">
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              selected
            </p>
            <sirem-sortable
              variant="card"
              size="sm"
              activation="selected"
              [(items)]="activacionSolid"
              ariaLabel="Lista activación selected"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              hover
            </p>
            <sirem-sortable
              variant="outlined"
              size="sm"
              activation="hover"
              [(items)]="activacionDashed"
              ariaLabel="Lista activación hover"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              always
            </p>
            <sirem-sortable
              variant="soft"
              size="sm"
              activation="always"
              [(items)]="activacionHover"
              ariaLabel="Lista activación always"
            />
          </div>
          <div class="w-56">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              never
            </p>
            <sirem-sortable
              variant="plain"
              size="sm"
              activation="never"
              [(items)]="activacionNever"
              ariaLabel="Lista sin controles"
            />
          </div>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Modo contenedores"
        description="Tablero con varios contenedores: arrastra elementos dentro de una columna o llévalos a otra. Cabecera y tarjetas personalizables."
        [htmlCode]="htmlContenedores"
        [tsCode]="tsContenedores"
      >
        <div class="w-full">
          <sirem-sortable
            layout="containers"
            containerVariant="soft"
            [containerColumns]="3"
            [(containers)]="tablero"
            [itemTemplate]="tarjetaItem"
            [containerHeaderTemplate]="columnaHead"
            ariaLabel="Tablero de tareas"
          />
        </div>
      </app-demo-variant-card>

      <ng-template #tarjetaItem let-tarea>
        <div class="flex w-full items-center gap-3">
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            style="background: var(--sirem-tint-bg); color: var(--sirem-tint-text)"
          >
            {{ tarea.codigo }}
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold" style="color: var(--sirem-text)">
              {{ tarea.titulo }}
            </p>
            <p class="truncate text-xs" style="color: var(--sirem-text-muted)">
              {{ tarea.detalle }}
            </p>
          </div>
          <sirem-badge [tone]="tarea.tono">{{ tarea.estado }}</sirem-badge>
        </div>
      </ng-template>

      <ng-template #bentoItem let-tarea>
        <div
          class="flex h-full w-full flex-col justify-between gap-3 rounded-2xl border p-4"
          style="border-color: var(--sirem-border-soft)"
          [style.background]="fondoBento(tarea.tono)"
        >
          <div class="flex items-start justify-between gap-3">
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
              style="background: var(--sirem-surface); color: var(--sirem-text)"
            >
              {{ tarea.codigo }}
            </span>
            <span
              siremSortableHandle
              class="flex h-7 w-7 cursor-grab touch-none items-center justify-center rounded-full"
              style="background: var(--sirem-surface); color: var(--sirem-text-muted)"
              title="Arrastrar para ordenar"
            >
              <i class="fi fi-rr-grip-dots-vertical" aria-hidden="true"></i>
            </span>
          </div>
          <div class="min-w-0">
            <p class="text-sm font-bold" style="color: var(--sirem-text)">{{ tarea.titulo }}</p>
            <p class="mt-0.5 text-xs" style="color: var(--sirem-text-muted)">{{ tarea.detalle }}</p>
          </div>
          <sirem-badge [tone]="tarea.tono">{{ tarea.estado }}</sirem-badge>
        </div>
      </ng-template>

      <ng-template #columnaHead let-columna let-count="count">
        <span class="text-sm font-bold" style="color: var(--sirem-text)">
          {{ columna.title }}
        </span>
        <sirem-badge tone="neutral">{{ count }}</sirem-badge>
      </ng-template>
    </app-demo-page-layout>
  `,
})
export class SortableDemoPage {
  readonly tareasLista = signal<TareaDemo[]>([
    {
      id: 'a',
      codigo: '01',
      titulo: 'Revisar historia clínica',
      detalle: 'Dra. Laura Gómez · 09:00',
      estado: 'Pendiente',
      tono: 'warning',
    },
    {
      id: 'b',
      codigo: '02',
      titulo: 'Confirmar fórmula óptica',
      detalle: 'María Torres · 10:30',
      estado: 'En curso',
      tono: 'info',
    },
    {
      id: 'c',
      codigo: '03',
      titulo: 'Entregar lentes',
      detalle: 'Juan Pérez · 12:00',
      estado: 'Listo',
      tono: 'success',
    },
    {
      id: 'd',
      codigo: '04',
      titulo: 'Facturar consulta',
      detalle: 'Ana Ruiz · 14:15',
      estado: 'Borrador',
      tono: 'neutral',
    },
  ]);

  readonly tareasGrid = signal<TareaDemo[]>([
    {
      id: 'g1',
      codigo: 'RX',
      titulo: 'RX optometría',
      detalle: 'Historia clínica',
      estado: 'Activa',
      tono: 'success',
    },
    {
      id: 'g2',
      codigo: 'AV',
      titulo: 'Agudeza visual',
      detalle: 'Control anual',
      estado: 'Revisión',
      tono: 'warning',
    },
    {
      id: 'g3',
      codigo: 'CB',
      titulo: 'Consulta básica',
      detalle: 'Primera vez',
      estado: 'Nueva',
      tono: 'info',
    },
    {
      id: 'g4',
      codigo: 'LC',
      titulo: 'Adaptación lentes',
      detalle: 'Seguimiento',
      estado: 'Hecha',
      tono: 'accent',
    },
    {
      id: 'g5',
      codigo: 'OP',
      titulo: 'Orden de pedido',
      detalle: 'Laboratorio',
      estado: 'Pendiente',
      tono: 'warning',
    },
    {
      id: 'g6',
      codigo: 'CT',
      titulo: 'Control técnico',
      detalle: 'Calidad de montaje',
      estado: 'Lista',
      tono: 'success',
    },
  ]);

  readonly bentoAreas = '"hero hero a b" "hero hero c d" "wide wide wide e"';
  private readonly bentoSlots = ['hero', 'a', 'b', 'c', 'd', 'wide', 'e'];

  readonly estiloBento = (_item: TareaDemo, index: number): SiremSortableStyle => ({
    'grid-area': this.bentoSlots[index] ?? 'auto',
    padding: '0',
  });

  readonly bentoTareas = signal<TareaDemo[]>([
    {
      id: 'b1',
      codigo: '01',
      titulo: 'Agenda del día',
      detalle: 'Citas, recordatorios y tareas prioritarias',
      estado: 'Destacado',
      tono: 'accent',
    },
    {
      id: 'b2',
      codigo: '02',
      titulo: 'Pacientes',
      detalle: 'Altas y controles',
      estado: 'Activo',
      tono: 'success',
    },
    {
      id: 'b3',
      codigo: '03',
      titulo: 'Órdenes',
      detalle: 'Laboratorio y envíos',
      estado: 'En curso',
      tono: 'info',
    },
    {
      id: 'b4',
      codigo: '04',
      titulo: 'Caja',
      detalle: 'Ingresos del turno',
      estado: 'Cuadrado',
      tono: 'success',
    },
    {
      id: 'b5',
      codigo: '05',
      titulo: 'Inventario',
      detalle: 'Stock crítico',
      estado: 'Revisar',
      tono: 'warning',
    },
    {
      id: 'b6',
      codigo: '06',
      titulo: 'Indicadores de la semana',
      detalle: 'Evolución de consultas, ventas y entregas en un solo vistazo',
      estado: 'Resumen',
      tono: 'neutral',
    },
    {
      id: 'b7',
      codigo: '07',
      titulo: 'Equipo',
      detalle: 'Turnos y disponibilidad',
      estado: 'Hoy',
      tono: 'neutral',
    },
  ]);

  readonly estiloPlain = signal(['Primero', 'Segundo', 'Tercero']);
  readonly estiloOutlined = signal(['Primero', 'Segundo', 'Tercero']);
  readonly estiloCard = signal(['Primero', 'Segundo', 'Tercero']);
  readonly estiloSoft = signal(['Primero', 'Segundo', 'Tercero']);

  readonly activacionSolid = signal(['Carta A', 'Carta B', 'Carta C']);
  readonly activacionDashed = signal(['Carta A', 'Carta B', 'Carta C']);
  readonly activacionHover = signal(['Carta A', 'Carta B', 'Carta C']);
  readonly activacionNever = signal(['Carta A', 'Carta B', 'Carta C']);

  readonly tablero = signal<SiremSortableContainer<TareaDemo>[]>([
    {
      id: 'por-hacer',
      title: 'Por hacer',
      description: 'Pendientes del sprint',
      items: [
        {
          id: 't1',
          codigo: '01',
          titulo: 'Validar receta',
          detalle: 'Paciente María Torres',
          estado: 'Alta',
          tono: 'warning',
        },
        {
          id: 't2',
          codigo: '02',
          titulo: 'Cotizar montura',
          detalle: 'Cliente Juan Pérez',
          estado: 'Media',
          tono: 'info',
        },
      ],
    },
    {
      id: 'en-curso',
      title: 'En curso',
      description: 'Trabajando ahora',
      items: [
        {
          id: 't3',
          codigo: '03',
          titulo: 'Tallar lentes',
          detalle: 'Laboratorio interno',
          estado: 'Activa',
          tono: 'info',
        },
      ],
    },
    {
      id: 'hecho',
      title: 'Hecho',
      description: 'Completadas',
      items: [
        {
          id: 't4',
          codigo: '04',
          titulo: 'Entregar pedido',
          detalle: 'Sede centro',
          estado: 'Lista',
          tono: 'success',
        },
      ],
    },
  ]);

  readonly ultimo = signal('');
  readonly ordenLista = computed(() => this.tareasLista().map((t) => t.titulo).join(' → '));

  alReordenar(evento: SiremSortableMoveEvent<TareaDemo>): void {
    this.ultimo.set(`${evento.item.titulo} (posición ${evento.toIndex + 1})`);
  }

  fondoBento(tono: SiremBadgeTone): string {
    switch (tono) {
      case 'accent':
        return 'var(--sirem-surface-accent-soft)';
      case 'success':
        return 'var(--sirem-surface-sage)';
      case 'warning':
        return 'var(--sirem-tint-warning-bg)';
      case 'danger':
        return 'var(--sirem-tint-danger-bg)';
      case 'info':
        return 'var(--sirem-surface-alt)';
      default:
        return 'var(--sirem-surface)';
    }
  }

  readonly htmlLista = `<sirem-sortable
  layout="list"
  variant="card"
  labelKey="titulo"
  [(items)]="tareasLista"
  (reordered)="alReordenar($event)"
/>`;

  readonly tsLista = `import { signal } from '@angular/core';
import { SiremSortable, SiremSortableMoveEvent } from '@deorta-dev/ng-sirem-ui';

readonly tareasLista = signal([
  { id: 'a', titulo: 'Revisar historia clínica' },
  { id: 'b', titulo: 'Confirmar fórmula óptica' },
  { id: 'c', titulo: 'Entregar lentes' },
]);

alReordenar(evento: SiremSortableMoveEvent) {
  console.log(evento.item, evento.fromIndex, evento.toIndex);
}`;

  readonly htmlGrid = `<sirem-sortable
  layout="grid"
  variant="soft"
  size="lg"
  [columns]="3"
  [(items)]="tareasGrid"
  [itemTemplate]="tarjetaItem"
/>

<ng-template #tarjetaItem let-tarea>
  <div class="flex w-full items-center gap-3">
    <span>{{ tarea.codigo }}</span>
    <div class="min-w-0 flex-1">
      <p>{{ tarea.titulo }}</p>
      <p>{{ tarea.detalle }}</p>
    </div>
    <sirem-badge [tone]="tarea.tono">{{ tarea.estado }}</sirem-badge>
  </div>
</ng-template>`;

  readonly tsGrid = `import { signal } from '@angular/core';
import { SiremSortable, SiremBadge, SiremBadgeTone } from '@deorta-dev/ng-sirem-ui';

interface TareaDemo {
  id: string;
  codigo: string;
  titulo: string;
  detalle: string;
  estado: string;
  tono: SiremBadgeTone;
}

readonly tareasGrid = signal<TareaDemo[]>([
  { id: 'g1', codigo: 'RX', titulo: 'RX optometría', detalle: 'Historia clínica', estado: 'Activa', tono: 'success' },
  { id: 'g2', codigo: 'AV', titulo: 'Agudeza visual', detalle: 'Control anual', estado: 'Revisión', tono: 'warning' },
  { id: 'g3', codigo: 'CB', titulo: 'Consulta básica', detalle: 'Primera vez', estado: 'Nueva', tono: 'info' },
]);`;

  readonly htmlCustom = `<sirem-sortable
  layout="custom"
  variant="plain"
  [showHandle]="false"
  [handleOnly]="true"
  gridTemplateColumns="repeat(4, minmax(0, 1fr))"
  gridTemplateRows="repeat(3, minmax(7rem, auto))"
  [gridTemplateAreas]="bentoAreas"
  [(items)]="bentoTareas"
  [itemStyle]="estiloBento"
  [itemTemplate]="bentoItem"
/>

<ng-template #bentoItem let-tarea>
  <div class="mi-tarjeta">
    <span siremSortableHandle aria-hidden="true">⋮⋮</span>
    <strong>{{ tarea.titulo }}</strong>
    <p>{{ tarea.detalle }}</p>
  </div>
</ng-template>`;

  readonly tsCustom = `import { SiremSortableStyle } from '@deorta-dev/ng-sirem-ui';

readonly bentoAreas = '"hero hero a b" "hero hero c d" "wide wide wide e"';
private readonly bentoSlots = ['hero', 'a', 'b', 'c', 'd', 'wide', 'e'];

readonly estiloBento = (_item: TareaDemo, index: number): SiremSortableStyle => ({
  'grid-area': this.bentoSlots[index] ?? 'auto',
  padding: '0',
});

readonly bentoTareas = signal<TareaDemo[]>([
  { id: 'b1', titulo: 'Agenda del día', detalle: 'Citas y tareas' },
  { id: 'b2', titulo: 'Pacientes', detalle: 'Altas y controles' },
  // ...
]);`;

  readonly htmlEstilos = `<sirem-sortable variant="plain" size="sm" [(items)]="estiloPlain" />
<sirem-sortable variant="outlined" size="md" [(items)]="estiloOutlined" />
<sirem-sortable variant="card" size="lg" [(items)]="estiloCard" />
<sirem-sortable variant="soft" size="md" [(items)]="estiloSoft" />

<!-- Cuadrícula totalmente a medida:
     [columns]="4" o [gridTemplateColumns]="'repeat(2, 1fr) 1.5fr'" -->`;

  readonly tsEstilos = `import { signal } from '@angular/core';

readonly estiloPlain = signal(['Primero', 'Segundo', 'Tercero']);
readonly estiloOutlined = signal(['Primero', 'Segundo', 'Tercero']);
readonly estiloCard = signal(['Primero', 'Segundo', 'Tercero']);
readonly estiloSoft = signal(['Primero', 'Segundo', 'Tercero']);`;

  readonly htmlContenedores = `<sirem-sortable
  layout="containers"
  containerVariant="soft"
  [containerColumns]="3"
  [(containers)]="tablero"
  [itemTemplate]="tarjetaItem"
  [containerHeaderTemplate]="columnaHead"
/>

<ng-template #columnaHead let-columna let-count="count">
  <span>{{ columna.title }}</span>
  <sirem-badge tone="neutral">{{ count }}</sirem-badge>
</ng-template>`;

  readonly tsContenedores = `import { signal } from '@angular/core';
import { SiremSortableContainer } from '@deorta-dev/ng-sirem-ui';

readonly tablero = signal<SiremSortableContainer<TareaDemo>[]>([
  {
    id: 'por-hacer',
    title: 'Por hacer',
    description: 'Pendientes del sprint',
    items: [{ id: 't1', titulo: 'Validar receta' }],
  },
  {
    id: 'en-curso',
    title: 'En curso',
    items: [{ id: 't2', titulo: 'Tallar lentes' }],
  },
  {
    id: 'hecho',
    title: 'Hecho',
    items: [],
  },
]);`;

  readonly htmlActivacion = `<sirem-sortable
  variant="card"
  size="sm"
  activation="selected"
  [(items)]="activacionSolid"
/>

<sirem-sortable
  variant="outlined"
  size="sm"
  activation="hover"
  [(items)]="activacionDashed"
/>

<sirem-sortable
  variant="soft"
  size="sm"
  activation="always"
  [(items)]="activacionHover"
/>

<sirem-sortable
  variant="plain"
  size="sm"
  activation="never"
  [(items)]="activacionNever"
/>

<!-- activation: 'selected' | 'hover' | 'always' | 'never' | 'click' (alias de selected) -->`;

  readonly tsActivacion = `import { signal } from '@angular/core';

readonly activacionSolid = signal(['Carta A', 'Carta B', 'Carta C']);
readonly activacionDashed = signal(['Carta A', 'Carta B', 'Carta C']);
readonly activacionHover = signal(['Carta A', 'Carta B', 'Carta C']);
readonly activacionNever = signal(['Carta A', 'Carta B', 'Carta C']);
// [(activeKey)] permite saber/controlar qué elemento está seleccionado`;
}
