import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Compartment, EditorState, Extension } from '@codemirror/state';
import { EditorView, basicSetup } from 'codemirror';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';
import { css } from '@codemirror/lang-css';
import { oneDark } from '@codemirror/theme-one-dark';
import {
  Completion,
  CompletionContext,
  CompletionResult,
  autocompletion,
  startCompletion,
} from '@codemirror/autocomplete';

/** Lenguaje con el que se resalta el código. */
export type SiremCodeLanguage = 'html' | 'typescript' | 'javascript' | 'json' | 'css';

/** Propiedad de una variable para autocompletado multinivel. */
export interface SiremCodeVariableProperty {
  /** Nombre de la propiedad (ej. `nombre`, `edad`, `direccion`). */
  name: string;
  /** Tipo legible (ej. `string`, `number`, `boolean`, `object`, `function`). */
  type?: string;
  /** Detalle o firma corta mostrada a la derecha en la sugerencia. */
  detail?: string;
  /** Descripción o documentación explicada en el overlay de ayuda. */
  description?: string;
  /** Ejemplo de código o valor típico. */
  example?: string;
  /** Propiedades anidadas cuando el valor es un objeto. */
  properties?: SiremCodeVariableProperty[];
}

/** Variable disponible para el autocompletado y sugerencias del editor. */
export interface SiremCodeVariable {
  /** Nombre de la variable (ej. `paciente`, `usuario`, `pedido`). */
  name: string;
  /** Tipo legible (ej. `Paciente`, `string`, `number`, `object`). */
  type?: string;
  /** Detalle o firma corta mostrada a la derecha en la sugerencia. */
  detail?: string;
  /** Descripción o documentación explicada en el overlay de ayuda. */
  description?: string;
  /** Ejemplo de código o valor típico. */
  example?: string;
  /** Propiedades hijas de la variable. */
  properties?: SiremCodeVariableProperty[];
}

/** Acción o botón configurable en la barra superior del editor. */
export interface SiremCodeEditorAction {
  /** Identificador único de la acción. */
  id: string;
  /** Texto visible en el botón. */
  label?: string;
  /** Nombre o clase de icono Flaticon UIcons (ej. `fi-rr-copy`, `fi-rr-trash`). */
  icon?: string;
  /** Texto descriptivo para el atributo `title` nativo. */
  title?: string;
  /** Etiqueta accesible para lectores de pantalla (`aria-label`). */
  ariaLabel?: string;
  /** Deshabilita la acción. */
  disabled?: boolean;
  /** Manejador ejecutado al pulsar el botón. Recibe la instancia del editor. */
  handler?: (editor: SiremCodeEditor) => void;
}

/** Acción para el menú contextual del editor de código. */
export interface SiremCodeEditorContextAction {
  /** Identificador único del ítem. */
  id: string;
  /** Etiqueta visible en el menú. */
  label: string;
  /** Icono Flaticon UIcons opcional (ej. `fi-rr-copy`). */
  icon?: string;
  /** Atajo de teclado visual (ej. `Ctrl+C`). */
  shortcut?: string;
  /** Muestra una línea divisoria sobre este ítem. */
  separator?: boolean;
  /** Deshabilita la opción. */
  disabled?: boolean;
  /** Manejador ejecutado al pulsar la opción. */
  handler?: (editor: SiremCodeEditor) => void;
}

/** Normaliza variables pasadas como array o como diccionario JS/JSON plano. */
function normalizeVariables(
  source: SiremCodeVariable[] | Record<string, unknown> | null | undefined,
): SiremCodeVariable[] {
  if (!source) return [];
  if (Array.isArray(source)) return source;
  return Object.entries(source).map(([key, val]) => toVariable(key, val));
}

function toVariable(name: string, value: unknown): SiremCodeVariable {
  const t = Array.isArray(value) ? 'array' : typeof value;
  const variable: SiremCodeVariable = {
    name,
    type: t,
    detail: t,
  };
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    variable.properties = Object.entries(value as Record<string, unknown>).map(([propKey, propVal]) =>
      toProperty(propKey, propVal),
    );
  }
  return variable;
}

function toProperty(name: string, value: unknown): SiremCodeVariableProperty {
  const t = Array.isArray(value) ? 'array' : typeof value;
  const prop: SiremCodeVariableProperty = {
    name,
    type: t,
    detail: t,
  };
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    prop.properties = Object.entries(value as Record<string, unknown>).map(([k, v]) =>
      toProperty(k, v),
    );
  }
  return prop;
}

/**
 * Editor de código avanzado con CodeMirror 6.
 *
 * Características principales:
 * - Edición reactiva en doble vía sin pérdida de foco ni reconstrucciones destructivas.
 * - Modo Full / IDE Workbench con sidebars colapsables en los bordes y ajuste dinámico del padding.
 * - Barra superior configurable con botones de acción y estado.
 * - Overlay de autocompletado multinivel para variables y sus propiedades anidadas.
 * - Tooltip/Overlay explicativo enriquecido tras 2 segundos de hover en cada sugerencia.
 * - Menú contextual con clic derecho personalizable.
 * - Tema claro y oscuro One Dark integrado con tokens SIREM UI.
 */
@Component({
  selector: 'sirem-code-editor',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './sirem-code-editor.scss',
  template: `
    <div
      class="sirem-codeed"
      [class.sirem-codeed--full]="fullMode()"
      [class.sirem-codeed--no-bar]="!showBar()"
      [class.sirem-codeed--no-rounded]="!rounded()"
      [class.sirem-codeed--borderless]="!bordered()"
    >
      @if (label() && !fullMode()) {
        <label class="sirem-codeed__label">{{ label() }}</label>
      }

      @if (showBar()) {
        <div class="sirem-codeed__bar" role="toolbar" aria-label="Herramientas del editor de código">
          @if (fullMode()) {
            <!-- Alternadores de paneles laterales en modo Full -->
            @if (hasSidebarStart()) {
              <button
                type="button"
                class="sirem-codeed__panel-btn"
                [class.sirem-codeed__panel-btn--active]="!sidebarStartCollapsed()"
                [title]="sidebarStartCollapsed() ? 'Mostrar panel lateral izquierdo' : 'Ocultar panel lateral izquierdo'"
                [attr.aria-label]="sidebarStartCollapsed() ? 'Mostrar panel lateral izquierdo' : 'Ocultar panel lateral izquierdo'"
                (click)="toggleSidebarStart()"
              >
                <i class="fi fi-rr-sidebar" aria-hidden="true"></i>
              </button>
            }
          }

          <div class="sirem-codeed__actions">
            @for (action of actions(); track action.id) {
              <button
                type="button"
                class="sirem-codeed__btn"
                [disabled]="action.disabled"
                [title]="action.title || action.label || ''"
                [attr.aria-label]="action.ariaLabel || action.label || action.id"
                (click)="triggerAction(action)"
              >
                @if (action.icon) {
                  <i class="fi {{ action.icon }} sirem-codeed__btn-icon" aria-hidden="true"></i>
                }
                @if (action.label) {
                  <span class="sirem-codeed__btn-label">{{ action.label }}</span>
                }
              </button>
            }
            <ng-content select="[siremCodeEditorActions], [actions]" />
            <ng-content />
          </div>

          @if (fullMode()) {
            @if (hasPanelBottom()) {
              <button
                type="button"
                class="sirem-codeed__panel-btn"
                [class.sirem-codeed__panel-btn--active]="!panelBottomCollapsed()"
                [title]="panelBottomCollapsed() ? 'Mostrar panel inferior' : 'Ocultar panel inferior'"
                [attr.aria-label]="panelBottomCollapsed() ? 'Mostrar panel inferior' : 'Ocultar panel inferior'"
                (click)="togglePanelBottom()"
              >
                <i class="fi fi-rr-window-restore" aria-hidden="true"></i>
              </button>
            }

            @if (hasSidebarEnd()) {
              <button
                type="button"
                class="sirem-codeed__panel-btn"
                [class.sirem-codeed__panel-btn--active]="!sidebarEndCollapsed()"
                [title]="sidebarEndCollapsed() ? 'Mostrar panel lateral derecho' : 'Ocultar panel lateral derecho'"
                [attr.aria-label]="sidebarEndCollapsed() ? 'Mostrar panel lateral derecho' : 'Ocultar panel lateral derecho'"
                (click)="toggleSidebarEnd()"
              >
                <i class="fi fi-rr-sidebar-flip" aria-hidden="true"></i>
              </button>
            }
          }

          @if (showLanguage() && language()) {
            <span class="sirem-codeed__lang">{{ language() }}</span>
          }
        </div>
      }

      <!-- Workbench principal con soporte de sidebars colapsables y editor central -->
      <div class="sirem-codeed__workbench">
        <!-- Sidebar inicial / izquierdo -->
        @if (fullMode() && hasSidebarStart() && (!sidebarStartCollapsible() || !sidebarStartCollapsed())) {
          <aside
            class="sirem-codeed__sidebar sirem-codeed__sidebar--start"
            [style.width.px]="sidebarStartWidth()"
          >
            <div class="sirem-codeed__sidebar-header">
              <span class="sirem-codeed__sidebar-title">{{ sidebarStartTitle() }}</span>
              @if (sidebarStartCollapsible()) {
                <button
                  type="button"
                  class="sirem-codeed__sidebar-close"
                  title="Colapsar panel izquierdo"
                  aria-label="Colapsar panel izquierdo"
                  (click)="sidebarStartCollapsed.set(true)"
                >
                  <i class="fi fi-rr-angle-small-left" aria-hidden="true"></i>
                </button>
              }
            </div>
            <div class="sirem-codeed__sidebar-content">
              <ng-content select="[siremCodeEditorSidebarStart], [sidebarStart]" />
            </div>
          </aside>
        }

        <!-- Contenedor central (Editor de código + paneles flotantes + panel inferior) -->
        <div class="sirem-codeed__main">
          <div
            class="sirem-codeed__editor-box"
            [style.height.px]="fullMode() ? null : height()"
            [style.--sirem-codeed-pad-top.px]="padTop()"
            [style.--sirem-codeed-pad-bottom.px]="padBottom()"
            [style.--sirem-codeed-pad-right.px]="padRight()"
          >
            <div
              #editor
              class="sirem-codeed__editor"
              [class.sirem-codeed__editor--standalone]="!showBar()"
              (contextmenu)="onEditorContextMenu($event)"
            ></div>

            <!-- Panel flotante superior con gradiente hacia abajo -->
            @if (hasFloatingTop()) {
              <div
                class="sirem-codeed__floating-gradient sirem-codeed__floating-gradient--top"
                aria-hidden="true"
                [style.height.px]="padTop() + 16"
              ></div>
              <div #floatingTopRef class="sirem-codeed__floating sirem-codeed__floating--top">
                @for (act of floatingTopActions(); track act.id) {
                  <button
                    type="button"
                    class="sirem-codeed__floating-btn"
                    [disabled]="act.disabled"
                    [title]="act.title || act.label || ''"
                    [attr.aria-label]="act.ariaLabel || act.label || act.id"
                    (click)="triggerAction(act)"
                  >
                    @if (act.icon) {
                      <i class="fi {{ act.icon }} sirem-codeed__floating-btn-icon" aria-hidden="true"></i>
                    }
                    @if (act.label) {
                      <span class="sirem-codeed__floating-btn-label">{{ act.label }}</span>
                    }
                  </button>
                }
                <ng-content select="[siremCodeEditorFloatingTop], [floatingTop]" />
              </div>
            }

            <!-- Panel flotante derecho con gradiente de derecha a izquierda (recuadro vertical) -->
            @if (hasFloatingRight()) {
              <div
                class="sirem-codeed__floating-gradient sirem-codeed__floating-gradient--right"
                [class.sirem-codeed-rounded-right]="rounded()"
                aria-hidden="true"
                [style.width.px]="padRight() + 20"
              ></div>
              <div #floatingRightRef class="sirem-codeed__floating sirem-codeed__floating--right">
                @for (act of floatingRightActions(); track act.id) {
                  <button
                    type="button"
                    class="sirem-codeed__floating-btn sirem-codeed__floating-btn--square"
                    [disabled]="act.disabled"
                    [title]="act.title || act.label || ''"
                    [attr.aria-label]="act.ariaLabel || act.label || act.id"
                    (click)="triggerAction(act)"
                  >
                    @if (act.icon) {
                      <i class="fi {{ act.icon }} sirem-codeed__floating-btn-icon" aria-hidden="true"></i>
                    }
                    @if (act.label) {
                      <span class="sirem-codeed__floating-btn-label">{{ act.label }}</span>
                    }
                  </button>
                }
                <ng-content select="[siremCodeEditorFloatingRight], [floatingRight]" />
              </div>
            }

            <!-- Panel flotante inferior con gradiente de abajo hacia arriba (recuadro horizontal) -->
            @if (hasFloatingBottom()) {
              <div
                class="sirem-codeed__floating-gradient sirem-codeed__floating-gradient--bottom"
                aria-hidden="true"
                [class.sirem-codeed-rounded-bottom]="rounded()"

                [style.height.px]="padBottom() + 16"
              ></div>
              <div #floatingBottomRef class="sirem-codeed__floating sirem-codeed__floating--bottom">
                @for (act of floatingBottomActions(); track act.id) {
                  <button
                    type="button"
                    class="sirem-codeed__floating-btn"
                    [disabled]="act.disabled"
                    [title]="act.title || act.label || ''"
                    [attr.aria-label]="act.ariaLabel || act.label || act.id"
                    (click)="triggerAction(act)"
                  >
                    @if (act.icon) {
                      <i class="fi {{ act.icon }} sirem-codeed__floating-btn-icon" aria-hidden="true"></i>
                    }
                    @if (act.label) {
                      <span class="sirem-codeed__floating-btn-label">{{ act.label }}</span>
                    }
                  </button>
                }
                <ng-content select="[siremCodeEditorFloatingBottom], [floatingBottom]" />
              </div>
            }
          </div>

          <!-- Panel inferior opcional (consola, salida o preview) -->
          @if (fullMode() && hasPanelBottom() && (!panelBottomCollapsible() || !panelBottomCollapsed())) {
            <div
              class="sirem-codeed__bottom-panel"
              [style.height.px]="panelBottomHeight()"
            >
              <div class="sirem-codeed__bottom-header">
                <span class="sirem-codeed__bottom-title">{{ panelBottomTitle() }}</span>
                @if (panelBottomCollapsible()) {
                  <button
                    type="button"
                    class="sirem-codeed__bottom-close"
                    title="Colapsar panel inferior"
                    aria-label="Colapsar panel inferior"
                    (click)="panelBottomCollapsed.set(true)"
                  >
                    <i class="fi fi-rr-angle-small-down" aria-hidden="true"></i>
                  </button>
                }
              </div>
              <div class="sirem-codeed__bottom-content">
                <ng-content select="[siremCodeEditorPanelBottom], [panelBottom]" />
              </div>
            </div>
          }
        </div>

        <!-- Sidebar final / derecho -->
        @if (fullMode() && hasSidebarEnd() && (!sidebarEndCollapsible() || !sidebarEndCollapsed())) {
          <aside
            class="sirem-codeed__sidebar sirem-codeed__sidebar--end"
            [style.width.px]="sidebarEndWidth()"
          >
            <div class="sirem-codeed__sidebar-header">
              <span class="sirem-codeed__sidebar-title">{{ sidebarEndTitle() }}</span>
              @if (sidebarEndCollapsible()) {
                <button
                  type="button"
                  class="sirem-codeed__sidebar-close"
                  title="Colapsar panel derecho"
                  aria-label="Colapsar panel derecho"
                  (click)="sidebarEndCollapsed.set(true)"
                >
                  <i class="fi fi-rr-angle-small-right" aria-hidden="true"></i>
                </button>
              }
            </div>
            <div class="sirem-codeed__sidebar-content">
              <ng-content select="[siremCodeEditorSidebarEnd], [sidebarEnd]" />
            </div>
          </aside>
        }
      </div>

      <!-- Barra de estado inferior en modo Full -->
      @if (fullMode() && showStatusBar()) {
        <footer class="sirem-codeed__status-bar">
          <div class="sirem-codeed__status-left">
            <span class="sirem-codeed__status-item">Ln {{ cursorLine() }}, Col {{ cursorCol() }}</span>
            <span class="sirem-codeed__status-item">{{ totalLines() }} líneas</span>
          </div>
          <div class="sirem-codeed__status-right">
            <ng-content select="[siremCodeEditorStatusBar], [statusBar]" />
            <span class="sirem-codeed__status-item sirem-codeed__status-item--lang">{{ language() }}</span>
            <span class="sirem-codeed__status-item">UTF-8</span>
          </div>
        </footer>
      }

      @if (hint() && !fullMode()) {
        <span class="sirem-codeed__hint">{{ hint() }}</span>
      }

      <!-- Overlay explicativo con hover de 2 segundos -->
      @if (hoverCardVisible() && activeHoverItem()) {
        <div
          class="sirem-codeed-hover-card"
          [style.left.px]="hoverCardPos().x"
          [style.top.px]="hoverCardPos().y"
        >
          <div class="sirem-codeed-hover-card__header">
            <span
              class="sirem-codeed-hover-card__badge"
              [attr.data-type]="activeHoverItem()?.type || 'variable'"
            >
              {{ activeHoverItem()?.type || 'variable' }}
            </span>
            <strong class="sirem-codeed-hover-card__name">{{ activeHoverItem()?.name }}</strong>
            @if (activeHoverItem()?.detail) {
              <span class="sirem-codeed-hover-card__type">: {{ activeHoverItem()?.detail }}</span>
            }
          </div>
          @if (activeHoverItem()?.description) {
            <p class="sirem-codeed-hover-card__desc">{{ activeHoverItem()?.description }}</p>
          }
          @if (activeHoverItem()?.example) {
            <div class="sirem-codeed-hover-card__example-box">
              <span class="sirem-codeed-hover-card__example-label">Ejemplo:</span>
              <code>{{ activeHoverItem()?.example }}</code>
            </div>
          }
          @if (activeHoverItem()?.properties?.length) {
            <div class="sirem-codeed-hover-card__props">
              <span class="sirem-codeed-hover-card__props-title">Propiedades disponibles:</span>
              <div class="sirem-codeed-hover-card__props-list">
                @for (p of activeHoverItem()?.properties; track p.name) {
                  <div class="sirem-codeed-hover-card__prop-row">
                    <span class="sirem-codeed-hover-card__prop-name">.{{ p.name }}</span>
                    <span class="sirem-codeed-hover-card__prop-type">{{ p.type || 'any' }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      }

      <!-- Menú contextual personalizado -->
      @if (contextMenuOpen()) {
        <div
          class="sirem-codeed-ctx-backdrop"
          (click)="closeContextMenu()"
          (contextmenu)="$event.preventDefault(); closeContextMenu()"
        ></div>
        <div
          class="sirem-codeed-ctx-menu"
          [style.left.px]="contextMenuPos().x"
          [style.top.px]="contextMenuPos().y"
        >
          @for (item of effectiveContextMenuItems(); track item.id) {
            @if (item.separator) {
              <div class="sirem-codeed-ctx-menu__sep" role="separator"></div>
            } @else {
              <button
                type="button"
                class="sirem-codeed-ctx-menu__item"
                [disabled]="item.disabled"
                (click)="triggerContextAction(item)"
              >
                @if (item.icon) {
                  <i class="fi {{ item.icon }} sirem-codeed-ctx-menu__icon" aria-hidden="true"></i>
                }
                <span class="sirem-codeed-ctx-menu__label">{{ item.label }}</span>
                @if (item.shortcut) {
                  <span class="sirem-codeed-ctx-menu__shortcut">{{ item.shortcut }}</span>
                }
              </button>
            }
          }
          <ng-content select="[siremCodeEditorContextMenu], [contextMenu]" />
        </div>
      }
    </div>
  `,
})
export class SiremCodeEditor implements AfterViewInit {
  /** Código fuente (doble vía). */
  readonly code = model('');
  /** Lenguaje resaltado: `html`, `typescript`, `javascript`, `json` o `css`. */
  readonly language = input<SiremCodeLanguage>('typescript');
  /** Etiqueta visible sobre el editor. */
  readonly label = input('');
  /** Nota de ayuda bajo el editor. */
  readonly hint = input('');
  /** Tema oscuro One Dark; en claro usa el tema base de CodeMirror. */
  readonly dark = input(false);
  /** Solo lectura: se puede seleccionar y copiar, pero no editar. */
  readonly readonly = input(false);
  /** Alto del editor en px (en modo estándar). */
  readonly height = input(240);

  /** Muestra u oculta la barra superior (`sirem-codeed__bar`). */
  readonly showBar = input(true, { transform: booleanAttribute });
  /** Aplica esquinas redondeadas al editor y sus barras (defecto: true). */
  readonly rounded = input(true, { transform: booleanAttribute });
  /** Aplica bordes exteriores al contenedor y barras del editor (defecto: true). */
  readonly bordered = input(true, { transform: booleanAttribute });
  /** Muestra la etiqueta con el nombre del lenguaje en la barra. */
  readonly showLanguage = input(true, { transform: booleanAttribute });
  /** Botones y acciones adicionales para la barra superior. */
  readonly actions = input<SiremCodeEditorAction[]>([]);

  /** Habilita el overlay de autocompletado y sugerencias inteligentes. */
  readonly enableSuggestions = input(true, { transform: booleanAttribute });
  /**
   * Variables y propiedades para el autocompletado y sugerencias.
   * Admite un array de `SiremCodeVariable` o un objeto JS/JSON plano.
   */
  readonly variables = input<SiremCodeVariable[] | Record<string, unknown>>([]);
  /** Tiempo de espera en milisegundos para mostrar el overlay explicativo al posar el cursor sobre una sugerencia (defecto: 2000 ms). */
  readonly suggestionsHoverDelayMs = input(2000);

  /** Activa el modo Full / Workbench estilo IDE con sidebars y barra de estado. */
  readonly fullMode = input(false, { transform: booleanAttribute });

  /** Indica si se habilita el panel lateral izquierdo en modo Full. */
  readonly hasSidebarStart = input(true, { transform: booleanAttribute });
  /** Si el panel lateral izquierdo puede colapsarse. */
  readonly sidebarStartCollapsible = input(true, { transform: booleanAttribute });
  /** Estado de colapso del panel lateral izquierdo. */
  readonly sidebarStartCollapsed = model(false);
  /** Ancho en píxeles del panel lateral izquierdo. */
  readonly sidebarStartWidth = input(260);
  /** Título del panel lateral izquierdo. */
  readonly sidebarStartTitle = input('Variables / Esquemas');

  /** Indica si se habilita el panel lateral derecho en modo Full. */
  readonly hasSidebarEnd = input(true, { transform: booleanAttribute });
  /** Si el panel lateral derecho puede colapsarse. */
  readonly sidebarEndCollapsible = input(true, { transform: booleanAttribute });
  /** Estado de colapso del panel lateral derecho. */
  readonly sidebarEndCollapsed = model(false);
  /** Ancho en píxeles del panel lateral derecho. */
  readonly sidebarEndWidth = input(280);
  /** Título del panel lateral derecho. */
  readonly sidebarEndTitle = input('Propiedades / Detalle');

  /** Indica si se habilita el panel inferior en modo Full. */
  readonly hasPanelBottom = input(true, { transform: booleanAttribute });
  /** Si el panel inferior puede colapsarse. */
  readonly panelBottomCollapsible = input(true, { transform: booleanAttribute });
  /** Estado de colapso del panel inferior. */
  readonly panelBottomCollapsed = model(true);
  /** Alto en píxeles del panel inferior. */
  readonly panelBottomHeight = input(160);
  /** Título del panel inferior. */
  readonly panelBottomTitle = input('Consola / Salida');

  /** Muestra la barra de estado inferior en modo Full. */
  readonly showStatusBar = input(true, { transform: booleanAttribute });

  /** Acciones flotantes en la parte derecha del editor. */
  readonly floatingRightActions = input<SiremCodeEditorAction[]>([]);
  /** Acciones flotantes en la parte inferior del editor. */
  readonly floatingBottomActions = input<SiremCodeEditorAction[]>([]);
  /** Acciones flotantes en la parte superior del editor. */
  readonly floatingTopActions = input<SiremCodeEditorAction[]>([]);

  /** Habilita el panel flotante derecho (o se activa si hay acciones en él). */
  readonly showFloatingRight = input(false, { transform: booleanAttribute });
  /** Habilita el panel flotante inferior (o se activa si hay acciones en él). */
  readonly showFloatingBottom = input(false, { transform: booleanAttribute });
  /** Habilita el panel flotante superior (o se activa si hay acciones en él). */
  readonly showFloatingTop = input(false, { transform: booleanAttribute });

  /** Desplazamiento o padding personalizado para el panel flotante derecho en px. */
  readonly floatingRightOffset = input<number | null>(null);
  /** Desplazamiento o padding personalizado para el panel flotante inferior en px. */
  readonly floatingBottomOffset = input<number | null>(null);
  /** Desplazamiento o padding personalizado para el panel flotante superior en px. */
  readonly floatingTopOffset = input<number | null>(null);

  /** Indica si el panel flotante derecho está activo. */
  readonly hasFloatingRight = computed(() => this.showFloatingRight() || this.floatingRightActions().length > 0);
  /** Indica si el panel flotante inferior está activo. */
  readonly hasFloatingBottom = computed(() => this.showFloatingBottom() || this.floatingBottomActions().length > 0);
  /** Indica si el panel flotante superior está activo. */
  readonly hasFloatingTop = computed(() => this.showFloatingTop() || this.floatingTopActions().length > 0);

  /** Relleno interno calculado para el borde derecho del código. */
  readonly padRight = signal(0);
  /** Relleno interno calculado para el borde inferior del código. */
  readonly padBottom = signal(0);
  /** Relleno interno calculado para el borde superior del código. */
  readonly padTop = signal(0);

  readonly floatingTopRef = viewChild<ElementRef<HTMLElement>>('floatingTopRef');
  readonly floatingRightRef = viewChild<ElementRef<HTMLElement>>('floatingRightRef');
  readonly floatingBottomRef = viewChild<ElementRef<HTMLElement>>('floatingBottomRef');

  /** Ítems personalizados para el menú contextual de clic derecho. */
  readonly contextMenuItems = input<SiremCodeEditorContextAction[]>([]);

  /** Emite al presionar una acción configurada en la barra. */
  readonly actionClick = output<SiremCodeEditorAction>();

  private readonly editorRef = viewChild<ElementRef<HTMLDivElement>>('editor');
  private readonly destroyRef = inject(DestroyRef);

  private view: EditorView | null = null;
  private syncing = false;

  // Compartimentos de CodeMirror para reconfiguración reactiva limpia.
  private readonly langCompartment = new Compartment();
  private readonly themeCompartment = new Compartment();
  private readonly editableCompartment = new Compartment();
  private readonly autocompleteCompartment = new Compartment();

  // Estado del cursor y documento
  readonly cursorLine = signal(1);
  readonly cursorCol = signal(1);
  readonly totalLines = signal(1);

  // Estado del overlay explicativo de hover (tras 2 segundos)
  readonly hoverCardVisible = signal(false);
  readonly hoverCardPos = signal({ x: 0, y: 0 });
  readonly activeHoverItem = signal<SiremCodeVariable | SiremCodeVariableProperty | null>(null);
  private hoverTimer: ReturnType<typeof setTimeout> | null = null;
  private currentHoverElement: HTMLElement | null = null;

  // Estado del menú contextual
  readonly contextMenuOpen = signal(false);
  readonly contextMenuPos = signal({ x: 0, y: 0 });

  readonly effectiveContextMenuItems = computed<SiremCodeEditorContextAction[]>(() => {
    const custom = this.contextMenuItems();
    if (custom && custom.length > 0) return custom;

    return [
      {
        id: 'suggest',
        label: 'Sugerir variables',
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
        id: 'select-all',
        label: 'Seleccionar todo',
        icon: 'fi-rr-cursor-text',
        shortcut: 'Ctrl+A',
        handler: (ed) => ed.selectAll(),
      },
      {
        id: 'copy',
        label: 'Copiar código',
        icon: 'fi-rr-copy',
        shortcut: 'Ctrl+C',
        handler: (ed) => navigator.clipboard?.writeText(ed.code()),
      },
      {
        id: 'sep2',
        label: '',
        separator: true,
      },
      {
        id: 'clear',
        label: 'Limpiar editor',
        icon: 'fi-rr-trash',
        handler: (ed) => ed.clear(),
      },
    ];
  });

  constructor() {
    // Sincroniza configuraciones reactivas de forma no destructiva preservando foco y selección.
    effect(() => {
      const lang = this.language();
      const isDark = this.dark();
      const isReadonly = this.readonly();
      const hasSuggestions = this.enableSuggestions();
      const vars = this.variables();

      const view = this.view;
      if (!view) return;

      view.dispatch({
        effects: [
          this.langCompartment.reconfigure(this.resolveLanguageExtension(lang)),
          this.themeCompartment.reconfigure(isDark ? oneDark : []),
          this.editableCompartment.reconfigure(EditorView.editable.of(!isReadonly)),
          this.autocompleteCompartment.reconfigure(this.resolveAutocompleteExtension(hasSuggestions, vars)),
        ],
      });
    });

    // Sincroniza ediciones externas del modelo (ej. cambios programáticos o reset de form).
    effect(() => {
      const next = this.code();
      const view = this.view;
      if (!view || this.syncing) return;
      if (view.state.doc.toString() === next) return;

      this.syncing = true;
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: next },
      });
      this.syncing = false;
    });

    // Reajusta las medidas de CodeMirror cuando se colapsan o expanden paneles o cambia el padding
    effect(() => {
      this.sidebarStartCollapsed();
      this.sidebarEndCollapsed();
      this.panelBottomCollapsed();
      this.fullMode();
      this.padRight();
      this.padBottom();
      this.padTop();

      queueMicrotask(() => {
        this.view?.requestMeasure();
      });
    });

    // Sincroniza y mide los paneles flotantes para actualizar el padding interno del editor
    effect(() => {
      const customRight = this.floatingRightOffset();
      const customBottom = this.floatingBottomOffset();
      const customTop = this.floatingTopOffset();

      if (!this.hasFloatingRight()) {
        this.padRight.set(0);
      } else if (customRight !== null) {
        this.padRight.set(customRight);
      }

      if (!this.hasFloatingBottom()) {
        this.padBottom.set(0);
      } else if (customBottom !== null) {
        this.padBottom.set(customBottom);
      }

      if (!this.hasFloatingTop()) {
        this.padTop.set(0);
      } else if (customTop !== null) {
        this.padTop.set(customTop);
      }
    });

    if (typeof window !== 'undefined' && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        let changed = false;
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          const rect = entry.contentRect;

          if (target === this.floatingRightRef()?.nativeElement && this.floatingRightOffset() === null) {
            const w = rect.width > 0 ? rect.width + 16 : 0;
            if (this.padRight() !== w) {
              this.padRight.set(w);
              changed = true;
            }
          } else if (target === this.floatingBottomRef()?.nativeElement && this.floatingBottomOffset() === null) {
            const h = rect.height > 0 ? rect.height + 14 : 0;
            if (this.padBottom() !== h) {
              this.padBottom.set(h);
              changed = true;
            }
          } else if (target === this.floatingTopRef()?.nativeElement && this.floatingTopOffset() === null) {
            const h = rect.height > 0 ? rect.height + 14 : 0;
            if (this.padTop() !== h) {
              this.padTop.set(h);
              changed = true;
            }
          }
        }
        if (changed) {
          this.view?.requestMeasure();
        }
      });

      effect(() => {
        const topEl = this.floatingTopRef()?.nativeElement;
        const rightEl = this.floatingRightRef()?.nativeElement;
        const bottomEl = this.floatingBottomRef()?.nativeElement;

        ro.disconnect();
        if (topEl) ro.observe(topEl);
        if (rightEl) ro.observe(rightEl);
        if (bottomEl) ro.observe(bottomEl);
      });

      this.destroyRef.onDestroy(() => ro.disconnect());
    }

    // Listener global para el hover de 2 segundos en el tooltip de autocompletado
    if (typeof window !== 'undefined') {
      const onPointerOver = (e: PointerEvent) => this.handlePointerOver(e);
      const onPointerOut = (e: PointerEvent) => this.handlePointerOut(e);
      const onWindowClick = () => {
        this.clearHoverTimer();
        this.hoverCardVisible.set(false);
      };

      window.addEventListener('pointerover', onPointerOver);
      window.addEventListener('pointerout', onPointerOut);
      window.addEventListener('click', onWindowClick);

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('pointerover', onPointerOver);
        window.removeEventListener('pointerout', onPointerOut);
        window.removeEventListener('click', onWindowClick);
      });
    }

    this.destroyRef.onDestroy(() => {
      this.clearHoverTimer();
      this.view?.destroy();
      this.view = null;
    });
  }

  ngAfterViewInit(): void {
    queueMicrotask(() => this.build());
  }

  /** Alterna el panel lateral izquierdo. */
  toggleSidebarStart(): void {
    this.sidebarStartCollapsed.set(!this.sidebarStartCollapsed());
  }

  /** Alterna el panel lateral derecho. */
  toggleSidebarEnd(): void {
    this.sidebarEndCollapsed.set(!this.sidebarEndCollapsed());
  }

  /** Alterna el panel inferior. */
  togglePanelBottom(): void {
    this.panelBottomCollapsed.set(!this.panelBottomCollapsed());
  }

  /** Ejecuta una acción de la barra e invoca su manejador si existe. */
  triggerAction(action: SiremCodeEditorAction): void {
    if (action.disabled) return;
    this.actionClick.emit(action);
    if (action.handler) {
      action.handler(this);
    }
  }

  /** Ejecuta una acción del menú contextual. */
  triggerContextAction(action: SiremCodeEditorContextAction): void {
    this.closeContextMenu();
    if (action.disabled) return;
    if (action.handler) {
      action.handler(this);
    }
  }

  /** Abre el menú contextual al hacer clic derecho en el editor. */
  onEditorContextMenu(event: MouseEvent): void {
    event.preventDefault();
    const x = Math.min(event.clientX, window.innerWidth - 220);
    const y = Math.min(event.clientY, window.innerHeight - 200);
    this.contextMenuPos.set({ x, y });
    this.contextMenuOpen.set(true);
  }

  /** Cierra el menú contextual. */
  closeContextMenu(): void {
    this.contextMenuOpen.set(false);
  }

  /** Abre programáticamente el overlay de sugerencias y autocompletado en el cursor. */
  triggerSuggestions(): void {
    if (this.view) {
      this.view.focus();
      startCompletion(this.view);
    }
  }

  /** Enfoca el editor de código. */
  focus(): void {
    this.view?.focus();
  }

  /** Selecciona todo el contenido del editor. */
  selectAll(): void {
    const view = this.view;
    if (!view) return;
    view.dispatch({
      selection: { anchor: 0, head: view.state.doc.length },
    });
    view.focus();
  }

  /** Inserta texto en la posición actual del cursor (o reemplaza la selección activa). */
  insertText(text: string): void {
    const view = this.view;
    if (!view) return;
    const selection = view.state.selection.main;
    view.dispatch({
      changes: { from: selection.from, to: selection.to, insert: text },
      selection: { anchor: selection.from + text.length },
    });
    view.focus();
  }

  /** Inserta una variable o ruta de propiedad (ej. `paciente.direccion`). */
  insertVariable(path: string): void {
    this.insertText(path);
  }

  /** Limpia el contenido del editor. */
  clear(): void {
    this.code.set('');
  }

  private resolveLanguageExtension(lang: SiremCodeLanguage): Extension {
    switch (lang) {
      case 'html':
        return html();
      case 'json':
        return json();
      case 'css':
        return css();
      default:
        return javascript({ typescript: true });
    }
  }

  private resolveAutocompleteExtension(
    hasSuggestions: boolean,
    rawVariables: SiremCodeVariable[] | Record<string, unknown>,
  ): Extension {
    if (!hasSuggestions) {
      return [];
    }

    const varList = normalizeVariables(rawVariables);

    const variableSource = (context: CompletionContext): CompletionResult | null => {
      // 1. Acceso a propiedades con punto (ej. "paciente." o "paciente.direccion.")
      const propAccess = context.matchBefore(/([a-zA-Z_$][a-zA-Z0-9_$]*\.)+([a-zA-Z_$][a-zA-Z0-9_$]*)?/);
      if (propAccess) {
        const fullMatched = propAccess.text;
        const lastDotIndex = fullMatched.lastIndexOf('.');
        const objectPath = fullMatched.slice(0, lastDotIndex).split('.').filter(Boolean);

        // Buscar recursivamente el objeto padre en la lista de variables
        let currentProps: SiremCodeVariableProperty[] | undefined = undefined;
        const root = varList.find((v) => v.name === objectPath[0]);
        if (root) {
          currentProps = root.properties;
          for (let i = 1; i < objectPath.length; i++) {
            const nextSegment = objectPath[i];
            const childProp = currentProps?.find((p) => p.name === nextSegment);
            currentProps = childProp?.properties;
            if (!currentProps) break;
          }
        }

        if (currentProps && currentProps.length > 0) {
          const from = propAccess.from + lastDotIndex + 1;
          const options: Completion[] = currentProps.map((prop) => {
            const typeLabel = prop.type || 'property';
            return {
              label: prop.name,
              type: typeLabel,
              detail: prop.detail || typeLabel,
              info: () => this.buildCompletionInfoElement(prop),
              boost: 90,
            };
          });
          return {
            from,
            options,
            validFor: /^[a-zA-Z0-9_$]*$/,
          };
        }
      }

      // 2. Variables raíz (al escribir el nombre o pulsar autocompletado explícito)
      const word = context.matchBefore(/[a-zA-Z_$][a-zA-Z0-9_$]*/);
      if (word || context.explicit) {
        if (varList.length === 0) return null;
        const from = word ? word.from : context.pos;
        const options: Completion[] = varList.map((item) => {
          const typeLabel = item.type || 'variable';
          return {
            label: item.name,
            type: typeLabel,
            detail: item.detail || typeLabel,
            info: () => this.buildCompletionInfoElement(item),
            boost: 95,
          };
        });
        return {
          from,
          options,
          validFor: /^[a-zA-Z0-9_$]*$/,
        };
      }

      return null;
    };

    return autocompletion({
      override: [variableSource],
      activateOnTyping: true,
      defaultKeymap: true,
    });
  }

  private buildCompletionInfoElement(item: SiremCodeVariable | SiremCodeVariableProperty): HTMLElement {
    const box = document.createElement('div');
    box.className = 'sirem-codeed-info-pane';

    const header = document.createElement('div');
    header.className = 'sirem-codeed-info-pane__header';

    const badge = document.createElement('span');
    badge.className = 'sirem-codeed-info-pane__badge';
    badge.setAttribute('data-type', item.type || 'variable');
    badge.textContent = item.type || 'variable';

    const title = document.createElement('strong');
    title.className = 'sirem-codeed-info-pane__title';
    title.textContent = item.name;

    header.appendChild(badge);
    header.appendChild(title);
    box.appendChild(header);

    if (item.detail) {
      const sub = document.createElement('div');
      sub.className = 'sirem-codeed-info-pane__detail';
      sub.textContent = item.detail;
      box.appendChild(sub);
    }

    if (item.description) {
      const desc = document.createElement('p');
      desc.className = 'sirem-codeed-info-pane__desc';
      desc.textContent = item.description;
      box.appendChild(desc);
    }

    if (item.example) {
      const ex = document.createElement('pre');
      ex.className = 'sirem-codeed-info-pane__example';
      ex.textContent = item.example;
      box.appendChild(ex);
    }

    return box;
  }

  private handlePointerOver(event: PointerEvent): void {
    const target = (event.target as HTMLElement)?.closest('.cm-tooltip-autocomplete li');
    if (!target) return;

    if (this.currentHoverElement === target) return;
    this.currentHoverElement = target as HTMLElement;
    this.clearHoverTimer();

    const labelNode = target.querySelector('.cm-completionLabel');
    const label = labelNode?.textContent?.trim() || '';
    if (!label) return;

    const matchedItem = this.findVariableOrProperty(label);
    if (!matchedItem) return;

    // Dispara el overlay enriquecido tras el retraso configurado (por defecto 2000 ms = 2 segundos)
    this.hoverTimer = setTimeout(() => {
      const rect = target.getBoundingClientRect();
      const x = Math.min(rect.right + 8, window.innerWidth - 300);
      const y = Math.max(16, Math.min(rect.top - 4, window.innerHeight - 260));

      this.hoverCardPos.set({ x, y });
      this.activeHoverItem.set(matchedItem);
      this.hoverCardVisible.set(true);
    }, this.suggestionsHoverDelayMs());
  }

  private handlePointerOut(event: PointerEvent): void {
    const related = event.relatedTarget as HTMLElement;
    if (this.currentHoverElement && !this.currentHoverElement.contains(related)) {
      this.clearHoverTimer();
      this.currentHoverElement = null;
      this.hoverCardVisible.set(false);
    }
  }

  private clearHoverTimer(): void {
    if (this.hoverTimer) {
      clearTimeout(this.hoverTimer);
      this.hoverTimer = null;
    }
  }

  private findVariableOrProperty(label: string): SiremCodeVariable | SiremCodeVariableProperty | null {
    const varList = normalizeVariables(this.variables());
    // Búsqueda en variables raíz
    const root = varList.find((v) => v.name === label);
    if (root) return root;

    // Búsqueda en propiedades anidadas
    for (const v of varList) {
      const found = this.searchPropertyRecursive(v.properties, label);
      if (found) return found;
    }
    return null;
  }

  private searchPropertyRecursive(
    props: SiremCodeVariableProperty[] | undefined,
    name: string,
  ): SiremCodeVariableProperty | null {
    if (!props) return null;
    for (const p of props) {
      if (p.name === name) return p;
      const child = this.searchPropertyRecursive(p.properties, name);
      if (child) return child;
    }
    return null;
  }

  private build(): void {
    const host = this.editorRef()?.nativeElement;
    if (!host || this.view) return;

    const initialCode = untracked(() => this.code());
    const initialLang = untracked(() => this.language());
    const initialDark = untracked(() => this.dark());
    const initialReadonly = untracked(() => this.readonly());
    const initialSuggestions = untracked(() => this.enableSuggestions());
    const initialVars = untracked(() => this.variables());

    const exts: Extension[] = [
      basicSetup,
      this.langCompartment.of(this.resolveLanguageExtension(initialLang)),
      this.themeCompartment.of(initialDark ? oneDark : []),
      this.editableCompartment.of(EditorView.editable.of(!initialReadonly)),
      this.autocompleteCompartment.of(this.resolveAutocompleteExtension(initialSuggestions, initialVars)),
      EditorView.updateListener.of((u) => {
        if (u.selectionSet || u.docChanged) {
          const pos = u.state.selection.main.head;
          const line = u.state.doc.lineAt(pos);
          this.cursorLine.set(line.number);
          this.cursorCol.set(pos - line.from + 1);
          this.totalLines.set(u.state.doc.lines);
        }

        if (!u.docChanged || this.syncing) return;
        const next = u.state.doc.toString();
        this.syncing = true;
        this.code.set(next);
        this.syncing = false;
      }),
    ];

    this.view = new EditorView({
      parent: host,
      state: EditorState.create({ doc: initialCode, extensions: exts }),
    });

    // Inicializa contador de líneas
    if (this.view) {
      this.totalLines.set(this.view.state.doc.lines);
    }
  }
}
