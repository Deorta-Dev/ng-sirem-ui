import { Component } from '@angular/core';
import { SiremSpinner } from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

@Component({
  selector: 'app-spinner-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremSpinner],
  template: `
    <app-demo-page-layout
      title="Spinner"
      category="Feedback"
      subtitle="sirem-spinner — indicadores de carga con variantes ring, dots, bars y pulse, tamaños, tonos y etiqueta opcional."
    >
      <app-demo-variant-card
        title="Variantes"
        description="variant: ring (anillo), dots (puntos), bars (barras) y pulse (punto pulsante)."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <div class="flex flex-wrap items-center gap-6">
          <sirem-spinner label="Ring" />
          <sirem-spinner variant="dots" label="Dots" />
          <sirem-spinner variant="bars" label="Bars" />
          <sirem-spinner variant="pulse" label="Pulse" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Tamaños"
        description="size: sm, md (defecto) y lg."
        [htmlCode]="h2"
        [tsCode]="t2"
      >
        <div class="flex flex-wrap items-center gap-6">
          <sirem-spinner size="sm" label="Pequeño" />
          <sirem-spinner size="md" label="Mediano" />
          <sirem-spinner size="lg" label="Grande" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Tonos"
        description="tone: default, accent, success, warning y danger para adaptarse al contexto."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <div class="flex flex-wrap items-center gap-6">
          <sirem-spinner label="Default" />
          <sirem-spinner tone="accent" label="Acento" />
          <sirem-spinner tone="success" variant="dots" label="Éxito" />
          <sirem-spinner tone="warning" variant="bars" label="Advertencia" />
          <sirem-spinner tone="danger" variant="pulse" label="Peligro" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Solo indicador o con etiqueta"
        description="Sin label se anuncia «Cargando…» mediante role=status y aria-label. Con label se muestra al lado y forma parte del estado."
        [htmlCode]="h4"
        [tsCode]="t4"
      >
        <div class="flex flex-wrap items-center gap-6">
          <sirem-spinner />
          <sirem-spinner variant="dots" />
          <sirem-spinner variant="bars" />
          <sirem-spinner variant="pulse" />
          <sirem-spinner size="lg" label="Cargando historial del paciente…" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Estado de carga en una superficie"
        description="Combinación típica para paneles, tarjetas o listados mientras se resuelve una petición."
        [htmlCode]="h5"
        [tsCode]="t5"
      >
        <div class="flex w-full max-w-sm items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-900">
          <sirem-spinner size="lg" tone="accent" label="Cargando datos…" />
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class SpinnerDemoPage {
  readonly h1 = `<sirem-spinner label="Ring" />
<sirem-spinner variant="dots" label="Dots" />
<sirem-spinner variant="bars" label="Bars" />
<sirem-spinner variant="pulse" label="Pulse" />`;

  readonly t1 = `import { SiremSpinner } from '@deorta-dev/ng-sirem-ui';

// variant: 'ring' (defecto) | 'dots' | 'bars' | 'pulse'`;

  readonly h2 = `<sirem-spinner size="sm" label="Pequeño" />
<sirem-spinner size="md" label="Mediano" />
<sirem-spinner size="lg" label="Grande" />`;

  readonly t2 = `// size: 'sm' | 'md' | 'lg'`;

  readonly h3 = `<sirem-spinner label="Default" />
<sirem-spinner tone="accent" label="Acento" />
<sirem-spinner tone="success" variant="dots" label="Éxito" />
<sirem-spinner tone="warning" variant="bars" label="Advertencia" />
<sirem-spinner tone="danger" variant="pulse" label="Peligro" />`;

  readonly t3 = `// tone: 'default' | 'accent' | 'success' | 'warning' | 'danger'`;

  readonly h4 = `<sirem-spinner />
<sirem-spinner variant="dots" />
<sirem-spinner variant="bars" />
<sirem-spinner variant="pulse" />
<sirem-spinner size="lg" label="Cargando historial del paciente…" />`;

  readonly t4 = `// Sin label usa el texto i18n common.loading como aria-label.
// Con label visible, el texto forma parte del contenido accesible.`;

  readonly h5 = `<div class="panel">
  <sirem-spinner size="lg" tone="accent" label="Cargando datos…" />
</div>`;

  readonly t5 = `// role="status" para anunciar la carga a lectores de pantalla.`;
}
