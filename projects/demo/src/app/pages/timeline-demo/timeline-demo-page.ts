import { Component } from '@angular/core';
import { SiremTimeline, type SiremTimelineItem } from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

@Component({
  selector: 'app-timeline-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremTimeline],
  template: `
    <app-demo-page-layout
      title="Timeline"
      category="Datos"
      subtitle="sirem-timeline — variantes vertical, alterna, horizontal, compacta y tarjetas, con iconos, badges y tonos."
    >
      <app-demo-variant-card
        title="Vertical (por defecto)"
        description="Línea vertical a la izquierda con puntos por tono. Admite icono dentro del punto y badge de estado."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <sirem-timeline [items]="base" />
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Compacta"
        description="variant='compact' reduce puntos, separación y tipografía para historiales densos."
        [htmlCode]="hCompact"
        [tsCode]="t1"
      >
        <sirem-timeline variant="compact" [items]="tonos" />
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Tarjetas con iconos y badges"
        description="variant='cards' coloca cada hito en una superficie propia. icon va dentro del punto y badge/badgeTone añaden estado."
        [htmlCode]="hCards"
        [tsCode]="tCards"
      >
        <sirem-timeline variant="cards" [items]="conIconos" ariaLabel="Historial de atención" />
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Alterna (izquierda / derecha)"
        description="variant='alternating' usa una línea central y alterna los hitos a ambos lados; en móvil se colapsa a vertical."
        [htmlCode]="hAlternating"
        [tsCode]="t2"
      >
        <div class="w-full max-w-2xl">
          <sirem-timeline variant="alternating" [items]="conIconos" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Horizontal (pasos)"
        description="variant='horizontal' muestra los hitos en fila como pasos; si no caben, el carril hace scroll horizontal."
        [htmlCode]="hHorizontal"
        [tsCode]="t3"
      >
        <div class="w-full">
          <sirem-timeline variant="horizontal" [items]="pasos" />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Con tonos semánticos"
        description="tone: info, success, warning, danger, accent o neutral."
        [htmlCode]="h2"
        [tsCode]="t1"
      >
        <sirem-timeline [items]="tonos" />
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Vacía"
        description="Sin items muestra un estado neutro y oculta la línea."
        [htmlCode]="h3"
        [tsCode]="t1"
      >
        <sirem-timeline [items]="[]" />
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class TimelineDemoPage {
  readonly base: SiremTimelineItem[] = [
    { title: 'Registro creado', description: 'Recepción genera la HC.', time: '08:10', tone: 'info' },
    { title: 'Examen', description: 'Agudeza visual y RX.', time: '08:40' },
    { title: 'Diagnóstico', description: 'Miopía leve, control anual.', time: '09:05', tone: 'success' },
  ];

  readonly tonos: SiremTimelineItem[] = [
    { title: 'Cita confirmada', time: '08:00', tone: 'info' },
    { title: 'Atención completada', time: '09:00', tone: 'success' },
    { title: 'Pago pendiente', time: '10:00', tone: 'warning', badge: 'Por cobrar', badgeTone: 'warning' },
    { title: 'Cita cancelada', time: '11:00', tone: 'danger', badge: 'Cancelada', badgeTone: 'danger' },
  ];

  readonly conIconos: SiremTimelineItem[] = [
    {
      title: 'Solicitud recibida',
      description: 'Radicado #HC-2045 creado por recepción.',
      time: '08:10',
      tone: 'info',
      icon: 'fi fi-rr-document',
      badge: 'Nuevo',
      badgeTone: 'info',
    },
    {
      title: 'Valoración médica',
      description: 'Optometría completa y fórmula actualizada.',
      time: '08:40',
      tone: 'success',
      icon: 'fi fi-rr-stethoscope',
      badge: 'Completado',
      badgeTone: 'success',
    },
    {
      title: 'Autorización pendiente',
      description: 'Aseguradora revisa la orden de lentes.',
      time: '09:15',
      tone: 'warning',
      icon: 'fi fi-rr-time-check',
      badge: 'En revisión',
      badgeTone: 'warning',
    },
    {
      title: 'Entrega programada',
      description: 'Montaje listo para recoger en sede.',
      time: '11:00',
      tone: 'accent',
      icon: 'fi fi-rr-box',
      badge: 'Listo',
      badgeTone: 'accent',
    },
  ];

  readonly pasos: SiremTimelineItem[] = [
    { title: 'Recepción', time: '08:00', tone: 'success', icon: 'fi fi-rr-check' },
    { title: 'Toma de muestra', time: '08:20', tone: 'success', icon: 'fi fi-rr-check' },
    { title: 'Procesamiento', time: '09:10', tone: 'info', icon: 'fi fi-rr-flask' },
    { title: 'Validación', time: '10:00', tone: 'warning', icon: 'fi fi-rr-time-check' },
    { title: 'Resultados', time: '10:30', tone: 'neutral', icon: 'fi fi-rr-document' },
  ];

  readonly h1 = '<sirem-timeline [items]="base" />';
  readonly h2 = '<sirem-timeline [items]="tonos" />';
  readonly h3 = '<sirem-timeline [items]="[]" />';
  readonly hCompact = '<sirem-timeline variant="compact" [items]="tonos" />';
  readonly hCards =
    '<sirem-timeline variant="cards" [items]="conIconos" ariaLabel="Historial de atención" />';
  readonly hAlternating = '<sirem-timeline variant="alternating" [items]="conIconos" />';
  readonly hHorizontal = '<sirem-timeline variant="horizontal" [items]="pasos" />';

  readonly t1 = `import { SiremTimeline, SiremTimelineItem } from '@deorta-dev/ng-sirem-ui';

readonly base: SiremTimelineItem[] = [
  { title: 'Registro creado', description: 'Recepción genera la HC.', time: '08:10', tone: 'info' },
  { title: 'Examen', description: 'Agudeza visual y RX.', time: '08:40' },
  { title: 'Diagnóstico', description: 'Miopía leve, control anual.', time: '09:05', tone: 'success' },
];`;

  readonly t2 = `// variant: 'vertical' (defecto) | 'alternating' | 'horizontal' | 'compact' | 'cards'
// ariaLabel asigna un nombre accesible a la lista de hitos.`;

  readonly tCards = `readonly conIconos: SiremTimelineItem[] = [
  {
    title: 'Solicitud recibida',
    description: 'Radicado #HC-2045 creado por recepción.',
    time: '08:10',
    tone: 'info',
    icon: 'fi fi-rr-document',
    badge: 'Nuevo',
    badgeTone: 'info',
  },
  {
    title: 'Valoración médica',
    description: 'Optometría completa y fórmula actualizada.',
    time: '08:40',
    tone: 'success',
    icon: 'fi fi-rr-stethoscope',
    badge: 'Completado',
    badgeTone: 'success',
  },
];`;

  readonly t3 = `readonly pasos: SiremTimelineItem[] = [
  { title: 'Recepción', time: '08:00', tone: 'success', icon: 'fi fi-rr-check' },
  { title: 'Toma de muestra', time: '08:20', tone: 'success', icon: 'fi fi-rr-check' },
  { title: 'Procesamiento', time: '09:10', tone: 'info', icon: 'fi fi-rr-flask' },
  { title: 'Validación', time: '10:00', tone: 'warning', icon: 'fi fi-rr-time-check' },
];`;
}
