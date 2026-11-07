import { Component, computed, inject, signal } from '@angular/core';
import {
  SiremButton,
  SiremCard,
  SiremCodeEditor,
  SiremEmptyState,
  SiremI18nService,
  SiremLangToggle,
  SiremSearchField,
  SiremSelect,
  SiremTranslatePipe,
  SiremBadge,
  SiremAgendaModeSwitcher,
} from '@deorta-dev/ng-sirem-ui';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';
import { themeMode } from '../../shared/theme/theme';

const GUIDE_TEXTS = {
  es: {
    pageTitle: 'Guía de Instalación y Configuración',
    pageSubtitle:
      'Todo lo necesario para integrar @deorta-dev/ng-sirem-ui en tu proyecto: Tailwind CSS v4, tokens de diseño, modo oscuro e internacionalización reactiva (i18n).',
    category: 'Guías',
    step1Title: '1. Instalación de paquetes',
    step1Subtitle: 'Dependencias requeridas',
    step1Desc:
      'Instala el paquete principal de la librería junto con la fuente de iconos Flaticon UIcons y ECharts para las gráficas:',
    step2Title: '2. Configuración de estilos y tokens',
    step2Subtitle: 'styles.css de tu aplicación',
    step2Desc:
      'SIREM UI no inyecta estilos globales obligatorios. En el archivo styles.css de tu aplicación añade las fuentes de iconos y la hoja de tokens semánticos:',
    step3Title: '3. Modo Oscuro (Light / Dark)',
    step3Subtitle: 'Cambio sin duplicar clases CSS',
    step3Desc:
      'El tema se conmuta cambiando el atributo data-theme en el elemento raíz HTML. Todos los componentes responden automáticamente:',
    step4Title: '4. Internacionalización (i18n)',
    step4Subtitle: 'Detección automática del navegador y persistencia en localStorage',
    step4Desc:
      'SIREM UI detecta automáticamente el idioma configurado en el navegador del usuario (por ejemplo en-US o es-CO) y lo adopta por defecto. Al escoger otro idioma, se almacena en su navegador:',
    subA: 'A. Proveer la configuración en app.config.ts',
    subB: 'B. Conmutar el idioma en la interfaz',
    subC: 'C. Traducir textos con el Pipe reactivo',
    step5Title: '5. Cómo configurar los textos de los componentes',
    step5Subtitle: '3 niveles de personalización: por instancia, global o nuevo idioma',
    step5Desc:
      'Cualquier desarrollador en el mundo puede adaptar SIREM UI a su idioma y terminología de negocio. Existen tres formas complementarias:',
    level1Title: '1. A nivel de Componente (Input)',
    level1Desc:
      'Ideal para casos específicos. Cada componente expone inputs como [placeholder], [title] o [submitLabel]. Máxima prioridad.',
    level2Title: '2. Globalmente en la App',
    level2Desc:
      'Sobreescribe una o varias claves en app.config.ts para que aplique en todos los componentes sin tocarlos uno a uno.',
    level3Title: '3. Nuevo Idioma Completo',
    level3Desc:
      'Registra un diccionario en cualquier idioma (portugués, francés, etc.) y actívalo dinámicamente con setLang().',
    tableTitle: 'Tabla de claves estándar de textos de componentes',
    colKey: 'Clave i18n',
    colEs: 'Español (es)',
    colEn: 'Inglés (en)',
    colUsedBy: 'Componentes que la usan',
    step6Title: '6. Prueba Interactiva en Vivo',
    step6Subtitle: 'Cambia de idioma y observa cómo los componentes se actualizan automáticamente',
    activeLangLabel: 'Idioma activo actual:',
    toggleHint: 'Haz clic en el selector para alternar entre Español (ES) e Inglés (EN):',
    previewSearch: 'sirem-search-field (placeholder y botón limpiar automáticos)',
    previewSelect: 'sirem-select-field (opción vacía automática)',
    previewAgenda: 'sirem-agenda-mode-switcher (etiquetas de vistas)',
    previewEmpty: 'sirem-empty-state (titular traducido) + sirem-button',
    emptyDesc: 'Este texto secundario es configurable por el consumidor',
  },
  en: {
    pageTitle: 'Installation & Configuration Guide',
    pageSubtitle:
      'Everything you need to integrate @deorta-dev/ng-sirem-ui into your project: Tailwind CSS v4, design tokens, dark mode, and reactive internationalization (i18n).',
    category: 'Guides',
    step1Title: '1. Package Installation',
    step1Subtitle: 'Required dependencies',
    step1Desc:
      'Install the main library package alongside Flaticon UIcons font and ECharts for data visualization:',
    step2Title: '2. Styles & Tokens Setup',
    step2Subtitle: 'styles.css of your application',
    step2Desc:
      'SIREM UI does not inject mandatory global CSS. In your app styles.css, import the icon fonts and the semantic design tokens stylesheet:',
    step3Title: '3. Dark Mode (Light / Dark)',
    step3Subtitle: 'Zero CSS class duplication',
    step3Desc:
      'Theme switching is handled by setting the data-theme attribute on the root HTML element. All components automatically adapt:',
    step4Title: '4. Internationalization (i18n)',
    step4Subtitle: 'Automatic browser detection and localStorage persistence',
    step4Desc:
      'SIREM UI automatically detects the user browser language (e.g. en-US or es-CO) and applies it by default. When the user chooses a language, it is saved in localStorage:',
    subA: 'A. Provide configuration in app.config.ts',
    subB: 'B. Switch language in your UI',
    subC: 'C. Translate text with the reactive Pipe',
    step5Title: '5. How to customize component text',
    step5Subtitle: '3 levels of customization: per-instance, global, or new language',
    step5Desc:
      'Any developer worldwide can adapt SIREM UI to their language and business domain. There are three complementary approaches:',
    level1Title: '1. At Component Level (Input)',
    level1Desc:
      'Ideal for specific use cases. Each component provides inputs like [placeholder], [title], or [submitLabel]. Highest precedence.',
    level2Title: '2. Globally in the App',
    level2Desc:
      'Override one or more keys in app.config.ts so it applies across all components without modifying each one.',
    level3Title: '3. Full New Language',
    level3Desc:
      'Register a dictionary in any language (Portuguese, French, etc.) and activate it dynamically with setLang().',
    tableTitle: 'Standard Component Text Keys Reference Table',
    colKey: 'i18n Key',
    colEs: 'Spanish (es)',
    colEn: 'English (en)',
    colUsedBy: 'Components that use it',
    step6Title: '6. Interactive Live Test',
    step6Subtitle: 'Switch language and watch components update in real-time',
    activeLangLabel: 'Current active language:',
    toggleHint: 'Click the selector to toggle between Spanish (ES) and English (EN):',
    previewSearch: 'sirem-search-field (automatic placeholder and clear button)',
    previewSelect: 'sirem-select-field (automatic empty option)',
    previewAgenda: 'sirem-agenda-mode-switcher (view mode labels)',
    previewEmpty: 'sirem-empty-state (translated headline) + sirem-button',
    emptyDesc: 'This supporting description is customizable by the consumer',
  },
};

@Component({
  selector: 'app-guia-instalacion-demo-page',
  standalone: true,
  imports: [
    DemoPageLayout,
    SiremCard,
    SiremButton,
    SiremCodeEditor,
    SiremSearchField,
    SiremSelect,
    SiremEmptyState,
    SiremLangToggle,
    SiremTranslatePipe,
    SiremBadge,
    SiremAgendaModeSwitcher,
  ],
  template: `
    <app-demo-page-layout
      [title]="txt().pageTitle"
      [subtitle]="txt().pageSubtitle"
      [category]="txt().category"
    >
      <div class="space-y-8">
        <!-- Paso 1: Instalación -->
        <sirem-card [title]="txt().step1Title" [subtitle]="txt().step1Subtitle">
          <p class="text-sm text-slate-600 mb-4">
            {{ txt().step1Desc }}
          </p>
          <sirem-code-editor
            [code]="codeInstall"
            language="javascript"
            [dark]="isDark()"
            [readonly]="true"
            [height]="70"
            [showBar]="true"
          />
          <div class="mt-4 flex flex-wrap gap-2">
            <sirem-badge tone="accent">Angular 21+</sirem-badge>
            <sirem-badge tone="neutral">Tailwind CSS v4</sirem-badge>
            <sirem-badge tone="success">100% Standalone & Signals</sirem-badge>
          </div>
        </sirem-card>

        <!-- Paso 2: Estilos y Tokens -->
        <sirem-card [title]="txt().step2Title" [subtitle]="txt().step2Subtitle">
          <p class="text-sm text-slate-600 mb-4">
            {{ txt().step2Desc }}
          </p>
          <sirem-code-editor
            [code]="codeStyles"
            language="css"
            [dark]="isDark()"
            [readonly]="true"
            [height]="220"
            [showBar]="true"
          />
        </sirem-card>

        <!-- Paso 3: Modo oscuro -->
        <sirem-card [title]="txt().step3Title" [subtitle]="txt().step3Subtitle">
          <p class="text-sm text-slate-600 mb-3">
            {{ txt().step3Desc }}
          </p>
          <sirem-code-editor
            [code]="codeDark"
            language="typescript"
            [dark]="isDark()"
            [readonly]="true"
            [height]="110"
            [showBar]="true"
          />
        </sirem-card>

        <!-- Paso 4: Internacionalización (i18n) -->
        <sirem-card [title]="txt().step4Title" [subtitle]="txt().step4Subtitle">
          <div class="space-y-4 text-sm text-slate-600">
            <p>{{ txt().step4Desc }}</p>

            <h4 class="font-bold text-slate-900 pt-2">{{ txt().subA }}</h4>
            <sirem-code-editor
              [code]="codeI18nConfig"
              language="typescript"
              [dark]="isDark()"
              [readonly]="true"
              [height]="260"
              [showBar]="true"
            />

            <h4 class="font-bold text-slate-900 pt-2">{{ txt().subB }}</h4>
            <p class="text-xs text-slate-500">
              Puedes usar <code>&lt;sirem-lang-toggle /&gt;</code> o inyectar <code>SiremI18nService</code>:
            </p>
            <sirem-code-editor
              [code]="codeI18nService"
              language="typescript"
              [dark]="isDark()"
              [readonly]="true"
              [height]="220"
              [showBar]="true"
            />

            <h4 class="font-bold text-slate-900 pt-2">{{ txt().subC }}</h4>
            <sirem-code-editor
              [code]="codePipeUsage"
              language="html"
              [dark]="isDark()"
              [readonly]="true"
              [height]="100"
              [showBar]="true"
            />
          </div>
        </sirem-card>

        <!-- Paso 5: Cómo configurar y personalizar los textos de los componentes -->
        <sirem-card [title]="txt().step5Title" [subtitle]="txt().step5Subtitle">
          <div class="space-y-6 text-sm text-slate-600">
            <p>{{ txt().step5Desc }}</p>

            <div class="grid gap-4 md:grid-cols-3">
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 dark:bg-slate-800/40">
                <span class="font-bold text-slate-900 dark:text-slate-100">{{ txt().level1Title }}</span>
                <p class="mt-1 text-xs text-slate-600">{{ txt().level1Desc }}</p>
                <div class="mt-2">
                  <sirem-code-editor
                    [code]="codeLevel1"
                    language="html"
                    [dark]="isDark()"
                    [readonly]="true"
                    [height]="90"
                    [showBar]="false"
                  />
                </div>
              </div>

              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 dark:bg-slate-800/40">
                <span class="font-bold text-slate-900 dark:text-slate-100">{{ txt().level2Title }}</span>
                <p class="mt-1 text-xs text-slate-600">{{ txt().level2Desc }}</p>
                <div class="mt-2">
                  <sirem-code-editor
                    [code]="codeLevel2"
                    language="typescript"
                    [dark]="isDark()"
                    [readonly]="true"
                    [height]="110"
                    [showBar]="false"
                  />
                </div>
              </div>

              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 dark:bg-slate-800/40">
                <span class="font-bold text-slate-900 dark:text-slate-100">{{ txt().level3Title }}</span>
                <p class="mt-1 text-xs text-slate-600">{{ txt().level3Desc }}</p>
                <div class="mt-2">
                  <sirem-code-editor
                    [code]="codeLevel3"
                    language="typescript"
                    [dark]="isDark()"
                    [readonly]="true"
                    [height]="110"
                    [showBar]="false"
                  />
                </div>
              </div>
            </div>

            <!-- Tabla de referencia de claves -->
            <h4 class="font-bold text-slate-900 pt-2">{{ txt().tableTitle }}</h4>
            <div class="overflow-x-auto rounded-xl border border-slate-200">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-100 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300">
                  <tr>
                    <th class="p-3">{{ txt().colKey }}</th>
                    <th class="p-3">{{ txt().colEs }}</th>
                    <th class="p-3">{{ txt().colEn }}</th>
                    <th class="p-3">{{ txt().colUsedBy }}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-slate-600">
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.save</td>
                    <td class="p-3">Guardar</td>
                    <td class="p-3">Save</td>
                    <td class="p-3">sirem-dynamic-form, sirem-button</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.cancel</td>
                    <td class="p-3">Cancelar</td>
                    <td class="p-3">Cancel</td>
                    <td class="p-3">sirem-confirm-dialog, sirem-dynamic-form</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.confirm</td>
                    <td class="p-3">Confirmar</td>
                    <td class="p-3">Confirm</td>
                    <td class="p-3">sirem-confirm-dialog</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.search</td>
                    <td class="p-3">Buscar…</td>
                    <td class="p-3">Search…</td>
                    <td class="p-3">sirem-search-field</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.select</td>
                    <td class="p-3">Seleccionar…</td>
                    <td class="p-3">Select…</td>
                    <td class="p-3">sirem-select-field</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.selectOptions</td>
                    <td class="p-3">Buscar opciones…</td>
                    <td class="p-3">Search options…</td>
                    <td class="p-3">sirem-multi-select</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.noResults</td>
                    <td class="p-3">Sin resultados</td>
                    <td class="p-3">No results</td>
                    <td class="p-3">sirem-empty-state, sirem-data-table, sirem-multi-select</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">common.clear</td>
                    <td class="p-3">Limpiar búsqueda</td>
                    <td class="p-3">Clear</td>
                    <td class="p-3">sirem-search-field, sirem-multi-select</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">form.loadingOptions</td>
                    <td class="p-3">Cargando opciones…</td>
                    <td class="p-3">Loading options…</td>
                    <td class="p-3">sirem-input-field (combobox remoto)</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">overlay.closeDialog</td>
                    <td class="p-3">Cerrar diálogo</td>
                    <td class="p-3">Close dialog</td>
                    <td class="p-3">sirem-modal</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">overlay.closePanel</td>
                    <td class="p-3">Cerrar panel</td>
                    <td class="p-3">Close panel</td>
                    <td class="p-3">sirem-drawer</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">dataTable.selectAll</td>
                    <td class="p-3">Seleccionar todo</td>
                    <td class="p-3">Select all</td>
                    <td class="p-3">sirem-data-table</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">searchPalette.placeholder</td>
                    <td class="p-3">Buscar pacientes, facturas, placas…</td>
                    <td class="p-3">Search records, invoices, items…</td>
                    <td class="p-3">sirem-search-palette</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">calendar.prevMonth / nextMonth</td>
                    <td class="p-3">Mes anterior / Mes siguiente</td>
                    <td class="p-3">Previous month / Next month</td>
                    <td class="p-3">sirem-calendar</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">agenda.day / week / month / list</td>
                    <td class="p-3">Día / Semana / Mes / Agenda</td>
                    <td class="p-3">Day / Week / Month / List</td>
                    <td class="p-3">sirem-agenda-mode-switcher</td>
                  </tr>
                  <tr>
                    <td class="p-3 font-mono text-emerald-600 font-semibold">invoice.save / cancel</td>
                    <td class="p-3">Guardar factura / Cancelar</td>
                    <td class="p-3">Save invoice / Cancel</td>
                    <td class="p-3">sirem-invoice-editor</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </sirem-card>

        <!-- Paso 6: Prueba interactiva en vivo -->
        <sirem-card [title]="txt().step6Title" [subtitle]="txt().step6Subtitle">
          <div class="mb-6 flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50 dark:bg-slate-800/50">
            <div>
              <p class="text-sm font-bold text-slate-900 dark:text-slate-100">
                {{ txt().activeLangLabel }} <span class="font-mono text-emerald-600 uppercase">{{ i18n.lang() }}</span>
              </p>
              <p class="text-xs text-slate-500">{{ txt().toggleHint }}</p>
            </div>
            <sirem-lang-toggle />
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <!-- Componente 1: Search Field -->
            <div class="p-4 rounded-xl border border-slate-200">
              <span class="text-xs font-mono text-slate-400">{{ txt().previewSearch }}</span>
              <div class="mt-3">
                <sirem-search-field [(value)]="demoSearch" />
              </div>
            </div>

            <!-- Componente 2: Select Field -->
            <div class="p-4 rounded-xl border border-slate-200">
              <span class="text-xs font-mono text-slate-400">{{ txt().previewSelect }}</span>
              <div class="mt-3">
                <sirem-select-field [options]="demoOptions" />
              </div>
            </div>

            <!-- Componente 3: Agenda Switcher -->
            <div class="p-4 rounded-xl border border-slate-200">
              <span class="text-xs font-mono text-slate-400">{{ txt().previewAgenda }}</span>
              <div class="mt-3">
                <sirem-agenda-mode-switcher />
              </div>
            </div>

            <!-- Componente 4: Empty State -->
            <div class="p-4 rounded-xl border border-slate-200">
              <span class="text-xs font-mono text-slate-400">{{ txt().previewEmpty }}</span>
              <div class="mt-3">
                <sirem-empty-state [description]="txt().emptyDesc">
                  <div slot="action" class="mt-2">
                    <sirem-button variant="primary" size="sm">
                      {{ 'common.save' | siremTranslate }}
                    </sirem-button>
                  </div>
                </sirem-empty-state>
              </div>
            </div>
          </div>
        </sirem-card>
      </div>
    </app-demo-page-layout>
  `,
})
export class GuiaInstalacionDemoPage {
  readonly i18n = inject(SiremI18nService);
  readonly isDark = computed(() => themeMode() === 'dark');
  readonly txt = computed(() => {
    const l = this.i18n.lang();
    return l === 'en' ? GUIDE_TEXTS.en : GUIDE_TEXTS.es;
  });

  readonly codeInstall = 'npm i @deorta-dev/ng-sirem-ui @flaticon/flaticon-uicons echarts';

  readonly codeStyles = `/* styles.css */
@import 'tailwindcss';
@import '@flaticon/flaticon-uicons/css/regular/all.css';
@import '@flaticon/flaticon-uicons/css/bold/all.css';
@import '@flaticon/flaticon-uicons/css/solid/all.css';
@import '@flaticon/flaticon-uicons/css/brands/all.css';

/* Hoja de tokens SIREM UI (colores, superficies, radios y sombras) */
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';`;

  readonly codeDark = `// Activar modo oscuro
document.documentElement.dataset.theme = 'dark';

// Volver al modo claro (por defecto)
document.documentElement.dataset.theme = 'light';`;

  readonly codeI18nConfig = `import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideSiremI18n({
      defaultLang: 'es',       // Idioma por defecto
      autoDetect: true,        // Detección automática del navegador
      storageKey: 'sirem-lang', // Clave persistente en localStorage
      dictionaries: {
        fr: {
          'common.save': 'Enregistrer',
          'common.cancel': 'Annuler',
          'common.search': 'Rechercher…',
          'common.noResults': 'Aucun résultat',
        },
      },
    }),
  ],
};`;

  readonly codeI18nService = `import { Component, inject } from '@angular/core';
import { SiremI18nService } from '@deorta-dev/ng-sirem-ui';

export class MiComponente {
  private readonly i18n = inject(SiremI18nService);

  cambiarAEspanol() {
    this.i18n.setLang('es'); // Guarda en localStorage y actualiza la UI
  }

  cambiarAIngles() {
    this.i18n.setLang('en');
  }
}`;

  readonly codePipeUsage = `<!-- En cualquier plantilla Angular -->
<span>{{ 'common.save' | siremTranslate }}</span>
<p>{{ 'searchPalette.noResults' | siremTranslate:{ query: busqueda } }}</p>`;

  readonly codeLevel1 = `<sirem-empty-state
  [title]="'Sin citas registradas'"
/>`;

  readonly codeLevel2 = `provideSiremI18n({
  dictionaries: {
    es: { 'common.noResults': 'No hay datos' }
  }
})`;

  readonly codeLevel3 = `i18n.registerDictionary('pt', {
  'common.save': 'Salvar',
  'common.cancel': 'Cancelar',
});
i18n.setLang('pt');`;

  readonly demoSearch = signal('');
  readonly demoOptions = [
    { value: 1, label: 'Opción A' },
    { value: 2, label: 'Opción B' },
    { value: 3, label: 'Opción C' },
  ];
}
