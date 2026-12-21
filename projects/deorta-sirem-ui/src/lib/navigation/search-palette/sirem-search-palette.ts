import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { SiremAutofocusDirective } from '../../directives/autofocus/sirem-autofocus.directive';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';
import {
  observeSiremViewport,
  readSiremVisualViewport,
  type SiremVisualViewportMetrics,
} from '../../overlays/overlay/sirem-visual-viewport';

/** Sub-ítem o acción secundaria dentro de un resultado de la paleta. */
export interface SiremPaletteSubItem {
  /** Identificador único opcional. */
  id?: string | number;
  /** Texto del sub-ítem. */
  label: string;
  /** Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-eye'). */
  icon?: string;
  /** Descripción secundaria o aclaratoria. */
  description?: string;
  /** Contexto o badge adicional. */
  hint?: string;
  /** Datos adicionales asociados. */
  data?: unknown;
}

/** Acción opcional adjunta a un badge de la paleta (máximo 3 por badge). */
export interface SiremPaletteBadgeAction {
  /** Texto accesible/tooltip y visible si la acción no tiene `icon`. */
  label: string;
  /** Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-trash'). */
  icon?: string;
  /** Datos arbitrarios asociados a la acción. */
  data?: unknown;
  /** Deshabilita el botón de la acción. */
  disabled?: boolean;
}

/** Configuración de badges para la paleta. */
export interface SiremPaletteBadge {
  /** Texto del badge. */
  label: string;
  /** Icono opcional. */
  icon?: string;
  /** Variante o estilo del badge. */
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'accent';
  /** Datos adicionales. */
  data?: unknown;
  /** Botones de acción al lado del badge (se muestran como máximo 3). */
  actions?: SiremPaletteBadgeAction[];
}

/** Evento emitido al pulsar una acción de un badge. */
export interface SiremPaletteBadgeActionEvent {
  /** Badge que contiene la acción. */
  badge: SiremPaletteBadge;
  /** Acción pulsada. */
  action: SiremPaletteBadgeAction;
  /** Índice de la acción dentro del badge. */
  actionIndex: number;
  /** Índice del badge dentro de `badges`. */
  badgeIndex: number;
  /** Evento de clic original. */
  event: MouseEvent;
}

/** Mensaje o aviso mostrado debajo del buscador de la paleta. */
export interface SiremPaletteMessage {
  /** Texto del mensaje. */
  text: string;
  /** Tono visual. */
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'neutral';
  /** Icono opcional (clase de Flaticon UIcons). */
  icon?: string;
  /** Datos adicionales del mensaje. */
  data?: unknown;
}

/** Variante visual del botón de acción de la paleta. */
export type SiremPaletteActionVariant = 'primary' | 'secondary' | 'ghost';

/**
 * Configuración del botón multipropósito junto al buscador de la paleta.
 *
 * Permite mostrarlo u ocultarlo (omitir `actionButton` o pasar `null`), cambiar
 * su texto, icono, variante y estado deshabilitado. Al pulsarlo se emite
 * `actionPressed` con el query actual y los resultados filtrados para que el
 * consumidor decida si aplica filtros, busca, ejecuta una acción u otra.
 */
export interface SiremPaletteActionButton {
  /** Texto visible del botón (y accesible si no se define `ariaLabel`). */
  label: string;
  /** Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-search'). */
  icon?: string;
  /** Texto accesible/tooltip; si se omite usa `label`. */
  ariaLabel?: string;
  /** Muestra solo el icono (si hay icono); el texto sigue disponible vía `label`/`ariaLabel`. */
  iconOnly?: boolean;
  /** Variante visual del botón ('secondary' por defecto). */
  variant?: SiremPaletteActionVariant;
  /** Deshabilita el botón: no recibe clics ni emite `actionPressed`. */
  disabled?: boolean;
  /** Datos adicionales asociados al botón. */
  data?: unknown;
}

/** Evento emitido al pulsar el botón de acción de la paleta. */
export interface SiremPaletteActionEvent {
  /** Configuración del botón pulsado. */
  button: SiremPaletteActionButton;
  /** Texto actual del buscador. */
  query: string;
  /** Resultados filtrados visibles en el momento de la pulsación. */
  items: SiremPaletteItem[];
  /** Evento de clic original. */
  event: MouseEvent;
}

/** Regla de cierre al seleccionar: booleano global o función según el contenido. */
export type SiremPaletteCloseOnSelect =
  | boolean
  | ((item: SiremPaletteItem, subItem?: SiremPaletteSubItem) => boolean);

/** Disposición de los badges dentro de la paleta. */
export type SiremPaletteBadgePosition = 'above-title' | 'above-input' | 'below-input';

/** Disposición de los sub-ítems dentro del ítem. */
export type SiremPaletteSubItemsLayout = 'horizontal' | 'vertical';

/** Resultado seleccionable de la paleta (paciente, factura, placa, acción…). */
export interface SiremPaletteItem {
  /** Texto principal del resultado. */
  label: string;
  /** Icono del resultado (clase de Flaticon UIcons, ej. 'fi fi-rr-user'). */
  icon?: string;
  /** Descripción detallada bajo el título. */
  description?: string;
  /** Contexto secundario (ruta, tipo, sede…). */
  hint?: string;
  /** Sección a la que pertenece el resultado. */
  group?: string;
  /** Sub-ítems o acciones secundarias asociadas al ítem. */
  subItems?: SiremPaletteSubItem[];
  /**
   * Disposición de los sub-ítems ('horizontal' por defecto o 'vertical').
   * En horizontal, las flechas ← y → navegan entre los sub-ítems del ítem activo.
   */
  subItemsLayout?: SiremPaletteSubItemsLayout;
  /** Sub-ítem seleccionado activamente al confirmar. */
  selectedSubItem?: SiremPaletteSubItem;
  /** Datos arbitrarios asociados al ítem. */
  data?: unknown;
}

/**
 * Buscador global estilo paleta de comandos (`sirem-search-palette`).
 *
 * Se abre con `Ctrl+K` / `Cmd+K` desde cualquier vista. Admite:
 * - Iconos y descripciones personalizadas por ítem.
 * - Sub-ítems configurables con disposición horizontal o vertical por cada ítem.
 * - En sub-ítems horizontales, navegación gestual con flechas laterales (← y →).
 * - En sub-ítems verticales, navegación continua con flechas ↑ y ↓.
 * - El buscador recibe el foco automáticamente al abrirse la paleta.
 * - Botón de acción opcional y personalizable junto al buscador (aplicar,
 *   buscar, exportar…), con icono, variante y estado deshabilitado.
 * - En móvil sigue el viewport visible (`visualViewport`): se compacta y
 *   ajusta su altura cuando aparece el teclado, con scroll interno en opciones.
 *
 * Uso:
 * ```html
 * <sirem-search-palette
 *   [(open)]="paleta"
 *   [items]="resultados"
 *   [actionButton]="{ label: 'Aplicar', icon: 'fi fi-rr-check', variant: 'primary' }"
 *   (actionPressed)="aplicar($event)"
 *   (selected)="ir($event)"
 *   (subItemSelected)="ejecutarSubAccion($event)"
 * />
 * ```
 */
@Component({
  selector: 'sirem-search-palette',
  standalone: true,
  imports: [SiremAutofocusDirective, NgTemplateOutlet],
  styleUrl: './sirem-search-palette.scss',
  template: `
    @if (open()) {
      <div
        class="sirem-palette"
        [class.sirem-palette--compact]="viewport().keyboardOpen"
        [style.width.px]="viewport().width || null"
        [style.height.px]="viewport().height || null"
        [style.transform]="
          viewport().width
            ? 'translate3d(' + viewport().left + 'px, ' + viewport().top + 'px, 0)'
            : null
        "
      >
        <div
          class="sirem-palette__backdrop"
          (click)="close()"
          aria-hidden="true"
        ></div>
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Búsqueda global"
          class="sirem-palette__panel"
        >
          @if (badges() && badges().length && badgePosition() === 'above-title') {
            <div class="sirem-palette__badges sirem-palette__badges--above-title">
              @for (badge of badges(); track badge.label + $index; let bi = $index) {
                <ng-container
                  *ngTemplateOutlet="badgeTpl; context: { $implicit: badge, index: bi }"
                />
              }
            </div>
          }

          @if (title()) {
            <span class="sirem-palette__title-island">
              <span>{{ title() }}</span>
            </span>
          }

          @if (badges() && badges().length && badgePosition() === 'above-input') {
            <div class="sirem-palette__badges sirem-palette__badges--above-input">
              @for (badge of badges(); track badge.label + $index; let bi = $index) {
                <ng-container
                  *ngTemplateOutlet="badgeTpl; context: { $implicit: badge, index: bi }"
                />
              }
            </div>
          }

          <div class="sirem-palette__bar">
            <span aria-hidden="true" class="sirem-palette__icon">⌕</span>
            <input
              type="text"
              [value]="query()"
              (input)="onQuery($event)"
              (keydown)="onInputKeydown($event)"
              (keyup)="onInputKeyup($event)"
              [placeholder]="resolvedPlaceholder()"
              [attr.aria-label]="resolvedSearchAria()"
              class="sirem-palette__input"
              siremAutofocus
            />
            @if (actionButton(); as action) {
              <button
                type="button"
                class="sirem-palette__action"
                [class.sirem-palette__action--primary]="action.variant === 'primary'"
                [class.sirem-palette__action--ghost]="action.variant === 'ghost'"
                [class.sirem-palette__action--icon-only]="!!action.icon && !!action.iconOnly"
                [disabled]="!!action.disabled"
                [attr.aria-label]="action.ariaLabel || action.label"
                [attr.title]="action.ariaLabel || action.label"
                (click)="onActionClick($event)"
              >
                @if (action.icon) {
                  <i [class]="action.icon" aria-hidden="true"></i>
                }
                @if (!action.iconOnly || !action.icon) {
                  <span class="sirem-palette__action-label">{{ action.label }}</span>
                }
              </button>
            }
            <kbd class="sirem-palette__kbd">ESC</kbd>
          </div>

          @if (description() || resolvedMessages().length) {
            <div class="sirem-palette__search-info">
              @if (description()) {
                <p class="sirem-palette__search-description">{{ description() }}</p>
              }
              @if (resolvedMessages().length) {
                <div class="sirem-palette__messages">
                  @for (msg of resolvedMessages(); track msg.text + $index) {
                    <div
                      [class]="'sirem-palette__message sirem-palette__message--' + (msg.variant ?? 'neutral')"
                      [attr.role]="msg.variant === 'danger' ? 'alert' : null"
                    >
                      @if (msg.icon) {
                        <i [class]="msg.icon" aria-hidden="true"></i>
                      }
                      <span>{{ msg.text }}</span>
                    </div>
                  }
                </div>
              }
            </div>
          }

          @if (badges() && badges().length && badgePosition() === 'below-input') {
            <div class="sirem-palette__badges sirem-palette__badges--below-input">
              @for (badge of badges(); track badge.label + $index; let bi = $index) {
                <ng-container
                  *ngTemplateOutlet="badgeTpl; context: { $implicit: badge, index: bi }"
                />
              }
            </div>
          }

          <ul
            #listContainer
            role="listbox"
            aria-label="Resultados"
            class="sirem-palette__list"
          >
            @for (item of filtered(); track item.label + (item.group ?? '') + $index; let i = $index) {
              <li
                role="option"
                [attr.aria-selected]="i === active() && activeSub() === null"
                class="sirem-palette__entry"
              >
                <div
                  class="sirem-palette__option"
                  [class.sirem-palette__option--active]="i === active() && activeSub() === null"
                  [attr.tabindex]="i === active() && activeSub() === null ? 0 : -1"
                  (click)="choose(item)"
                  (mouseenter)="setActive(i)"
                  (focus)="setActive(i)"
                >
                  @if (item.icon) {
                    <span class="sirem-palette__icon-wrapper" aria-hidden="true">
                      <i [class]="item.icon"></i>
                    </span>
                  }
                  <div class="sirem-palette__content">
                    <div class="sirem-palette__title-row">
                      <span class="sirem-palette__label">{{ item.label }}</span>
                      @if (item.group) {
                        <span class="sirem-palette__group">{{ item.group }}</span>
                      }
                      @if (item.hint) {
                        <span class="sirem-palette__hint">{{ item.hint }}</span>
                      }
                    </div>
                    @if (item.description) {
                      <span class="sirem-palette__description">{{ item.description }}</span>
                    }
                  </div>
                </div>

                @if (item.subItems && item.subItems.length) {
                  <div
                    class="sirem-palette__subitems"
                    [class.sirem-palette__subitems--vertical]="item.subItemsLayout === 'vertical'"
                    [class.sirem-palette__subitems--horizontal]="item.subItemsLayout !== 'vertical'"
                    role="group"
                    [attr.aria-label]="'Sub-elementos de ' + item.label"
                  >
                    @for (sub of item.subItems; track sub.label + $index; let j = $index) {
                      <button
                        type="button"
                        class="sirem-palette__subitem"
                        [class.sirem-palette__subitem--active]="i === active() && j === activeSub()"
                        [attr.tabindex]="i === active() && j === activeSub() ? 0 : -1"
                        (click)="chooseSubItem(item, sub, $event)"
                        (mouseenter)="setSubActive(i, j)"
                        (focus)="setSubActive(i, j)"
                      >
                        @if (sub.icon) {
                          <i [class]="sub.icon" aria-hidden="true"></i>
                        }
                        <span>{{ sub.label }}</span>
                        @if (sub.hint) {
                          <span class="sirem-palette__subitem-hint">{{ sub.hint }}</span>
                        }
                      </button>
                    }
                  </div>
                }
              </li>
            } @empty {
              <li class="sirem-palette__empty">
                {{ resolvedEmptyText() }}
              </li>
            }
          </ul>
        </div>
      </div>
    }

    <ng-template #badgeTpl let-badge let-badgeIndex="index">
      <span [class]="'sirem-palette__badge sirem-palette__badge--' + (badge.variant ?? 'neutral')">
        @if (badge.icon) {
          <i [class]="badge.icon" aria-hidden="true"></i>
        }
        <span class="sirem-palette__badge-label">{{ badge.label }}</span>
        @for (action of badgeActions(badge); track action.label + $index; let ai = $index) {
          <button
            type="button"
            class="sirem-palette__badge-action"
            [disabled]="!!action.disabled"
            [attr.aria-label]="action.label"
            [attr.title]="action.label"
            (click)="onBadgeAction($event, badge, action, ai, badgeIndex)"
          >
            @if (action.icon) {
              <i [class]="action.icon" aria-hidden="true"></i>
            } @else {
              <span class="sirem-palette__badge-action-text">{{ action.label }}</span>
            }
          </button>
        }
      </span>
    </ng-template>
  `,
})
export class SiremSearchPalette {
  private readonly i18n = inject(SiremI18nService, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  /** Entradas buscables (título, sección, icono, ruta, descripción, sub-ítems). */
  readonly items = input<SiremPaletteItem[]>([]);
  /** Texto de ejemplo del buscador. Si se omite, usa la traducción de `searchPalette.placeholder`. */
  readonly placeholder = input<string>();
  /** Controla la visibilidad de la paleta, con enlace de dos vías. */
  readonly open = model(false);
  /** Título opcional en la isla superior de título. */
  readonly title = input<string>('');
  /** Badges opcionales a mostrar. */
  readonly badges = input<SiremPaletteBadge[]>([]);
  /** Posición de los badges ('above-title' | 'above-input' | 'below-input'). */
  readonly badgePosition = input<SiremPaletteBadgePosition>('above-input');
  /** Descripción opcional mostrada justo debajo del buscador. */
  readonly description = input<string>('');
  /** Mensajes o avisos opcionales bajo el buscador (texto simple o SiremPaletteMessage). */
  readonly messages = input<Array<string | SiremPaletteMessage>>([]);
  /**
   * Controla si la paleta se cierra al elegir un ítem o sub-ítem (clic o Enter).
   * `true` (defecto) cierra, `false` la mantiene abierta o una función
   * `(item, subItem?) => boolean` decide según el contenido seleccionado.
   */
  readonly closeOnSelect = input<SiremPaletteCloseOnSelect>(true);
  /**
   * Botón de acción opcional junto al buscador. Si se omite o es `null` no se
   * muestra. Configura `label`, `icon`, `variant`, `disabled`, etc.
   */
  readonly actionButton = input<SiremPaletteActionButton | null>(null);

  protected readonly resolvedPlaceholder = computed(() => {
    const custom = this.placeholder();
    if (custom !== undefined) return custom;
    return this.i18n ? this.i18n.t('searchPalette.placeholder') : 'Buscar pacientes, facturas, placas…';
  });

  protected readonly resolvedSearchAria = computed(() => {
    return this.i18n ? this.i18n.t('searchPalette.searchAria') : 'Buscar';
  });

  /** Normaliza descripciones y mensajes bajo el buscador. */
  protected readonly resolvedMessages = computed<SiremPaletteMessage[]>(() =>
    this.messages().map((message) => (typeof message === 'string' ? { text: message } : message)),
  );

  protected readonly resolvedEmptyText = computed(() => {
    const q = this.query();
    return this.i18n
      ? this.i18n.t('searchPalette.noResults', { query: q })
      : `Sin resultados para “${q}”.`;
  });

  /** Se emite con la entrada elegida. */
  readonly selected = output<SiremPaletteItem>();
  /** Se emite cuando se elige específicamente un sub-ítem. */
  readonly subItemSelected = output<{ item: SiremPaletteItem; subItem: SiremPaletteSubItem }>();
  /** Se emite al pulsar una acción asociada a un badge. */
  readonly badgeActionPressed = output<SiremPaletteBadgeActionEvent>();
  /** Se emite al pulsar el botón de acción del buscador. */
  readonly actionPressed = output<SiremPaletteActionEvent>();
  /** Se emite cada vez que se presiona o suelta una tecla en el buscador, junto con el query actual. */
  readonly keyAction = output<{ action: 'keydown' | 'keyup'; event: KeyboardEvent; query: string }>();

  readonly query = signal('');
  readonly active = signal(0);
  readonly activeSub = signal<number | null>(null);
  /** Geometría del viewport visible; sigue al teclado móvil y al zoom. */
  readonly viewport = signal<SiremVisualViewportMetrics>(readSiremVisualViewport());

  private readonly listRef = viewChild<ElementRef<HTMLElement>>('listContainer');

  constructor() {
    const sync = () => {
      const next = readSiremVisualViewport();
      const prev = this.viewport();
      if (
        prev.left === next.left &&
        prev.top === next.top &&
        prev.width === next.width &&
        prev.height === next.height &&
        prev.keyboardOpen === next.keyboardOpen
      ) {
        return;
      }
      this.viewport.set(next);
      if (this.open()) this.scrollActiveIntoView();
    };
    this.destroyRef.onDestroy(observeSiremViewport(sync));
  }

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.items();
    const list = q
      ? all.filter(
          (i) =>
            i.label.toLowerCase().includes(q) ||
            (i.description && i.description.toLowerCase().includes(q)) ||
            (i.group && i.group.toLowerCase().includes(q)) ||
            (i.subItems &&
              i.subItems.some(
                (s) =>
                  s.label.toLowerCase().includes(q) ||
                  (s.description && s.description.toLowerCase().includes(q)),
              )),
        )
      : all;
    return list.slice(0, 30);
  });

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.open.set(true);
      return;
    }
    if (!this.open()) return;

    // El botón de acción conserva su comportamiento nativo con Enter/Espacio.
    if (
      (event.key === 'Enter' || event.key === ' ') &&
      event.target instanceof HTMLElement &&
      event.target.closest('.sirem-palette__action')
    ) {
      return;
    }

    const list = this.filtered();
    if (!list.length) return;

    const currentItem = list[this.active()];
    const subItems = currentItem?.subItems ?? [];
    const isVerticalSub = currentItem?.subItemsLayout === 'vertical';

    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (isVerticalSub && subItems.length) {
        if (this.activeSub() === null) {
          this.activeSub.set(0);
        } else if (this.activeSub()! < subItems.length - 1) {
          this.activeSub.update((s) => s! + 1);
        } else {
          this.active.update((i) => Math.min(i + 1, list.length - 1));
          this.activeSub.set(null);
        }
      } else {
        this.active.update((i) => Math.min(i + 1, list.length - 1));
        this.activeSub.set(null);
      }
      this.scrollActiveIntoView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (isVerticalSub && subItems.length && this.activeSub() !== null) {
        if (this.activeSub()! > 0) {
          this.activeSub.update((s) => s! - 1);
        } else {
          this.activeSub.set(null);
        }
      } else {
        if (this.active() > 0) {
          const prevItem = list[this.active() - 1];
          this.active.update((i) => i - 1);
          if (prevItem?.subItemsLayout === 'vertical' && prevItem.subItems?.length) {
            this.activeSub.set(prevItem.subItems.length - 1);
          } else {
            this.activeSub.set(null);
          }
        }
      }
      this.scrollActiveIntoView();
    } else if (event.key === 'ArrowRight') {
      if (!isVerticalSub && subItems.length) {
        event.preventDefault();
        if (this.activeSub() === null) {
          this.activeSub.set(0);
        } else if (this.activeSub()! < subItems.length - 1) {
          this.activeSub.update((s) => s! + 1);
        }
        this.scrollActiveIntoView();
      }
    } else if (event.key === 'ArrowLeft') {
      if (!isVerticalSub && this.activeSub() !== null) {
        event.preventDefault();
        if (this.activeSub()! > 0) {
          this.activeSub.update((s) => s! - 1);
        } else {
          this.activeSub.set(null);
        }
        this.scrollActiveIntoView();
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (this.activeSub() !== null && subItems[this.activeSub()!]) {
        this.chooseSubItem(currentItem, subItems[this.activeSub()!]);
      } else if (currentItem) {
        this.choose(currentItem);
      }
    }
  }

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(0);
    this.activeSub.set(null);
    this.scrollActiveIntoView();
  }

  onInputKeydown(event: KeyboardEvent): void {
    this.keyAction.emit({ action: 'keydown', event, query: this.query() });
  }

  onInputKeyup(event: KeyboardEvent): void {
    this.keyAction.emit({ action: 'keyup', event, query: this.query() });
  }

  setActive(index: number): void {
    this.active.set(index);
    this.activeSub.set(null);
    this.scrollActiveIntoView();
  }

  setSubActive(itemIndex: number, subIndex: number): void {
    this.active.set(itemIndex);
    this.activeSub.set(subIndex);
    this.scrollActiveIntoView();
  }

  private scrollActiveIntoView(): void {
    if (typeof setTimeout === 'undefined') return;
    setTimeout(() => {
      const list = this.listRef()?.nativeElement;
      if (!list) return;
      const activeEl = list.querySelector(
        '.sirem-palette__subitem--active, .sirem-palette__option--active, .sirem-palette__entry[aria-selected="true"]',
      ) as HTMLElement | null;
      if (activeEl && typeof activeEl.scrollIntoView === 'function') {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }, 0);
  }

  /** Acciones visibles de un badge (máximo 3 botones). */
  badgeActions(badge: SiremPaletteBadge): SiremPaletteBadgeAction[] {
    return (badge.actions ?? []).slice(0, 3);
  }

  /** Gestiona el clic en el botón de acción del buscador y emite el evento. */
  onActionClick(event: MouseEvent): void {
    const button = this.actionButton();
    if (!button || button.disabled) return;
    this.actionPressed.emit({
      button,
      query: this.query(),
      items: this.filtered(),
      event,
    });
  }

  /** Gestiona el clic en una acción de badge y emite el evento. */
  onBadgeAction(
    event: MouseEvent,
    badge: SiremPaletteBadge,
    action: SiremPaletteBadgeAction,
    actionIndex: number,
    badgeIndex: number,
  ): void {
    event.stopPropagation();
    if (action.disabled) return;
    this.badgeActionPressed.emit({ badge, action, actionIndex, badgeIndex, event });
  }

  choose(item: SiremPaletteItem): void {
    this.selected.emit(item);
    if (this.shouldClose(item)) this.close();
  }

  chooseSubItem(item: SiremPaletteItem, subItem: SiremPaletteSubItem, event?: Event): void {
    event?.stopPropagation();
    this.subItemSelected.emit({ item, subItem });
    this.selected.emit({ ...item, selectedSubItem: subItem });
    if (this.shouldClose(item, subItem)) this.close();
  }

  private shouldClose(item: SiremPaletteItem, subItem?: SiremPaletteSubItem): boolean {
    const rule = this.closeOnSelect();
    return typeof rule === 'function' ? rule(item, subItem) : rule;
  }

  close(): void {
    this.open.set(false);
    this.query.set('');
    this.active.set(0);
    this.activeSub.set(null);
  }
}
