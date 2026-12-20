import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  SiremCodeEditor,
  SiremI18nService,
  SiremLangToggle,
} from '@deorta-dev/ng-sirem-ui';
import { CATALOG, SECTIONS_I18N, sectionOf, DemoSection } from '../../data/catalog';
import { ThemeToggle } from '../../shared/theme-toggle/theme-toggle';
import { themeMode } from '../../shared/theme/theme';

const HOME_TEXTS = {
  es: {
    heroBadge: 'Angular 21 · Tailwind CSS v4 · Signals · Standalone',
    heroTitle: 'SIREM UI Design System',
    heroSubtitle:
      'Librería moderna de 65+ componentes standalone, reactiva con Signals, tokens de diseño semánticos claro/oscuro e internacionalización integrada.',
    btnGuide: '📖 Guía de Instalación y Configuración',
    btnKofi: '☕ Apoyar en Ko-fi',
    btnCatalog: '🎨 Explorar Componentes',
    statsComponents: '65+ Artefactos',
    statsComponentsDesc: 'Componentes, directivas y pipes',
    statsTokens: 'Tokens Semánticos',
    statsTokensDesc: 'Modo claro y oscuro nativo',
    statsI18n: 'i18n Reactivo',
    statsI18nDesc: 'Detección y persistencia automática',
    statsErp: 'Módulos ERP',
    statsErpDesc: 'Facturación DIAN, kárdex y finanzas',
    quickStartTitle: 'Guía Rápida de Inicio',
    quickStartSubtitle: 'Instala y comienza a construir en menos de 2 minutos',
    step1Title: '1. Instalar el paquete',
    step2Title: '2. Importar tokens en styles.css',
    moreGuidePrompt: '¿Necesitas configuración avanzada de modo oscuro, i18n o diccionarios?',
    moreGuideLink: 'Ver guía completa de instalación y configuración →',
    sponsorTitle: '¿Te ahorra tiempo SIREM UI o necesitas un componente específico?',
    sponsorText:
      'SIREM UI es software libre e independiente. Si quieres apoyar su mantenimiento continuo o necesitas priorizar un nuevo componente para tu empresa, puedes patrocinarlo en Ko-fi o abrir un issue prioritario.',
    sponsorBtn: '☕ Invitar a un café / Patrocinar en Ko-fi',
    sponsorIssueBtn: '🚀 Pedir componente prioritario',
    catalogTitle: 'Explorar Catálogo y Componentes',
    catalogSubtitle: 'demos interactivas con marco aislado y visor de código CodeMirror.',
    searchPlaceholder: 'Filtrar por nombre, selector o categoría…',
    filterAll: 'Todos',
    viewDemo: 'Ver demo →',
    noResults: 'Sin resultados para',
  },
  en: {
    heroBadge: 'Angular 21 · Tailwind CSS v4 · Signals · Standalone',
    heroTitle: 'SIREM UI Design System',
    heroSubtitle:
      'Modern library with 65+ standalone components, reactive with Signals, light/dark semantic design tokens, and built-in internationalization.',
    btnGuide: '📖 Installation & Config Guide',
    btnKofi: '☕ Support on Ko-fi',
    btnCatalog: '🎨 Explore Components',
    statsComponents: '65+ Artifacts',
    statsComponentsDesc: 'Components, directives & pipes',
    statsTokens: 'Semantic Tokens',
    statsTokensDesc: 'Native light & dark mode',
    statsI18n: 'Reactive i18n',
    statsI18nDesc: 'Auto-detection & persistence',
    statsErp: 'ERP Modules',
    statsErpDesc: 'DIAN electronic billing, inventory & finance',
    quickStartTitle: 'Quick Start Guide',
    quickStartSubtitle: 'Install and start building in less than 2 minutes',
    step1Title: '1. Install package',
    step2Title: '2. Import tokens in styles.css',
    moreGuidePrompt: 'Need advanced configuration for dark mode, i18n, or custom dictionaries?',
    moreGuideLink: 'View full installation & configuration guide →',
    sponsorTitle: 'Is SIREM UI saving you development time, or do you need a custom component?',
    sponsorText:
      'SIREM UI is independent open-source software. If you want to support continuous maintenance or need a new component prioritized for your business, sponsor it on Ko-fi or open a priority issue.',
    sponsorBtn: '☕ Buy a coffee / Sponsor on Ko-fi',
    sponsorIssueBtn: '🚀 Request prioritized component',
    catalogTitle: 'Explore Catalog & Components',
    catalogSubtitle: 'interactive live demos with isolated iframe framing and CodeMirror viewer.',
    searchPlaceholder: 'Filter by name, selector or category…',
    filterAll: 'All',
    viewDemo: 'View demo →',
    noResults: 'No results found for',
  },
};

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    ThemeToggle,
    SiremLangToggle,
    SiremCodeEditor,
  ],
  template: `
    <div class="min-h-screen" style="background: var(--sirem-page-bg)">
      <!-- Header Superior Fijo -->
      <header
        class="sticky top-0 z-30 border-b"
        style="
          border-color: var(--sirem-border-soft);
          background: var(--sirem-surface-glass-strong);
          backdrop-filter: blur(18px) saturate(1.4);
          -webkit-backdrop-filter: blur(18px) saturate(1.4);
        "
      >
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-8">
          <div class="flex items-center gap-3">
            <span class="text-lg font-black tracking-tight text-slate-900">SIREM UI</span>
            <span class="hidden sm:inline text-xs text-slate-400 font-mono">v0.3.0</span>
          </div>

          <div class="flex items-center gap-2.5">
            <a
              routerLink="/demo/guia-instalacion"
              class="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:text-slate-900"
            >
              {{ txt().btnGuide }}
            </a>
            <sirem-lang-toggle />
            <a
              href="https://ko-fi.com/deortadev"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              style="
                border-radius: var(--sirem-radius-pill);
                background: #f16061;
                box-shadow: var(--sirem-shadow-xs);
              "
              title="Apoyar el proyecto o patrocinar una característica"
            >
              <span>☕</span>
              <span class="hidden sm:inline">Ko-fi</span>
            </a>
            <app-theme-toggle />
          </div>
        </div>
      </header>

      <main class="px-4 py-8 md:px-8 max-w-7xl mx-auto space-y-12">
        <!-- HERO / RESUMEN DE LA LIBRERÍA -->
        <section class="text-center py-6 md:py-10 space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
            <span>✨</span>
            <span>{{ txt().heroBadge }}</span>
          </div>

          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {{ txt().heroTitle }}
          </h1>

          <p class="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            {{ txt().heroSubtitle }}
          </p>

          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              routerLink="/demo/guia-instalacion"
              class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition shadow-sm hover:opacity-90 cursor-pointer"
              style="
                border-radius: var(--sirem-radius-pill);
                background: var(--sirem-primary);
                color: var(--sirem-primary-text);
              "
            >
              <span>📖</span>
              <span>{{ txt().btnGuide }}</span>
            </a>

            <a
              href="https://ko-fi.com/deortadev"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition shadow-sm hover:opacity-90 cursor-pointer"
              style="
                border-radius: var(--sirem-radius-pill);
                background: #f16061;
              "
            >
              <span>☕</span>
              <span>{{ txt().btnKofi }}</span>
            </a>

            <a
              href="#catalogo"
              class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition border hover:bg-slate-100 dark:hover:bg-slate-800"
              style="
                border-radius: var(--sirem-radius-pill);
                border-color: var(--sirem-border);
                color: var(--sirem-text);
              "
            >
              <span>🎨</span>
              <span>{{ txt().btnCatalog }}</span>
            </a>
          </div>

          <!-- Métricas Bento -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-6 text-left">
            <div
              class="p-4 border transition"
              style="
                border-radius: var(--sirem-radius-lg);
                border-color: var(--sirem-border-soft);
                background: var(--sirem-surface);
              "
            >
              <p class="text-xs font-bold uppercase tracking-wider text-emerald-600">⚡ {{ txt().statsComponents }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ txt().statsComponentsDesc }}</p>
            </div>

            <div
              class="p-4 border transition"
              style="
                border-radius: var(--sirem-radius-lg);
                border-color: var(--sirem-border-soft);
                background: var(--sirem-surface);
              "
            >
              <p class="text-xs font-bold uppercase tracking-wider text-indigo-600">🎨 {{ txt().statsTokens }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ txt().statsTokensDesc }}</p>
            </div>

            <div
              class="p-4 border transition"
              style="
                border-radius: var(--sirem-radius-lg);
                border-color: var(--sirem-border-soft);
                background: var(--sirem-surface);
              "
            >
              <p class="text-xs font-bold uppercase tracking-wider text-amber-600">🌐 {{ txt().statsI18n }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ txt().statsI18nDesc }}</p>
            </div>

            <div
              class="p-4 border transition"
              style="
                border-radius: var(--sirem-radius-lg);
                border-color: var(--sirem-border-soft);
                background: var(--sirem-surface);
              "
            >
              <p class="text-xs font-bold uppercase tracking-wider text-rose-600">💼 {{ txt().statsErp }}</p>
              <p class="text-xs text-slate-500 mt-1">{{ txt().statsErpDesc }}</p>
            </div>
          </div>
        </section>

        <!-- GUÍA RÁPIDA DE INICIO CON SIREM-CODE-EDITOR -->
        <section
          class="border p-6 md:p-8 space-y-6"
          style="
            border-radius: var(--sirem-radius-lg);
            border-color: var(--sirem-border-soft);
            background: var(--sirem-surface);
            box-shadow: var(--sirem-shadow-xs);
          "
        >
          <div>
            <h2 class="text-xl font-extrabold text-slate-900">{{ txt().quickStartTitle }}</h2>
            <p class="text-sm text-slate-500 mt-1">{{ txt().quickStartSubtitle }}</p>
          </div>

          <div class="grid gap-6 md:grid-cols-2">
            <!-- Paso 1 -->
            <div class="space-y-2">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                {{ txt().step1Title }}
              </span>
              <sirem-code-editor
                [code]="codeInstall"
                language="javascript"
                [dark]="isDark()"
                [readonly]="true"
                [height]="65"
                [showBar]="true"
              />
            </div>

            <!-- Paso 2 -->
            <div class="space-y-2">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                {{ txt().step2Title }}
              </span>
              <sirem-code-editor
                [code]="codeStyles"
                language="css"
                [dark]="isDark()"
                [readonly]="true"
                [height]="140"
                [showBar]="true"
              />
            </div>
          </div>

          <div class="pt-2 text-center border-t border-slate-100 dark:border-slate-800">
            <span class="text-xs text-slate-500 mr-2">{{ txt().moreGuidePrompt }}</span>
            <a
              routerLink="/demo/guia-instalacion"
              class="text-xs font-bold text-emerald-600 hover:underline"
            >
              {{ txt().moreGuideLink }}
            </a>
          </div>
        </section>

        <!-- GUIÑO DE DONACIONES / PATROCINIO DE COMPONENTES -->
        <section
          class="border p-6 sm:p-8 text-center relative overflow-hidden"
          style="
            border-radius: var(--sirem-radius-lg);
            border-color: var(--sirem-border-soft);
            background: var(--sirem-surface-panel);
            box-shadow: var(--sirem-shadow-sm);
          "
        >
          <span class="text-3xl">☕</span>
          <h3 class="mt-2 text-lg sm:text-xl font-black text-slate-900">
            {{ txt().sponsorTitle }}
          </h3>
          <p class="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
            {{ txt().sponsorText }}
          </p>

          <div class="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://ko-fi.com/deortadev"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:opacity-90"
              style="
                border-radius: var(--sirem-radius-pill);
                background: #f16061;
                box-shadow: var(--sirem-shadow-xs);
              "
            >
              <span>☕</span>
              <span>{{ txt().sponsorBtn }}</span>
            </a>

            <a
              href="https://github.com/Deorta-Dev/ng-sirem-ui/issues/new?template=feature_sponsored.yml"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 border px-5 py-2.5 text-xs sm:text-sm font-bold transition hover:opacity-90"
              style="
                border-radius: var(--sirem-radius-pill);
                border-color: var(--sirem-border);
                background: var(--sirem-surface);
                color: var(--sirem-text);
              "
            >
              <span>🚀</span>
              <span>{{ txt().sponsorIssueBtn }}</span>
            </a>
          </div>
        </section>

        <!-- EXPLORADOR DE COMPONENTES DEL CATÁLOGO -->
        <section id="catalogo" class="space-y-6 pt-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-2xl font-black text-slate-900 tracking-tight">
                {{ txt().catalogTitle }}
              </h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-1">
                {{ total() }} {{ txt().catalogSubtitle }}
              </p>
            </div>

            <!-- Buscador reactivo -->
            <div class="w-full sm:w-80">
              <input
                type="search"
                [placeholder]="txt().searchPlaceholder"
                [value]="filter()"
                (input)="filter.set($any($event.target).value)"
                class="w-full border px-3.5 py-2 text-xs sm:text-sm outline-none transition focus-visible:ring-2"
                style="
                  border-radius: var(--sirem-radius-md);
                  border-color: var(--sirem-border);
                  background: var(--sirem-surface);
                  color: var(--sirem-text);
                "
                aria-label="Filtrar componentes"
              />
            </div>
          </div>

          <!-- Pestañas de sección -->
          <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <button
              type="button"
              (click)="selectedSection.set('todos')"
              class="px-3 py-1.5 text-xs font-bold transition cursor-pointer"
              [style.border-radius]="'var(--sirem-radius-pill)'"
              [style.background]="selectedSection() === 'todos' ? 'var(--sirem-primary)' : 'transparent'"
              [style.color]="selectedSection() === 'todos' ? 'var(--sirem-primary-text)' : 'var(--sirem-text-muted)'"
            >
              {{ txt().filterAll }} ({{ total() }})
            </button>
            @for (sec of sections(); track sec.id) {
              <button
                type="button"
                (click)="selectedSection.set(sec.id)"
                class="px-3 py-1.5 text-xs font-bold transition cursor-pointer"
                [style.border-radius]="'var(--sirem-radius-pill)'"
                [style.background]="selectedSection() === sec.id ? 'var(--sirem-primary)' : 'transparent'"
                [style.color]="selectedSection() === sec.id ? 'var(--sirem-primary-text)' : 'var(--sirem-text-muted)'"
              >
                {{ sec.title }} ({{ countOf(sec.id) }})
              </button>
            }
          </div>

          <!-- Cuadrícula de componentes -->
          @for (sec of activeSections(); track sec.id) {
            @if (bySection(sec.id).length) {
              <div class="space-y-4 pt-4">
                <div class="border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h3 class="text-base sm:text-lg font-black text-slate-900">{{ sec.title }}</h3>
                  <p class="text-xs text-slate-500">{{ sec.hint }}</p>
                </div>

                @for (cat of categoriesOf(sec.id); track cat) {
                  @if (showCategoryLabel(sec.id)) {
                    <h4 class="text-xs font-bold uppercase tracking-widest text-slate-400 pt-2">
                      {{ cat }}
                    </h4>
                  }
                  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    @for (c of bySectionCategory(sec.id, cat); track c.slug) {
                      <a
                        [routerLink]="['/demo', c.slug]"
                        class="group border p-4 sm:p-5 transition hover:-translate-y-0.5 flex flex-col justify-between"
                        style="
                          border-radius: var(--sirem-radius-lg);
                          border-color: var(--sirem-border-soft);
                          background: var(--sirem-surface);
                          box-shadow: var(--sirem-shadow-xs);
                        "
                      >
                        <div>
                          <p class="font-mono text-xs text-slate-400">{{ c.selector }}</p>
                          <h5 class="mt-1 text-base font-bold text-slate-900 group-hover:underline">
                            {{ c.name }}
                          </h5>
                          <p class="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-2">
                            {{ c.description }}
                          </p>
                        </div>
                        <span
                          class="mt-4 inline-block text-xs sm:text-sm font-semibold"
                          style="color: var(--sirem-tint-text)"
                        >
                          {{ txt().viewDemo }}
                        </span>
                      </a>
                    }
                  </div>
                }
              </div>
            }
          }

          @if (filtered().length === 0) {
            <p class="mt-10 text-center text-sm text-slate-500 py-12">
              {{ txt().noResults }} “{{ filter() }}”.
            </p>
          }
        </section>
      </main>
    </div>
  `,
})
export class HomePage {
  private readonly i18n = inject(SiremI18nService);

  readonly filter = signal('');
  readonly selectedSection = signal<string>('todos');
  readonly total = computed(() => CATALOG.length);

  readonly isDark = computed(() => themeMode() === 'dark');

  readonly txt = computed(() => {
    const l = this.i18n.lang();
    return l === 'en' ? HOME_TEXTS.en : HOME_TEXTS.es;
  });

  readonly sections = computed(() => {
    const l = this.i18n.lang();
    return l === 'en' ? SECTIONS_I18N['en'] : SECTIONS_I18N['es'];
  });

  readonly activeSections = computed(() => {
    const sel = this.selectedSection();
    const secs = this.sections();
    if (sel === 'todos') return secs;
    return secs.filter((s) => s.id === sel);
  });

  readonly codeInstall = 'npm i @deorta-dev/ng-sirem-ui @flaticon/flaticon-uicons echarts';

  readonly codeStyles = `/* styles.css */
@import 'tailwindcss';
@import '@flaticon/flaticon-uicons/css/regular/all.css';
@import '@flaticon/flaticon-uicons/css/bold/all.css';
@import '@flaticon/flaticon-uicons/css/solid/all.css';
@import '@flaticon/flaticon-uicons/css/brands/all.css';
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';`;

  countOf(secId: DemoSection): number {
    return CATALOG.filter((c) => sectionOf(c) === secId).length;
  }

  filtered() {
    const q = this.filter().trim().toLowerCase();
    if (!q) return CATALOG;
    return CATALOG.filter((c) =>
      `${c.name} ${c.selector} ${c.category} ${sectionOf(c)}`.toLowerCase().includes(q),
    );
  }

  bySection(id: string) {
    return this.filtered().filter((c) => sectionOf(c) === id);
  }

  categoriesOf(sectionId: string) {
    return [...new Set(this.bySection(sectionId).map((c) => c.category))];
  }

  bySectionCategory(sectionId: string, cat: string) {
    return this.bySection(sectionId).filter((c) => c.category === cat);
  }

  showCategoryLabel(sectionId: string) {
    return sectionId === 'componentes' || sectionId === 'paginas';
  }
}
