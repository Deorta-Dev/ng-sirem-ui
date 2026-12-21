import { Component, signal } from '@angular/core';
import { SiremButton, SiremCountdown } from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

@Component({
  selector: 'app-countdown-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremButton, SiremCountdown],
  template: `
    <app-demo-page-layout
      title="Countdown"
      category="Datos"
      subtitle="sirem-countdown — cuenta regresiva por duración o por fecha/hora objetivo con indicador lineal, circular o solo dígitos."
    >
      <app-demo-variant-card
        title="Por duración con indicador lineal"
        description="duration recibe segundos. La barra lineal se vacía con el tiempo y el contador pasa a estado crítico cuando queda poco."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <div class="flex w-full max-w-sm flex-col gap-3">
          <sirem-countdown
            #cd
            [duration]="180"
            label="Tiempo restante"
            (finished)="onFinished()"
          />
          <div class="flex flex-wrap gap-2">
            <sirem-button size="sm" variant="secondary" (pressed)="cd.toggle()">
              Pausar / Reanudar
            </sirem-button>
            <sirem-button size="sm" variant="ghost" (pressed)="cd.reset()">
              Reiniciar
            </sirem-button>
          </div>
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Cuentas finalizadas: <b>{{ finishedCount() }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Por fecha y hora objetivo"
        description="target acepta Date, timestamp en ms o fecha ISO. El anillo circular muestra el tiempo restante y se vacía hasta agotarse."
        [htmlCode]="h2"
        [tsCode]="t2"
      >
        <div class="flex flex-wrap items-center gap-6">
          <sirem-countdown
            [target]="targetDate"
            indicator="circular"
            size="lg"
            tone="accent"
            format="hh:mm:ss"
            label="Cierre de convocatoria"
          />
          <sirem-countdown
            [target]="targetDate"
            indicator="linear"
            label="Mismo objetivo en barra lineal"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Indicadores lineales, tonos y estado crítico"
        description="tone cambia el color del indicador. criticalThreshold define cuándo se considera que se está acabando (0 desactiva el aviso automático)."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <div class="grid w-full gap-5 sm:grid-cols-2">
          <sirem-countdown [duration]="240" label="Por defecto" />
          <sirem-countdown [duration]="240" tone="accent" label="Acento" />
          <sirem-countdown [duration]="240" tone="success" label="Éxito" />
          <sirem-countdown [duration]="240" tone="warning" label="Advertencia" />
          <sirem-countdown [duration]="240" tone="danger" label="Peligro" />
          <sirem-countdown
            [duration]="60"
            [criticalThreshold]="0.95"
            label="Crítico (se está acabando)"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Indicador circular y tamaños"
        description="indicator='circular' dibuja un anillo SVG que se agota; size admite sm, md y lg."
        [htmlCode]="h4"
        [tsCode]="t4"
      >
        <div class="flex flex-wrap items-end gap-6">
          <sirem-countdown [duration]="120" size="sm" indicator="circular" label="sm" />
          <sirem-countdown [duration]="120" size="md" indicator="circular" label="md" />
          <sirem-countdown
            [duration]="120"
            size="lg"
            indicator="circular"
            tone="warning"
            label="lg"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Solo dígitos (sin indicador)"
        description="indicator='none' muestra únicamente etiqueta y dígitos. format permite forzar mm:ss o hh:mm:ss."
        [htmlCode]="h5"
        [tsCode]="t5"
      >
        <div class="flex flex-wrap items-center gap-8">
          <sirem-countdown [duration]="300" indicator="none" size="sm" label="Sesión" />
          <sirem-countdown [duration]="300" indicator="none" label="Sesión" />
          <sirem-countdown
            [duration]="3661"
            indicator="none"
            size="lg"
            format="hh:mm:ss"
            label="Espera"
          />
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class CountdownDemoPage {
  readonly finishedCount = signal(0);
  readonly targetDate = new Date(Date.now() + 2 * 60 * 60 * 1000 + 45 * 60 * 1000).toISOString();

  onFinished(): void {
    this.finishedCount.update((count) => count + 1);
  }

  readonly h1 = `<sirem-countdown
  [duration]="180"
  label="Tiempo restante"
  (finished)="onFinished()"
/>`;

  readonly t1 = `import { SiremCountdown } from '@deorta-dev/ng-sirem-ui';

// duration en segundos; indicator por defecto es 'linear'.
onFinished(): void {
  console.log('Cuenta agotada');
}`;

  readonly h2 = `<sirem-countdown
  [target]="targetDate"
  indicator="circular"
  size="lg"
  tone="accent"
  format="hh:mm:ss"
  label="Cierre de convocatoria"
/>`;

  readonly t2 = `readonly targetDate = new Date(Date.now() + 2 * 60 * 60 * 1000 + 45 * 60 * 1000).toISOString();
// target acepta Date, timestamp en ms o texto ISO.`;

  readonly h3 = `<sirem-countdown [duration]="240" label="Por defecto" />
<sirem-countdown [duration]="240" tone="accent" label="Acento" />
<sirem-countdown [duration]="240" tone="success" label="Éxito" />
<sirem-countdown [duration]="240" tone="warning" label="Advertencia" />
<sirem-countdown [duration]="240" tone="danger" label="Peligro" />
<sirem-countdown
  [duration]="60"
  [criticalThreshold]="0.95"
  label="Crítico (se está acabando)"
/>`;

  readonly t3 = `// tone: 'default' | 'accent' | 'success' | 'warning' | 'danger'
// criticalThreshold: proporción restante (0-1) que activa el estado crítico.`;

  readonly h4 = `<sirem-countdown [duration]="120" size="sm" indicator="circular" label="sm" />
<sirem-countdown [duration]="120" size="md" indicator="circular" label="md" />
<sirem-countdown [duration]="120" size="lg" indicator="circular" tone="warning" label="lg" />`;

  readonly t4 = `// indicator: 'none' | 'linear' | 'circular'
// size: 'sm' | 'md' | 'lg'`;

  readonly h5 = `<sirem-countdown [duration]="300" indicator="none" size="sm" label="Sesión" />
<sirem-countdown [duration]="3661" indicator="none" size="lg" format="hh:mm:ss" label="Espera" />`;

  readonly t5 = `// format: 'auto' | 'mm:ss' | 'hh:mm:ss'
// Métodos públicos: start(), pause(), toggle(), reset();
// Señales: playing, remainingMs, progress, formatted.`;
}
