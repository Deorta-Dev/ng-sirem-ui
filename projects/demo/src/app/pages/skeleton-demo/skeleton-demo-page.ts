import { Component } from '@angular/core';
import { SiremSkeleton } from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

@Component({
  selector: 'app-skeleton-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremSkeleton],
  template: `
    <app-demo-page-layout
      title="Skeleton"
      category="Feedback"
      subtitle="sirem-skeleton — esqueletos de carga con shimmer o pulso para texto, títulos, formas y tarjetas."
    >
      <app-demo-variant-card
        title="Texto y título"
        description="variant='text' dibuja varias líneas (la última más corta); variant='title' dibuja una barra de título."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <div class="flex w-full max-w-sm flex-col gap-5">
          <sirem-skeleton variant="title" />
          <sirem-skeleton [lines]="4" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Formas: rectángulo y círculo"
        description="variant='rect' y variant='circle' aceptan width, height y radius personalizados."
        [htmlCode]="h2"
        [tsCode]="t2"
      >
        <div class="flex w-full max-w-md flex-wrap items-center gap-4">
          <sirem-skeleton variant="circle" width="3.5rem" height="3.5rem" />
          <sirem-skeleton variant="circle" width="2rem" height="2rem" decorative />
          <sirem-skeleton variant="rect" width="100%" height="6rem" />
          <sirem-skeleton variant="rect" width="8rem" height="2.5rem" radius="999px" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Tarjetas de carga"
        description="variant='card' combina avatar circular opcional ([avatar]='false' lo oculta) y líneas de texto."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <div class="grid w-full gap-3 sm:grid-cols-2">
          <sirem-skeleton variant="card" [lines]="2" />
          <sirem-skeleton variant="card" [lines]="3" animation="pulse" />
          <sirem-skeleton variant="card" [lines]="2" [avatar]="false" />
          <sirem-skeleton variant="card" [lines]="3" animation="shimmer" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Animaciones"
        description="animation: shimmer (brillo deslizante), pulse (latido suave) o none. Respeta prefers-reduced-motion."
        [htmlCode]="h4"
        [tsCode]="t4"
      >
        <div class="grid w-full gap-4 sm:grid-cols-3">
          <div class="flex flex-col gap-2">
            <span class="text-xs font-medium text-slate-500">shimmer</span>
            <sirem-skeleton [lines]="3" animation="shimmer" decorative />
          </div>
          <div class="flex flex-col gap-2">
            <span class="text-xs font-medium text-slate-500">pulse</span>
            <sirem-skeleton [lines]="3" animation="pulse" decorative />
          </div>
          <div class="flex flex-col gap-2">
            <span class="text-xs font-medium text-slate-500">none</span>
            <sirem-skeleton [lines]="3" animation="none" decorative />
          </div>
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class SkeletonDemoPage {
  readonly h1 = `<sirem-skeleton variant="title" />
<sirem-skeleton [lines]="4" />`;

  readonly t1 = `import { SiremSkeleton } from '@deorta-dev/ng-sirem-ui';

// variant: 'text' (defecto) | 'title' | 'rect' | 'circle' | 'card'
// lines: número de líneas para text y card (por defecto 3).`;

  readonly h2 = `<sirem-skeleton variant="circle" width="3.5rem" height="3.5rem" />
<sirem-skeleton variant="rect" width="100%" height="6rem" />
<sirem-skeleton variant="rect" width="8rem" height="2.5rem" radius="999px" />`;

  readonly t2 = `// width, height y radius aceptan cualquier unidad CSS.
// decorative oculta la semántica de estado (role=status).`;

  readonly h3 = `<sirem-skeleton variant="card" [lines]="2" />
<sirem-skeleton variant="card" [lines]="3" animation="pulse" />
<sirem-skeleton variant="card" [lines]="2" [avatar]="false" />`;

  readonly t3 = `// animation: 'shimmer' | 'pulse' | 'none'
// avatar: true por defecto en variant='card'.`;

  readonly h4 = `<sirem-skeleton [lines]="3" animation="shimmer" />
<sirem-skeleton [lines]="3" animation="pulse" />
<sirem-skeleton [lines]="3" animation="none" />`;

  readonly t4 = `// Los esqueletos anuncian role="status" con "Cargando…" (i18n common.loading)
// salvo que uses decorative.
// label permite personalizar el texto accesible.`;
}
