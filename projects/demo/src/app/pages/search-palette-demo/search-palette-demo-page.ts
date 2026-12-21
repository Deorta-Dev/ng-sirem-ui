import { Component, computed, signal } from '@angular/core';
import {
  SiremButton,
  SiremSearchPalette,
  type SiremPaletteActionButton,
  type SiremPaletteActionEvent,
  type SiremPaletteBadgeActionEvent,
  type SiremPaletteCloseOnSelect,
  type SiremPaletteItem,
  type SiremPaletteMessage,
  type SiremPaletteSubItem,
  type SiremPaletteBadge,
  type SiremPaletteBadgePosition,
} from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';

@Component({
  selector: 'app-search-palette-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremSearchPalette, SiremButton],
  template: `
    <app-demo-page-layout
      title="Search Palette"
      category="Navegación"
      subtitle="sirem-search-palette — paleta Ctrl+K con iconos, descripciones y sub-elementos configurables."
    >
      <app-demo-variant-card
        title="Cerrada / Abierta"
        description="Control con open en doble vía."
        [htmlCode]="h1"
        [tsCode]="t"
      >
        <sirem-button size="sm" (pressed)="abierta.set(true)">Abrir (Ctrl+K)</sirem-button>
        <sirem-search-palette [items]="items" [(open)]="abierta" (selected)="sel.set($event.label)" />
        <span class="text-sm text-slate-600">Seleccionado: {{ sel() }}</span>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Con grupos"
        description="Agrupa por módulo con hint."
        [htmlCode]="h2"
        [tsCode]="t"
      >
        <sirem-search-palette [items]="grupos" [(open)]="gAbierta" placeholder="Buscar…" />
        <sirem-button size="sm" variant="secondary" (pressed)="gAbierta.set(true)">Ver grupos</sirem-button>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Título, Badges y Auditoría de Teclas"
        description="Paleta configurada con isla superior de título, badges dinámicos con ubicación y salida de teclas presionadas/sueltas junto al query."
        [htmlCode]="h4"
        [tsCode]="t4"
      >
        <div class="flex flex-col gap-2">
          <div class="flex gap-2 items-center flex-wrap">
            <sirem-button size="sm" (pressed)="customAbierta.set(true)">Abrir Paleta Avanzada</sirem-button>
            <div class="flex items-center gap-1 text-xs">
              <span>Posición badges:</span>
              <select class="border rounded p-1" [value]="badgePos()" (change)="badgePos.set($any($event.target).value)">
                <option value="above-title">Encima del título</option>
                <option value="above-input">Encima del buscador</option>
                <option value="below-input">Debajo del buscador</option>
              </select>
            </div>
          </div>
          <sirem-search-palette
            [items]="items"
            [(open)]="customAbierta"
            [title]="'Centro de Control SIREM'"
            [badges]="sampleBadges"
            [badgePosition]="badgePos()"
            (keyAction)="onKeyAction($event)"
          />
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Última tecla: <b>{{ lastKeyInfo() || 'Ninguna tecla registrada' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Iconos, descripción y sub-ítems horizontales (gestos ← y →)"
        description="Cada ítem configura sus propios iconos, descripción y sub-ítems. Cuando la disposición es horizontal, las flechas hacia los lados (← / →) mueven la selección entre sub-ítems."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <div class="flex flex-col gap-2">
          <sirem-button size="sm" (pressed)="avanzadaAbierta.set(true)">
            Abrir paleta con sub-ítems
          </sirem-button>
          <sirem-search-palette
            [items]="avanzados"
            [(open)]="avanzadaAbierta"
            placeholder="Buscar pacientes, cirugías o facturas…"
            (selected)="onSelected($event)"
            (subItemSelected)="onSubSelected($event)"
          />
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Última acción: <b>{{ log() || 'Abre la paleta y usa las flechas arriba/abajo y laterales' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Badges con botones de acción (0 a 3)"
        description="Cada badge admite acciones opcionales al lado: una, varias o ninguna (máximo 3). Al pulsar una acción se emite badgeActionPressed sin cerrar la paleta."
        [htmlCode]="hBadgeActions"
        [tsCode]="tBadgeActions"
      >
        <div class="flex flex-col gap-2">
          <sirem-button size="sm" (pressed)="badgesAccionesAbierta.set(true)">
            Abrir paleta con badges accionables
          </sirem-button>
          <sirem-search-palette
            [items]="items"
            [(open)]="badgesAccionesAbierta"
            [title]="'Acciones de badges'"
            [badges]="actionBadges"
            badgePosition="below-input"
            (badgeActionPressed)="onBadgeAction($event)"
          />
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Última acción de badge: <b>{{ badgeActionLog() || '—' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Descripción y mensajes bajo el buscador"
        description="description muestra una línea de ayuda; messages acepta textos simples u objetos con variante e icono para avisos informativos, de éxito, advertencia o peligro."
        [htmlCode]="hMessages"
        [tsCode]="tMessages"
      >
        <div class="flex flex-col gap-2">
          <sirem-button size="sm" variant="secondary" (pressed)="mensajesAbierta.set(true)">
            Abrir paleta con mensajes
          </sirem-button>
          <sirem-search-palette
            [items]="items"
            [(open)]="mensajesAbierta"
            description="Busca pacientes, facturas o acciones del sistema."
            [messages]="paletteMessages"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Botón de acción multipropósito (opcional)"
        description="actionButton habilita un botón personalizable junto al buscador (texto, icono, variante y estado deshabilitado). Si se omite o es null, no se muestra. actionPressed recibe el query actual y los resultados filtrados para aplicar, buscar o ejecutar cualquier acción."
        [htmlCode]="hActionButton"
        [tsCode]="tActionButton"
      >
        <div class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-3">
            <sirem-button size="sm" (pressed)="accionAbierta.set(true)">Abrir paleta</sirem-button>
            <label class="flex items-center gap-1 text-xs">
              <input
                type="checkbox"
                [checked]="accionVisible()"
                (change)="accionVisible.set($any($event.target).checked)"
              />
              Mostrar botón
            </label>
            <label class="flex items-center gap-1 text-xs">
              <input
                type="checkbox"
                [checked]="accionDisabled()"
                (change)="accionDisabled.set($any($event.target).checked)"
              />
              Deshabilitar botón
            </label>
            <label class="flex items-center gap-1 text-xs">
              <span>Acción:</span>
              <select
                class="rounded border p-1"
                [value]="accionPreset()"
                (change)="accionPreset.set($any($event.target).value)"
              >
                <option value="apply">Aplicar</option>
                <option value="search">Buscar</option>
                <option value="export">Exportar</option>
              </select>
            </label>
          </div>
          <sirem-search-palette
            [items]="items"
            [(open)]="accionAbierta"
            [actionButton]="actionButtonConfig()"
            (actionPressed)="onActionPressed($event)"
          />
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Botón: <b>{{ actionButtonState() }}</b> · Última acción: <b>{{ actionLog() || '—' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Mantener abierta o cerrar según el contenido"
        description="closeOnSelect acepta un booleano o una función (item, subItem?) => boolean. Los ítems con data.keepOpen se ejecutan sin cerrar; Enter y clic respetan la misma regla."
        [htmlCode]="hCloseRule"
        [tsCode]="tCloseRule"
      >
        <div class="flex flex-col gap-2">
          <sirem-button size="sm" (pressed)="reglaAbierta.set(true)">
            Abrir paleta con regla por contenido
          </sirem-button>
          <sirem-search-palette
            [items]="reglaItems"
            [(open)]="reglaAbierta"
            [closeOnSelect]="reglaCierre"
            (selected)="onReglaSelect($event)"
          />
          <p class="text-xs text-slate-600 dark:text-zinc-400">
            Último resultado: <b>{{ reglaLog() || '—' }}</b> · Paleta:
            <b>{{ reglaAbierta() ? 'abierta' : 'cerrada' }}</b>
          </p>
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class SearchPaletteDemoPage {
  readonly abierta = signal(false);
  readonly gAbierta = signal(false);
  readonly customAbierta = signal(false);
  readonly avanzadaAbierta = signal(false);
  readonly badgesAccionesAbierta = signal(false);
  readonly mensajesAbierta = signal(false);
  readonly accionAbierta = signal(false);
  readonly accionVisible = signal(true);
  readonly accionDisabled = signal(false);
  readonly accionPreset = signal<'apply' | 'search' | 'export'>('apply');
  readonly reglaAbierta = signal(false);
  readonly sel = signal('');
  readonly log = signal('');
  readonly lastKeyInfo = signal('');
  readonly badgeActionLog = signal('');
  readonly actionLog = signal('');
  readonly reglaLog = signal('');
  readonly badgePos = signal<SiremPaletteBadgePosition>('above-input');

  readonly actionButtonConfig = computed<SiremPaletteActionButton | null>(() => {
    if (!this.accionVisible()) return null;
    const preset = this.accionPreset();
    const base: SiremPaletteActionButton =
      preset === 'apply'
        ? { label: 'Aplicar', icon: 'fi fi-rr-check', variant: 'primary' }
        : preset === 'search'
          ? { label: 'Buscar', icon: 'fi fi-rr-search', variant: 'secondary' }
          : { label: 'Exportar', icon: 'fi fi-rr-download', variant: 'ghost' };
    return { ...base, disabled: this.accionDisabled() };
  });

  readonly actionButtonState = computed(() => {
    if (!this.accionVisible()) return 'oculto';
    return this.accionDisabled() ? 'visible y deshabilitado' : 'visible y habilitado';
  });

  readonly items = [{ label: 'María Torres' }, { label: 'FAC-1042' }, { label: 'Agenda hoy' }];

  readonly grupos = [
    { label: 'María Torres', group: 'Pacientes', hint: 'HC-001' },
    { label: 'FAC-1042', group: 'Facturas', hint: '$250.000' },
  ];

  readonly sampleBadges: SiremPaletteBadge[] = [
    { label: 'Sede Central', variant: 'primary', icon: 'fi fi-rr-building' },
    { label: 'Online', variant: 'success', icon: 'fi fi-rr-check' },
    { label: 'Prioridad Alta', variant: 'danger' },
  ];

  readonly actionBadges: SiremPaletteBadge[] = [
    {
      label: 'Sede Central',
      variant: 'primary',
      icon: 'fi fi-rr-building',
      actions: [
        { label: 'Editar sede', icon: 'fi fi-rr-pencil' },
        { label: 'Ocultar sede', icon: 'fi fi-rr-eye-crossed' },
        { label: 'Eliminar sede', icon: 'fi fi-rr-trash' },
      ],
    },
    {
      label: 'Online',
      variant: 'success',
      icon: 'fi fi-rr-check',
      actions: [{ label: 'Desconectar', icon: 'fi fi-rr-power' }],
    },
    { label: 'Prioridad Alta', variant: 'danger' },
  ];

  readonly paletteMessages: Array<string | SiremPaletteMessage> = [
    {
      text: 'Los resultados se filtran mientras escribes.',
      variant: 'info',
      icon: 'fi fi-rr-info',
    },
    {
      text: 'Hay 2 facturas pendientes de sincronizar.',
      variant: 'warning',
      icon: 'fi fi-rr-triangle-warning',
    },
    'Puedes navegar con ↑ ↓ y confirmar con Enter.',
  ];

  readonly reglaItems: SiremPaletteItem[] = [
    {
      label: 'Filtrar: Pendientes',
      group: 'Filtros',
      icon: 'fi fi-rr-filter',
      description: 'Mantiene la paleta abierta para seguir filtrando',
      data: { keepOpen: true },
    },
    {
      label: 'Copiar ID HC-2045',
      group: 'Acciones',
      icon: 'fi fi-rr-copy',
      description: 'También mantiene la paleta abierta',
      data: { keepOpen: true },
    },
    {
      label: 'Abrir paciente Ana Gómez',
      group: 'Pacientes',
      icon: 'fi fi-rr-user',
      description: 'Cierra la paleta al abrir',
    },
  ];

  readonly reglaCierre: SiremPaletteCloseOnSelect = (item: SiremPaletteItem) =>
    !(item.data as { keepOpen?: boolean } | undefined)?.keepOpen;

  readonly avanzados: SiremPaletteItem[] = [
    {
      label: 'Ana María Gómez',
      icon: 'fi fi-rr-user',
      group: 'Pacientes',
      hint: 'HC-2045',
      description: 'Historia clínica activa · Control post-quirúrgico pendiente',
      subItemsLayout: 'horizontal',
      subItems: [
        { label: 'Ver HC', icon: 'fi fi-rr-eye' },
        { label: 'Nueva Cita', icon: 'fi fi-rr-calendar-plus' },
        { label: 'Facturar', icon: 'fi fi-rr-receipt' },
      ],
    },
    {
      label: 'Factura Electrónica FE-892',
      icon: 'fi fi-rr-document-signed',
      group: 'Facturación',
      hint: '$ 1.450.000',
      description: 'Emitida para Clínica Los Andes · DIAN Aceptada',
      subItemsLayout: 'horizontal',
      subItems: [
        { label: 'Descargar PDF', icon: 'fi fi-rr-download' },
        { label: 'Ver XML', icon: 'fi fi-rr-file-code' },
        { label: 'Reenviar', icon: 'fi fi-rr-envelope' },
      ],
    },
    {
      label: 'Cirugía Refractiva PRK',
      icon: 'fi fi-rr-stethoscope',
      group: 'Procedimientos',
      description: 'Protocolo de intervención corneal bilateral',
      subItemsLayout: 'vertical',
      subItems: [
        { label: 'Paso 1: Consentimiento informado', hint: 'Obligatorio' },
        { label: 'Paso 2: Topografía corneal', hint: 'Revisar' },
        { label: 'Paso 3: Reserva de quirófano', hint: 'Disponible' },
      ],
    },
  ];

  onSelected(item: SiremPaletteItem): void {
    if (item.selectedSubItem) {
      this.log.set(`Sub-ítem seleccionado: "${item.selectedSubItem.label}" de "${item.label}"`);
    } else {
      this.log.set(`Ítem principal seleccionado: "${item.label}"`);
    }
  }

  onSubSelected(ev: { item: SiremPaletteItem; subItem: SiremPaletteSubItem }): void {
    this.log.set(`Sub-ítem elegido: "${ev.subItem.label}" en "${ev.item.label}"`);
  }

  onKeyAction(ev: { action: 'keydown' | 'keyup'; event: KeyboardEvent; query: string }): void {
    this.lastKeyInfo.set(`[${ev.action.toUpperCase()}] Tecla: "${ev.event.key}" | Query: "${ev.query}"`);
  }

  onBadgeAction(ev: SiremPaletteBadgeActionEvent): void {
    this.badgeActionLog.set(
      `${ev.badge.label}: ${ev.action.label} (acción ${ev.actionIndex + 1})`,
    );
  }

  onActionPressed(ev: SiremPaletteActionEvent): void {
    this.actionLog.set(
      `${ev.button.label} · query="${ev.query}" · ${ev.items.length} resultado(s)`,
    );
    this.accionAbierta.set(false);
  }

  onReglaSelect(item: SiremPaletteItem): void {
    const keepOpen = !!(item.data as { keepOpen?: boolean } | undefined)?.keepOpen;
    this.reglaLog.set(`${item.label} · ${keepOpen ? 'sigue abierta' : 'cierra'}`);
  }

  readonly h1 = '<sirem-button size="sm" (pressed)="abierta.set(true)">Abrir (Ctrl+K)</sirem-button>\n<sirem-search-palette [items]="items"\n  [(open)]="abierta" (selected)="sel.set($event.label)" />\n<span class="text-sm text-slate-600">Seleccionado: {{ sel() }}</span>';
  readonly h2 = '<sirem-search-palette [items]="grupos"\n  [(open)]="gAbierta" placeholder="Buscar…" />\n<sirem-button size="sm" variant="secondary" (pressed)="gAbierta.set(true)">Ver grupos</sirem-button>';
  readonly h4 = `<sirem-search-palette
  [items]="items"
  [(open)]="customAbierta"
  [title]="'Centro de Control SIREM'"
  [badges]="sampleBadges"
  [badgePosition]="badgePos()"
  (keyAction)="onKeyAction($event)"
/>`;
  readonly hBadgeActions = `<sirem-search-palette
  [items]="items"
  [(open)]="badgesAbierta"
  [title]="'Acciones de badges'"
  [badges]="actionBadges"
  badgePosition="below-input"
  (badgeActionPressed)="onBadgeAction($event)"
/>`;

  readonly hMessages = `<sirem-search-palette
  [items]="items"
  [(open)]="abierta"
  description="Busca pacientes, facturas o acciones del sistema."
  [messages]="paletteMessages"
/>`;

  readonly h3 = `<sirem-search-palette
  [items]="avanzados"
  [(open)]="abierta"
  (selected)="onSelected($event)"
  (subItemSelected)="onSubSelected($event)"
/>`;

  readonly hCloseRule = `<sirem-search-palette
  [items]="items"
  [(open)]="abierta"
  [closeOnSelect]="reglaCierre"
  (selected)="onSelect($event)"
/>`;

  readonly hActionButton = `<sirem-search-palette
  [items]="items"
  [(open)]="accionAbierta"
  [actionButton]="actionButtonConfig()"
  (actionPressed)="onActionPressed($event)"
/>`;

  readonly tActionButton = `import { computed, signal } from '@angular/core';
import {
  SiremSearchPalette,
  type SiremPaletteActionButton,
  type SiremPaletteActionEvent,
} from '@deorta-dev/ng-sirem-ui';

readonly accionAbierta = signal(false);
readonly accionDisabled = signal(false);
readonly actionButtonConfig = computed<SiremPaletteActionButton | null>(() => ({
  label: 'Aplicar',
  icon: 'fi fi-rr-check',
  variant: 'primary',
  disabled: this.accionDisabled(),
}));

onActionPressed(ev: SiremPaletteActionEvent): void {
  // ev.query y ev.items permiten aplicar filtros, buscar o ejecutar otra acción.
  console.log(ev.button.label, ev.query, ev.items);
  this.accionAbierta.set(false);
}`;

  readonly tBadgeActions = `import { SiremSearchPalette, type SiremPaletteBadge } from '@deorta-dev/ng-sirem-ui';

readonly badges: SiremPaletteBadge[] = [
  {
    label: 'Sede Central',
    variant: 'primary',
    actions: [
      { label: 'Editar sede', icon: 'fi fi-rr-pencil' },
      { label: 'Eliminar sede', icon: 'fi fi-rr-trash' },
    ],
  },
  { label: 'Online', variant: 'success' },
];
// (badgeActionPressed)="onBadgeAction($event)" recibe { badge, action, actionIndex, badgeIndex, event }`;

  readonly tMessages = `import { SiremSearchPalette, type SiremPaletteMessage } from '@deorta-dev/ng-sirem-ui';

readonly messages: Array<string | SiremPaletteMessage> = [
  { text: 'Los resultados se filtran mientras escribes.', variant: 'info', icon: 'fi fi-rr-info' },
  { text: 'Hay 2 facturas pendientes.', variant: 'warning', icon: 'fi fi-rr-triangle-warning' },
  'Puedes navegar con ↑ ↓ y confirmar con Enter.',
];`;

  readonly tCloseRule = `import { SiremSearchPalette, type SiremPaletteCloseOnSelect } from '@deorta-dev/ng-sirem-ui';

// true (defecto) cierra siempre; false mantiene abierta; función decide por contenido.
readonly reglaCierre: SiremPaletteCloseOnSelect = (item, subItem) =>
  !(item.data as { keepOpen?: boolean } | undefined)?.keepOpen;`;

  readonly t = `import { signal } from '@angular/core';
import { SiremSearchPalette, SiremButton } from '@deorta-dev/ng-sirem-ui';

readonly abierta = signal(false);
readonly gAbierta = signal(false);
readonly sel = signal('');
readonly items = [{ label: 'María Torres' }, { label: 'FAC-1042' }, { label: 'Agenda hoy' }];
readonly grupos = [
  { label: 'María Torres', group: 'Pacientes', hint: 'HC-001' },
  { label: 'FAC-1042', group: 'Facturas', hint: '$250.000' },
];`;

  readonly t4 = `readonly sampleBadges: SiremPaletteBadge[] = [
  { label: 'Sede Central', variant: 'primary', icon: 'fi fi-rr-building' },
  { label: 'Online', variant: 'success', icon: 'fi fi-rr-check' },
  { label: 'Prioridad Alta', variant: 'danger' },
];`;

  readonly t3 = `readonly avanzados: SiremPaletteItem[] = [
  {
    label: 'Ana María Gómez',
    icon: 'fi fi-rr-user',
    description: 'Historia clínica activa',
    subItemsLayout: 'horizontal',
    subItems: [
      { label: 'Ver HC', icon: 'fi fi-rr-eye' },
      { label: 'Nueva Cita', icon: 'fi fi-rr-calendar-plus' },
    ],
  },
];`;
}
