import { Component, ElementRef, inject, signal } from '@angular/core';
import {
  SiremButton,
  SiremResize,
  SiremResizeEdge,
  SiremResizeStyle,
} from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

/**
 * Página demo de `sirem-resize`: variantes propias, personalizables y restricciones.
 */
@Component({
  selector: 'app-resize-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremResize, SiremButton],
  template: `
    <app-demo-page-layout
      title="Resize"
      category="Layout"
      subtitle="sirem-resize — contenedores redimensionables con variantes propias, variantes personalizables, límites y teclado."
    >
      <app-demo-variant-card
        title="Variantes propias"
        description="Contenedor plain, outlined, card, soft y ghost con asa dots, line y pill. Arrastra cualquier asa o enfócala y usa las flechas (Shift = ×4)."
        [htmlCode]="htmlVariantes"
        [tsCode]="tsVariantes"
      >
        <div class="flex w-full flex-wrap items-start justify-center gap-6">
          <sirem-resize
            variant="plain"
            handleVariant="dots"
            [(width)]="plainW"
            [(height)]="plainH"
            [minWidth]="160"
            [minHeight]="120"
          >
            <div class="flex h-full flex-col justify-between gap-3">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                plain · dots
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Panel simple</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ plainW() }} × {{ plainH() }} px
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            variant="outlined"
            handleVariant="line"
            [handles]="edgeHandles"
            [(width)]="outlinedW"
            [(height)]="outlinedH"
            [minWidth]="160"
            [minHeight]="120"
          >
            <div class="flex h-full flex-col justify-between gap-3">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                outlined · line
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Bordes activos</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ outlinedW() }} × {{ outlinedH() }} px
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            variant="card"
            handleVariant="pill"
            [(width)]="cardW"
            [(height)]="cardH"
            [minWidth]="160"
            [minHeight]="120"
            [grid]="8"
          >
            <div class="flex h-full flex-col justify-between gap-3">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                card · pill
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Tarjeta ajustada</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ cardW() }} × {{ cardH() }} px · grid 8
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            variant="soft"
            handleVariant="dots"
            [handles]="cornerHandles"
            [(width)]="softW"
            [(height)]="softH"
            [minWidth]="160"
            [minHeight]="120"
          >
            <div class="flex h-full flex-col justify-between gap-3">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                soft · dots
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Fondo suave</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ softW() }} × {{ softH() }} px
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            variant="ghost"
            handleVariant="pill"
            [handles]="edgeHandles"
            [(width)]="ghostW"
            [(height)]="ghostH"
            [minWidth]="160"
            [minHeight]="110"
          >
            <div
              class="flex h-full flex-col justify-between gap-3 rounded-2xl p-4"
              style="background: var(--sirem-surface-muted)"
            >
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                ghost · pill
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Casi imperceptible</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ ghostW() }} × {{ ghostH() }} px
                </p>
              </div>
            </div>
          </sirem-resize>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Variantes de grid (columnas y filas)"
        description="sizeMode='grid': el contenedor aplica grid-column: span N y grid-row: span M. Arrastra las asas (con animación de reflujo) o pulsa «Animar columna» para ver el cambio animado."
        [htmlCode]="htmlGrid"
        [tsCode]="tsGrid"
      >
        <div class="flex w-full flex-col items-center gap-4">
          <sirem-button variant="secondary" size="sm" (pressed)="animarColumna()">
            Animar cambio de columna
          </sirem-button>
          <div class="w-full overflow-x-auto pb-2">
            <div
              class="grid gap-3"
              style="grid-template-columns: repeat(4, 180px); grid-auto-rows: 120px"
            >
              <sirem-resize
                data-grid-widget="a"
                sizeMode="grid"
                variant="outlined"
                handleVariant="line"
                [handles]="gridHandles"
                [gridColumnWidth]="180"
                [gridRowHeight]="120"
                [gridGap]="12"
                [minColumns]="1"
                [maxColumns]="4"
                [minRows]="1"
                [maxRows]="2"
                [columnSpan]="spanColA()"
                [rowSpan]="spanRowA()"
                (columnSpanChange)="cambiarSpan('a', 'col', $event)"
                (rowSpanChange)="cambiarSpan('a', 'row', $event)"
              >
                <div class="flex h-full flex-col justify-between gap-2">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    grid span
                  </span>
                  <div>
                    <p class="text-sm font-bold" style="color: var(--sirem-text)">Resumen</p>
                    <p class="text-xs" style="color: var(--sirem-text-muted)">
                      {{ spanColA() }} col · {{ spanRowA() }} row
                    </p>
                  </div>
                </div>
              </sirem-resize>

              <sirem-resize
                data-grid-widget="b"
                sizeMode="grid"
                variant="soft"
                handleVariant="pill"
                [handles]="gridHandles"
                [gridColumnWidth]="180"
                [gridRowHeight]="120"
                [gridGap]="12"
                [minColumns]="1"
                [maxColumns]="4"
                [minRows]="1"
                [maxRows]="2"
                [columnSpan]="spanColB()"
                [rowSpan]="spanRowB()"
                (columnSpanChange)="cambiarSpan('b', 'col', $event)"
                (rowSpanChange)="cambiarSpan('b', 'row', $event)"
              >
                <div class="flex h-full flex-col justify-between gap-2">
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    grid span
                  </span>
                  <div>
                    <p class="text-sm font-bold" style="color: var(--sirem-text)">Pacientes</p>
                    <p class="text-xs" style="color: var(--sirem-text-muted)">
                      {{ spanColB() }} col · {{ spanRowB() }} row
                    </p>
                  </div>
                </div>
              </sirem-resize>

              <sirem-resize
                data-grid-widget="c"
                sizeMode="grid"
                variant="ghost"
                handleVariant="dots"
                [handles]="gridHandles"
                [gridColumnWidth]="180"
                [gridRowHeight]="120"
                [gridGap]="12"
                [minColumns]="1"
                [maxColumns]="4"
                [minRows]="1"
                [maxRows]="2"
                [columnSpan]="spanColC()"
                [rowSpan]="spanRowC()"
                (columnSpanChange)="cambiarSpan('c', 'col', $event)"
                (rowSpanChange)="cambiarSpan('c', 'row', $event)"
              >
                <div
                  class="flex h-full flex-col justify-between gap-2 rounded-2xl p-4"
                  style="background: var(--sirem-surface-sage)"
                >
                  <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    ghost + grid
                  </span>
                  <div>
                    <p class="text-sm font-bold" style="color: var(--sirem-text)">Sin chrome</p>
                    <p class="text-xs" style="color: var(--sirem-text-muted)">
                      {{ spanColC() }} col · {{ spanRowC() }} row
                    </p>
                  </div>
                </div>
              </sirem-resize>
            </div>
          </div>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Ejes independientes"
        description="axis='x' limita el cambio al ancho/columnas y axis='y' al alto/filas. Cuatro demostraciones: solo ancho (px), solo largo (px), solo columnas y solo filas."
        [htmlCode]="htmlEjes"
        [tsCode]="tsEjes"
      >
        <div class="flex w-full flex-col items-center gap-6">
          <div class="flex flex-wrap items-start justify-center gap-6">
            <sirem-resize
              axis="x"
              variant="outlined"
              handleVariant="dots"
              [handles]="widthOnlyHandles"
              [(width)]="axisWidthW"
              [(height)]="axisWidthH"
              [minWidth]="160"
              [minHeight]="120"
            >
              <div class="flex h-full flex-col justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  solo ancho · px
                </span>
                <div>
                  <p class="text-sm font-bold" style="color: var(--sirem-text)">Solo ancho</p>
                  <p class="text-xs" style="color: var(--sirem-text-muted)">
                    {{ axisWidthW() }} × {{ axisWidthH() }} px · alto fijo
                  </p>
                </div>
              </div>
            </sirem-resize>

            <sirem-resize
              axis="y"
              variant="outlined"
              handleVariant="dots"
              [handles]="heightOnlyHandles"
              [(width)]="axisHeightW"
              [(height)]="axisHeightH"
              [minWidth]="160"
              [minHeight]="120"
            >
              <div class="flex h-full flex-col justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  solo largo · px
                </span>
                <div>
                  <p class="text-sm font-bold" style="color: var(--sirem-text)">Solo largo</p>
                  <p class="text-xs" style="color: var(--sirem-text-muted)">
                    {{ axisHeightW() }} × {{ axisHeightH() }} px · ancho fijo
                  </p>
                </div>
              </div>
            </sirem-resize>
          </div>

          <div class="flex w-full flex-wrap items-start justify-center gap-8 overflow-x-auto pb-2">
            <div class="shrink-0">
              <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                solo columnas · grid
              </p>
              <div
                class="grid gap-3"
                style="grid-template-columns: repeat(3, 120px); grid-auto-rows: 92px"
              >
                <sirem-resize
                  data-axis-grid="cols"
                  sizeMode="grid"
                  axis="x"
                  variant="soft"
                  handleVariant="pill"
                  [handles]="columnOnlyHandles"
                  [gridColumnWidth]="120"
                  [gridRowHeight]="92"
                  [gridGap]="12"
                  [minColumns]="1"
                  [maxColumns]="3"
                  [columnSpan]="axisCol()"
                  [rowSpan]="1"
                  (columnSpanChange)="cambiarAxisCol($event)"
                >
                  <div class="flex h-full flex-col justify-between gap-1">
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      columnas
                    </span>
                    <p class="text-sm font-bold" style="color: var(--sirem-text)">
                      {{ axisCol() }} col
                    </p>
                  </div>
                </sirem-resize>
              </div>
            </div>

            <div class="shrink-0">
              <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                solo filas · grid
              </p>
              <div
                class="grid gap-3"
                style="grid-template-columns: 150px; grid-auto-rows: 72px"
              >
                <sirem-resize
                  data-axis-grid="rows"
                  sizeMode="grid"
                  axis="y"
                  variant="outlined"
                  handleVariant="line"
                  [handles]="rowOnlyHandles"
                  [gridColumnWidth]="150"
                  [gridRowHeight]="72"
                  [gridGap]="12"
                  [minRows]="1"
                  [maxRows]="3"
                  [columnSpan]="1"
                  [rowSpan]="axisRow()"
                  (rowSpanChange)="cambiarAxisRow($event)"
                >
                  <div class="flex h-full flex-col justify-between gap-1">
                    <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      filas
                    </span>
                    <p class="text-sm font-bold" style="color: var(--sirem-text)">
                      {{ axisRow() }} row
                    </p>
                  </div>
                </sirem-resize>
              </div>
            </div>
          </div>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Activación: selected / hover / always"
        description="Los controles pueden mostrarse al seleccionar (selected), al pasar el cursor (hover) o siempre (always). Sin bordes de activación."
        [htmlCode]="htmlActivacion"
        [tsCode]="tsActivacion"
      >
        <div class="flex w-full flex-wrap items-start justify-center gap-6">
          <sirem-resize
            activation="selected"
            variant="card"
            handleVariant="pill"
            [width]="230"
            [height]="150"
          >
            <div class="flex h-full flex-col justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                selected
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Clic para seleccionar</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  Controles visibles solo mientras está seleccionada
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            activation="hover"
            variant="outlined"
            handleVariant="line"
            [width]="230"
            [height]="150"
          >
            <div class="flex h-full flex-col justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                hover
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Solo al pasar</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  Controles visibles mientras hay hover
                </p>
              </div>
            </div>
          </sirem-resize>

          <sirem-resize
            activation="always"
            variant="soft"
            handleVariant="dots"
            [width]="230"
            [height]="150"
          >
            <div class="flex h-full flex-col justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                always
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">Controles siempre</p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  Controles visibles todo el tiempo
                </p>
              </div>
            </div>
          </sirem-resize>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Variantes personalizables"
        description="variant='custom' + containerClass/containerStyle, handleVariant='custom' + handleTemplate/handleClass/handleStyle: el contenedor y el asa son 100 % tuyos."
        [htmlCode]="htmlCustom"
        [tsCode]="tsCustom"
      >
        <div class="flex w-full flex-wrap items-start justify-center gap-6">
          <sirem-resize
            variant="custom"
            handleVariant="custom"
            [handles]="cornersHandles"
            [(width)]="customW"
            [(height)]="customH"
            containerClass="mi-panel-resize"
            [containerStyle]="customBoxStyle"
            handleClass="mi-asa-resize"
            [handleStyle]="customHandleStyle"
            [handleTemplate]="customHandle"
            [minWidth]="190"
            [minHeight]="120"
          >
            <div class="flex h-full flex-col justify-between gap-3">
              <span
                class="inline-flex w-fit rounded-full px-2 py-0.5 text-[11px] font-bold"
                style="background: var(--sirem-surface); color: var(--sirem-text)"
              >
                custom
              </span>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">
                  Contenedor y asa propios
                </p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ customW() }} × {{ customH() }} px · asa con handleTemplate
                </p>
              </div>
            </div>
          </sirem-resize>
        </div>

        <ng-template #customHandle let-edge>
          <span
            class="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
            style="background: var(--sirem-surface); color: var(--sirem-text); box-shadow: var(--sirem-shadow-xs)"
          >
            {{ edge === 'se' ? '↘' : '↙' }}
          </span>
        </ng-template>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Restricciones y proporción"
        description="aspectRatio 16:9, grid de 8 px, mínimos/máximos y solo borde derecho/inferior/esquina. Prueba también con el teclado."
        [htmlCode]="htmlRestricciones"
        [tsCode]="tsRestricciones"
      >
        <div class="flex w-full justify-center">
          <sirem-resize
            variant="card"
            handleVariant="pill"
            [handles]="constraintHandles"
            [(width)]="ratioW"
            [(height)]="ratioH"
            [aspectRatio]="ratio"
            [grid]="8"
            [minWidth]="180"
            [minHeight]="110"
            [maxWidth]="460"
            [maxHeight]="300"
          >
            <div class="flex h-full flex-col justify-between gap-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  16 : 9
                </span>
                <span
                  class="rounded-full px-2 py-0.5 text-[11px] font-bold"
                  style="background: var(--sirem-tint-bg); color: var(--sirem-tint-text)"
                >
                  grid 8
                </span>
              </div>
              <div>
                <p class="text-sm font-bold" style="color: var(--sirem-text)">
                  Proporción bloqueada
                </p>
                <p class="text-xs" style="color: var(--sirem-text-muted)">
                  {{ ratioW() }} × {{ ratioH() }} px · máx. 460 × 300
                </p>
              </div>
            </div>
          </sirem-resize>
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class ResizeDemoPage {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly plainW = signal<number | null>(220);
  readonly plainH = signal<number | null>(150);
  readonly outlinedW = signal<number | null>(240);
  readonly outlinedH = signal<number | null>(150);
  readonly cardW = signal<number | null>(220);
  readonly cardH = signal<number | null>(150);
  readonly softW = signal<number | null>(220);
  readonly softH = signal<number | null>(150);
  readonly ghostW = signal<number | null>(220);
  readonly ghostH = signal<number | null>(150);
  readonly customW = signal<number | null>(270);
  readonly customH = signal<number | null>(160);
  readonly ratioW = signal<number | null>(320);
  readonly ratioH = signal<number | null>(180);
  readonly ratio = 16 / 9;

  readonly spanColA = signal<number | null>(2);
  readonly spanRowA = signal<number | null>(1);
  readonly spanColB = signal<number | null>(1);
  readonly spanRowB = signal<number | null>(2);
  readonly spanColC = signal<number | null>(1);
  readonly spanRowC = signal<number | null>(1);

  readonly axisWidthW = signal<number | null>(220);
  readonly axisWidthH = signal<number | null>(150);
  readonly axisHeightW = signal<number | null>(220);
  readonly axisHeightH = signal<number | null>(150);
  readonly axisCol = signal<number | null>(2);
  readonly axisRow = signal<number | null>(2);

  readonly edgeHandles: SiremResizeEdge[] = ['e', 's', 'se'];
  readonly cornerHandles: SiremResizeEdge[] = ['se', 'sw'];
  readonly cornersHandles: SiremResizeEdge[] = ['se', 'sw'];
  readonly constraintHandles: SiremResizeEdge[] = ['e', 's', 'se'];
  readonly gridHandles: SiremResizeEdge[] = ['e', 's', 'se'];
  readonly widthOnlyHandles: SiremResizeEdge[] = ['e'];
  readonly heightOnlyHandles: SiremResizeEdge[] = ['s'];
  readonly columnOnlyHandles: SiremResizeEdge[] = ['e'];
  readonly rowOnlyHandles: SiremResizeEdge[] = ['s'];

  readonly customBoxStyle: SiremResizeStyle = {
    background: 'var(--sirem-surface-sage)',
    border: '1px solid var(--sirem-border-strong)',
    'border-radius': 'var(--sirem-radius-lg)',
    padding: '1rem',
  };

  readonly customHandleStyle: SiremResizeStyle = {
    color: 'var(--sirem-text)',
  };

  readonly htmlVariantes = `<sirem-resize variant="plain" handleVariant="dots" [(width)]="plainW" [(height)]="plainH">
  Panel simple · {{ plainW() }} × {{ plainH() }} px
</sirem-resize>

<sirem-resize
  variant="outlined"
  handleVariant="line"
  [handles]="['e', 's', 'se']"
  [(width)]="outlinedW"
  [(height)]="outlinedH"
>
  Bordes activos
</sirem-resize>

<sirem-resize variant="card" handleVariant="pill" [grid]="8" [(width)]="cardW" [(height)]="cardH">
  Tarjeta ajustada
</sirem-resize>

<sirem-resize variant="soft" handleVariant="dots" [handles]="['se', 'sw']" [(width)]="softW" [(height)]="softH">
  Fondo suave
</sirem-resize>`;

  readonly tsVariantes = `import { signal } from '@angular/core';

readonly plainW = signal<number | null>(220);
readonly plainH = signal<number | null>(150);
readonly outlinedW = signal<number | null>(240);
readonly outlinedH = signal<number | null>(150);
readonly cardW = signal<number | null>(220);
readonly cardH = signal<number | null>(150);
readonly softW = signal<number | null>(220);
readonly softH = signal<number | null>(150);`;

  readonly htmlCustom = `<sirem-resize
  variant="custom"
  handleVariant="custom"
  [handles]="['se', 'sw']"
  [(width)]="customW"
  [(height)]="customH"
  containerClass="mi-panel-resize"
  [containerStyle]="customBoxStyle"
  handleClass="mi-asa-resize"
  [handleStyle]="customHandleStyle"
  [handleTemplate]="customHandle"
>
  Contenedor y asa propios
</sirem-resize>

<ng-template #customHandle let-edge>
  <span class="mi-asa">{{ edge === 'se' ? '↘' : '↙' }}</span>
</ng-template>`;

  readonly tsCustom = `import { SiremResizeStyle } from '@deorta-dev/ng-sirem-ui';

readonly customBoxStyle: SiremResizeStyle = {
  background: 'var(--sirem-surface-sage)',
  border: '1px solid var(--sirem-border-strong)',
  'border-radius': 'var(--sirem-radius-lg)',
  padding: '1rem',
};
readonly customHandleStyle: SiremResizeStyle = { color: 'var(--sirem-text)' };
readonly customW = signal<number | null>(270);
readonly customH = signal<number | null>(160);`;

  readonly htmlRestricciones = `<sirem-resize
  variant="card"
  handleVariant="pill"
  [handles]="['e', 's', 'se']"
  [(width)]="ratioW"
  [(height)]="ratioH"
  [aspectRatio]="16 / 9"
  [grid]="8"
  [minWidth]="180"
  [minHeight]="110"
  [maxWidth]="460"
  [maxHeight]="300"
>
  Proporción bloqueada
</sirem-resize>`;

  readonly tsRestricciones = `import { signal } from '@angular/core';

readonly ratioW = signal<number | null>(320);
readonly ratioH = signal<number | null>(180);
readonly ratio = 16 / 9;

// También puedes escuchar los eventos:
// (resizeStart)="inicio($event)" (resizeMove)="movimiento($event)" (resizeEnd)="fin($event)"`;

  cambiarSpan(widget: 'a' | 'b' | 'c', kind: 'col' | 'row', value: number | null): void {
    if (value === null) return;
    const apply = (): void => {
      if (widget === 'a' && kind === 'col') this.spanColA.set(value);
      else if (widget === 'a') this.spanRowA.set(value);
      else if (widget === 'b' && kind === 'col') this.spanColB.set(value);
      else if (widget === 'b') this.spanRowB.set(value);
      else if (kind === 'col') this.spanColC.set(value);
      else this.spanRowC.set(value);
    };
    const current =
      widget === 'a' && kind === 'col'
        ? this.spanColA()
        : widget === 'a'
          ? this.spanRowA()
          : widget === 'b' && kind === 'col'
            ? this.spanColB()
            : widget === 'b'
              ? this.spanRowB()
              : kind === 'col'
                ? this.spanColC()
                : this.spanRowC();
    if (current === value) return;
    this.animarGrid(apply);
  }

  animarColumna(): void {
    const next = ((this.spanColA() ?? 1) % 3) + 1;
    this.cambiarSpan('a', 'col', next);
  }

  cambiarAxisCol(value: number | null): void {
    if (value === null || this.axisCol() === value) return;
    this.animarGrid(() => this.axisCol.set(value));
  }

  cambiarAxisRow(value: number | null): void {
    if (value === null || this.axisRow() === value) return;
    this.animarGrid(() => this.axisRow.set(value));
  }

  private animarGrid(mutate: () => void): void {
    if (typeof window === 'undefined' || typeof requestAnimationFrame === 'undefined') {
      mutate();
      return;
    }
    const nodes = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>(
        '[data-grid-widget], [data-axis-grid]',
      ),
    );
    const before = new Map<HTMLElement, DOMRect>();
    for (const node of nodes) before.set(node, node.getBoundingClientRect());
    mutate();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const reduce =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        for (const node of nodes) {
          const oldRect = before.get(node);
          if (!oldRect) continue;
          const newRect = node.getBoundingClientRect();
          if (!newRect.width || !newRect.height) continue;
          const dx = oldRect.left - newRect.left;
          const dy = oldRect.top - newRect.top;
          if (
            Math.abs(dx) < 0.5 &&
            Math.abs(dy) < 0.5 &&
            Math.abs(oldRect.width - newRect.width) < 0.5 &&
            Math.abs(oldRect.height - newRect.height) < 0.5
          ) {
            continue;
          }
          if (reduce || typeof node.animate !== 'function') continue;
          node.animate(
            [
              {
                transform: `translate(${dx}px, ${dy}px)`,
                width: `${oldRect.width}px`,
                height: `${oldRect.height}px`,
              },
              { transform: 'translate(0, 0)', width: `${newRect.width}px`, height: `${newRect.height}px` },
            ],
            { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
          );
        }
      });
    });
  }

  readonly htmlGrid = `<div class="mi-grid" style="grid-template-columns: repeat(4, 180px); grid-auto-rows: 120px; gap: 12px">
  <sirem-resize
    sizeMode="grid"
    variant="outlined"
    handleVariant="line"
    [handles]="['e', 's', 'se']"
    [gridColumnWidth]="180"
    [gridRowHeight]="120"
    [gridGap]="12"
    [minColumns]="1"
    [maxColumns]="4"
    [minRows]="1"
    [maxRows]="2"
    [(columnSpan)]="spanColA"
    [(rowSpan)]="spanRowA"
  >
    {{ spanColA() }} col · {{ spanRowA() }} row
  </sirem-resize>
</div>`;

  readonly tsGrid = `import { signal } from '@angular/core';

readonly spanColA = signal<number | null>(2);
readonly spanRowA = signal<number | null>(1);

// El host recibe automáticamente:
// grid-column: span 2; grid-row: span 1;`;

  readonly htmlEjes = `<!-- Solo ancho (px): axis="x" oculta asas verticales -->
<sirem-resize
  axis="x"
  [handles]="['e']"
  [(width)]="axisWidthW"
  [(height)]="axisWidthH"
/>

<!-- Solo largo (px): axis="y" -->
<sirem-resize
  axis="y"
  [handles]="['s']"
  [(width)]="axisHeightW"
  [(height)]="axisHeightH"
/>

<!-- Solo columnas en grid -->
<sirem-resize
  sizeMode="grid"
  axis="x"
  [handles]="['e']"
  [(columnSpan)]="axisCol"
  [rowSpan]="1"
/>

<!-- Solo filas en grid -->
<sirem-resize
  sizeMode="grid"
  axis="y"
  [handles]="['s']"
  [columnSpan]="1"
  [(rowSpan)]="axisRow"
/>`;

  readonly tsEjes = `import { signal } from '@angular/core';

readonly axisWidthW = signal<number | null>(220);
readonly axisWidthH = signal<number | null>(150);
readonly axisHeightW = signal<number | null>(220);
readonly axisHeightH = signal<number | null>(150);
readonly axisCol = signal<number | null>(2);
readonly axisRow = signal<number | null>(2);`;

  readonly htmlActivacion = `<sirem-resize
  activation="selected"
  variant="card"
  [width]="230"
  [height]="150"
>
  Controles solo mientras está seleccionada
</sirem-resize>

<sirem-resize activation="hover" variant="outlined" [width]="230" [height]="150">
  Controles al pasar el cursor
</sirem-resize>

<sirem-resize activation="always" variant="soft" [width]="230" [height]="150">
  Controles siempre visibles
</sirem-resize>

<!-- activation: 'selected' | 'hover' | 'always' | 'click' (alias de selected) -->`;

  readonly tsActivacion = `// activation: 'selected' | 'hover' | 'always' | 'click'
// [(active)] permite controlar la selección desde fuera
readonly activo = signal(false);`;
}
