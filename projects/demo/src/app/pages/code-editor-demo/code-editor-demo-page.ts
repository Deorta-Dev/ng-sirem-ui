import { Component, signal } from '@angular/core';
import {
  SiremCodeEditor,
  SiremCodeEditorAction,
  SiremCodeEditorContextAction,
  SiremCodeVariable,
} from '@deorta-dev/ng-sirem-ui';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { themeMode } from '../../shared/theme/theme';

@Component({
  selector: 'app-code-editor-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremCodeEditor],
  template: `
    <app-demo-page-layout
      title="Code Editor"
      category="Formularios"
      subtitle="sirem-code-editor — Editor CodeMirror 6 con autocompletado multinivel, overlay explicativo con hover de 2 s, modo Full IDE con sidebars colapsables y menús contextuales."
    >
      <!-- VARIANTE 1: MODO FULL WORKBENCH (IDE COMPLETO) -->
      <app-demo-variant-card
        title="Modo Full (IDE Workbench) con paneles en los bordes"
        description="Layout de editor completo: sidebars izquierdo y derecho colapsables/no colapsables, panel inferior de consola, barra de estado inferior (Ln/Col) y menú contextual al hacer clic derecho."
        [htmlCode]="hFull"
        [tsCode]="tFull"
      >
        <sirem-code-editor
          #ideEditor
          [fullMode]="true"
          language="typescript"
          [(code)]="ideCode"
          [dark]="isDark()"
          [variables]="variablesClinicas"
          [actions]="accionesWorkbench"
          [contextMenuItems]="accionesContextuales"
          sidebarStartTitle="Esquemas / Variables"
          sidebarEndTitle="Inspector de Datos"
          panelBottomTitle="Consola de Salida"
          [sidebarStartWidth]="240"
          [sidebarEndWidth]="250"
          [panelBottomHeight]="140"
        >
          <!-- TARJETAS Y COMPONENTES EN EL SIDEBAR IZQUIERDO -->
          <div sidebarStart class="space-y-3">
            <div class="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs">
              <span class="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2">Variables del Contexto</span>
              <div class="space-y-1.5">
                @for (v of variablesClinicas; track v.name) {
                  <button
                    type="button"
                    class="w-full text-left text-xs flex items-center justify-between p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    (click)="ideEditor.insertVariable(v.name + '.')"
                  >
                    <span class="font-mono font-medium text-emerald-600 dark:text-emerald-400">{{ v.name }}</span>
                    <span class="text-[10px] text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">{{ v.type }}</span>
                  </button>
                }
              </div>
            </div>
            <div class="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs text-xs text-neutral-500">
              💡 Haz clic en una variable para insertarla con su punto de propiedades en el editor.
            </div>
          </div>

          <!-- TARJETAS Y COMPONENTES EN EL SIDEBAR DERECHO -->
          <div sidebarEnd class="space-y-3">
            <div class="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-xs">
              <span class="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2">Propiedades de paciente</span>
              <ul class="text-xs space-y-1 font-mono">
                <li class="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>.nombre</span><span class="text-neutral-400">string</span>
                </li>
                <li class="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>.edad</span><span class="text-neutral-400">number</span>
                </li>
                <li class="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>.genero</span><span class="text-neutral-400">string</span>
                </li>
                <li class="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>.direccion.ciudad</span><span class="text-neutral-400">string</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- PANEL INFERIOR (CONSOLA O SALIDA) -->
          <div panelBottom class="text-xs space-y-1">
            <div class="flex items-center justify-between text-neutral-400 pb-1 border-b border-neutral-200 dark:border-neutral-800 mb-1">
              <span>[Salida de Evaluación en Vivo]</span>
              <button
                type="button"
                class="hover:text-neutral-800 dark:hover:text-neutral-200"
                (click)="consolaOutput.set('Consola limpiada.')"
              >
                Limpiar
              </button>
            </div>
            <p class="font-mono text-emerald-600 dark:text-emerald-400">> {{ consolaOutput() }}</p>
          </div>
        </sirem-code-editor>
      </app-demo-variant-card>

      <!-- VARIANTE 2: PANELES FLOTANTES CON GRADIENTES DIRECCIONALES Y PADDING DINÁMICO -->
      <app-demo-variant-card
        title="Botones flotantes y gradientes de tema (derecha, abajo y arriba)"
        description="Contenedores flotantes transparentes en los bordes con gradientes de fondo basados en el tema (de derecha a izquierda y de abajo a arriba). El padding del editor se sincroniza automáticamente para que el texto nunca quede oculto detrás de ellos."
        [htmlCode]="hFloating"
        [tsCode]="tFloating"
      >
        <sirem-code-editor
          label="Editor con acciones flotantes en bordes"
          language="typescript"
          [(code)]="floatingCode"
          [dark]="isDark()"
          [floatingRightActions]="accionesFlotantesDerecha"
          [floatingBottomActions]="accionesFlotantesAbajo"
          [height]="220"
        />
      </app-demo-variant-card>

      <!-- VARIANTE 3: OVERLAY CON TIPO DE DATO Y HOVER DE 2 SEGUNDOS -->
      <app-demo-variant-card
        title="Sugerencias con tipos y explicación en hover (2 segundos)"
        description="Escribe paciente. o consulta. o mantén el cursor durante 2 segundos sobre cualquier sugerencia del popup para ver el overlay explicativo con su tipo de dato, descripción detallada y ejemplo."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <sirem-code-editor
          label="Fórmula médica / Cálculo interactivo"
          language="typescript"
          [(code)]="ts"
          [dark]="isDark()"
          [variables]="variablesClinicas"
          [actions]="accionesFormula"
          [height]="220"
          hint="Prueba escribiendo: paciente. o consulta. y deja el puntero 2 s sobre la opción."
        />
      </app-demo-variant-card>

      <!-- VARIANTE 4: SIN BORDES EXTERNOS NI REDONDEADO -->
      <app-demo-variant-card
        title="Sin bordes ni redondeado ([rounded]='false' [bordered]='false')"
        description="Editor plano sin radio en las esquinas y sin bordes externos, ideal para incrustar de forma limpia dentro de modales, tarjetas o paneles existentes."
        [htmlCode]="h2"
        [tsCode]="t2"
      >
        <sirem-code-editor
          label="Editor plano incrustado"
          language="javascript"
          [(code)]="scriptCode"
          [rounded]="false"
          [bordered]="false"
          [dark]="isDark()"
          [height]="140"
        />
      </app-demo-variant-card>

      <!-- VARIANTE 5: JSON EN SOLO LECTURA -->
      <app-demo-variant-card
        title="JSON en solo lectura con acciones"
        description="Para inspeccionar respuestas o payloads, con botón integrado de copiado."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <sirem-code-editor
          label="Payload JSON"
          language="json"
          [(code)]="payload"
          [dark]="isDark()"
          [readonly]="true"
          [actions]="accionesJson"
          [height]="160"
        />
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class CodeEditorDemoPage {
  readonly ideCode = signal(
    '// Haz clic derecho para ver el menú contextual o escribe paciente.\nfunction evaluarPaciente() {\n  const esRiesgo = paciente.edad > 60;\n  const ciudad = paciente.direccion.ciudad;\n  return {\n    diagnostico: "H52.1 Miopía",\n    prioridad: esRiesgo ? "Alta" : "Normal"\n  };\n}',
  );

  readonly ts = signal(
    '// Escribe paciente. o consulta. y mantén el puntero 2 s encima:\nconst nombre = paciente.nombre;\nconst ciudad = paciente.direccion.ciudad;\n\nfunction calcularRiesgo() {\n  return paciente.edad > 60 ? "Alto" : "Normal";\n}',
  );

  readonly scriptCode = signal('console.log("Editor sin barra superior");\nreturn true;');
  readonly floatingCode = signal(
    '// Haz scroll hacia el final para comprobar que el código\n// nunca queda oculto debajo del panel inferior o derecho.\n\nfunction procesarReceta() {\n  const item = {\n    medicamento: "Amoxicilina 500mg",\n    dosis: "Cada 8 horas",\n    duracionDias: 7\n  };\n  console.log("Receta procesada:", item);\n  return item;\n}\n\n// Fin del script — el padding inferior y derecho protegen este texto.',
  );
  readonly payload = signal(
    '{\n  "paciente": "María Torres",\n  "edad": 34,\n  "estado": "activa",\n  "diagnostico": "H52.1 Miopía"\n}',
  );

  readonly consolaOutput = signal('Listo: 0 errores sintácticos detectados. Contexto paciente cargado.');

  /** Variables con tipos y comentarios explicativos para el hover de 2 segundos */
  readonly variablesClinicas: SiremCodeVariable[] = [
    {
      name: 'paciente',
      type: 'Paciente',
      detail: 'Objeto de registro clínico',
      description: 'Entidad principal del paciente activo con historial y datos sociodemográficos.',
      example: 'const id = paciente.nombre;',
      properties: [
        {
          name: 'nombre',
          type: 'string',
          detail: 'Texto completo',
          description: 'Nombres y apellidos completos del paciente.',
          example: '"María Torres"',
        },
        {
          name: 'edad',
          type: 'number',
          detail: 'Entero positivo',
          description: 'Edad cronológica calculada a la fecha de la consulta.',
          example: '34',
        },
        {
          name: 'genero',
          type: 'string',
          detail: '"F" | "M" | "Otro"',
          description: 'Género biológico registrado en la historia clínica.',
          example: '"F"',
        },
        {
          name: 'direccion',
          type: 'Direccion',
          detail: 'Objeto geográfico',
          description: 'Ubicación física y datos de residencia del paciente.',
          properties: [
            { name: 'calle', type: 'string', detail: 'Vía principal', description: 'Dirección física completa' },
            { name: 'ciudad', type: 'string', detail: 'Municipio', description: 'Ciudad o municipio de residencia' },
            { name: 'codigoPostal', type: 'string', detail: 'Código postal', description: 'Código postal de 6 dígitos' },
          ],
        },
      ],
    },
    {
      name: 'consulta',
      type: 'Consulta',
      detail: 'Acto médico en curso',
      description: 'Metadatos del encuentro médico, fecha, profesional asignado y motivo.',
      example: 'if (consulta.esUrgencia) { ... }',
      properties: [
        { name: 'motivo', type: 'string', detail: 'Texto descriptivo', description: 'Causa manifestada por el paciente' },
        { name: 'fecha', type: 'string', detail: 'ISO-8601', description: 'Timestamp de inicio de la sesión' },
        { name: 'esUrgencia', type: 'boolean', detail: 'Indicador booleano', description: 'True si es triage prioritario' },
      ],
    },
  ];

  /** Acciones configurables para la barra del modo Workbench */
  readonly accionesWorkbench: SiremCodeEditorAction[] = [
    {
      id: 'run',
      label: 'Ejecutar',
      icon: 'fi-rr-play',
      title: 'Evaluar código y volcar a la consola',
      handler: (editor) => {
        this.consolaOutput.set(`Ejecución exitosa a las ${new Date().toLocaleTimeString()} — Longitud: ${editor.code().length} caracteres`);
      },
    },
    {
      id: 'format',
      label: 'Formatear',
      icon: 'fi-rr-align-left',
      title: 'Ordenar código',
      handler: (editor) => editor.focus(),
    },
    {
      id: 'copy-wb',
      label: 'Copiar',
      icon: 'fi-rr-copy',
      title: 'Copiar al portapapeles',
      handler: (editor) => navigator.clipboard?.writeText(editor.code()),
    },
  ];

  /** Menú contextual personalizado al hacer clic derecho */
  readonly accionesContextuales: SiremCodeEditorContextAction[] = [
    {
      id: 'ctx-suggest',
      label: 'Sugerencias de variables',
      icon: 'fi-rr-magic-wand',
      shortcut: 'Ctrl+Espacio',
      handler: (ed) => ed.triggerSuggestions(),
    },
    {
      id: 'sep1',
      label: '',
      separator: true,
    },
    {
      id: 'ctx-eval',
      label: 'Evaluar expresión',
      icon: 'fi-rr-play',
      shortcut: 'F5',
      handler: (ed) => {
        this.consolaOutput.set(`Evaluado desde menú contextual: ${ed.code().slice(0, 40)}...`);
      },
    },
    {
      id: 'ctx-select-all',
      label: 'Seleccionar todo',
      icon: 'fi-rr-cursor-text',
      shortcut: 'Ctrl+A',
      handler: (ed) => ed.selectAll(),
    },
    {
      id: 'ctx-copy',
      label: 'Copiar código',
      icon: 'fi-rr-copy',
      shortcut: 'Ctrl+C',
      handler: (ed) => navigator.clipboard?.writeText(ed.code()),
    },
  ];

  /** Acciones para la variante simple */
  readonly accionesFlotantesDerecha: SiremCodeEditorAction[] = [
    {
      id: 'f-save',
      icon: 'fi-rr-disk',
      title: 'Guardar cambios',
      ariaLabel: 'Guardar cambios',
      handler: (ed) => alert('Guardado: ' + ed.code().length + ' caracteres'),
    },
    {
      id: 'f-copy',
      icon: 'fi-rr-copy',
      title: 'Copiar código',
      ariaLabel: 'Copiar código',
      handler: (ed) => navigator.clipboard?.writeText(ed.code()),
    },
    {
      id: 'f-expand',
      icon: 'fi-rr-expand',
      title: 'Maximizar',
      ariaLabel: 'Maximizar',
      handler: () => {},
    },
  ];

  readonly accionesFlotantesAbajo: SiremCodeEditorAction[] = [
    {
      id: 'f-run',
      label: 'Ejecutar',
      icon: 'fi-rr-play',
      title: 'Ejecutar receta',
      handler: (ed) => ed.focus(),
    },
    {
      id: 'f-format',
      label: 'Formatear',
      icon: 'fi-rr-align-left',
      title: 'Formatear código',
      handler: (ed) => ed.focus(),
    },
    {
      id: 'f-clean',
      label: 'Limpiar',
      icon: 'fi-rr-trash',
      title: 'Limpiar',
      handler: (ed) => ed.clear(),
    },
  ];

  readonly accionesFormula: SiremCodeEditorAction[] = [
    {
      id: 'suggest',
      label: 'Sugerir',
      icon: 'fi-rr-magic-wand',
      title: 'Abrir overlay de autocompletado',
      handler: (editor) => editor.triggerSuggestions(),
    },
    {
      id: 'insert-paciente',
      label: '+ paciente',
      icon: 'fi-rr-add',
      title: 'Insertar variable paciente',
      handler: (editor) => editor.insertVariable('paciente.'),
    },
    {
      id: 'clear',
      label: 'Limpiar',
      icon: 'fi-rr-trash',
      title: 'Vaciar código',
      handler: (editor) => editor.clear(),
    },
  ];

  readonly accionesJson: SiremCodeEditorAction[] = [
    {
      id: 'copy',
      label: 'Copiar JSON',
      icon: 'fi-rr-copy',
      title: 'Copiar al portapapeles',
      handler: (editor) => navigator.clipboard?.writeText(editor.code()),
    },
  ];

  isDark(): boolean {
    return themeMode() === 'dark';
  }

  readonly hFull = `<sirem-code-editor
  #ideEditor
  [fullMode]="true"
  language="typescript"
  [(code)]="ideCode"
  [dark]="isDark()"
  [variables]="variablesClinicas"
  [actions]="accionesWorkbench"
  [contextMenuItems]="accionesContextuales"
  sidebarStartTitle="Esquemas / Variables"
  sidebarEndTitle="Inspector de Datos"
  panelBottomTitle="Consola de Salida"
>
  <!-- Tarjetas en panel izquierdo -->
  <div sidebarStart>...</div>

  <!-- Tarjetas en panel derecho -->
  <div sidebarEnd>...</div>

  <!-- Contenido en panel inferior -->
  <div panelBottom>...</div>
</sirem-code-editor>`;

  readonly tFull = `readonly ideCode = signal('function evaluar() { return paciente.edad; }');

readonly accionesWorkbench: SiremCodeEditorAction[] = [
  {
    id: 'run',
    label: 'Ejecutar',
    icon: 'fi-rr-play',
    handler: (editor) => console.log(editor.code()),
  },
];

readonly accionesContextuales: SiremCodeEditorContextAction[] = [
  {
    id: 'ctx-suggest',
    label: 'Sugerir variables',
    icon: 'fi-rr-magic-wand',
    shortcut: 'Ctrl+Espacio',
    handler: (ed) => ed.triggerSuggestions(),
  },
];`;

  readonly hFloating = `<sirem-code-editor
  label="Editor con acciones flotantes en bordes"
  language="typescript"
  [(code)]="floatingCode"
  [dark]="isDark()"
  [floatingRightActions]="accionesFlotantesDerecha"
  [floatingBottomActions]="accionesFlotantesAbajo"
  [height]="220"
/>`;

  readonly tFloating = `readonly accionesFlotantesDerecha: SiremCodeEditorAction[] = [
  { id: 'f-save', icon: 'fi-rr-disk', title: 'Guardar' },
  { id: 'f-copy', icon: 'fi-rr-copy', title: 'Copiar' },
];

readonly accionesFlotantesAbajo: SiremCodeEditorAction[] = [
  { id: 'f-run', label: 'Ejecutar', icon: 'fi-rr-play' },
  { id: 'f-format', label: 'Formatear', icon: 'fi-rr-align-left' },
];`;

  readonly h1 = `<sirem-code-editor
  label="Fórmula médica"
  language="typescript"
  [(code)]="ts"
  [dark]="isDark()"
  [variables]="variablesClinicas"
  [actions]="accionesFormula"
  [height]="220"
  hint="Prueba escribiendo: paciente. o consulta. y deja el puntero 2 s sobre la opción."
/>`;

  readonly t1 = `readonly variablesClinicas: SiremCodeVariable[] = [
  {
    name: 'paciente',
    type: 'Paciente',
    detail: 'Objeto de registro clínico',
    description: 'Entidad principal del paciente activo.',
    example: 'const id = paciente.nombre;',
    properties: [
      { name: 'nombre', type: 'string', description: 'Nombre completo' },
      { name: 'edad', type: 'number', description: 'Edad en años' },
    ],
  },
];`;

  readonly h2 = `<sirem-code-editor
  label="Editor plano incrustado"
  language="javascript"
  [(code)]="scriptCode"
  [rounded]="false"
  [bordered]="false"
  [dark]="isDark()"
  [height]="140"
/>`;

  readonly t2 = `readonly scriptCode = signal('console.log("Sin bordes ni esquinas");\\nreturn true;');`;

  readonly h3 = `<sirem-code-editor
  label="Payload JSON"
  language="json"
  [(code)]="payload"
  [dark]="isDark()"
  [readonly]="true"
  [actions]="accionesJson"
  [height]="160"
/>`;

  readonly t3 = `readonly accionesJson: SiremCodeEditorAction[] = [
  {
    id: 'copy',
    label: 'Copiar JSON',
    icon: 'fi-rr-copy',
    handler: (editor) => navigator.clipboard?.writeText(editor.code()),
  },
];`;
}
