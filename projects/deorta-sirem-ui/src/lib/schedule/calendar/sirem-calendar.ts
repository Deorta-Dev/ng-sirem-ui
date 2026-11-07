import { Component, computed, effect, inject, input, model, output, signal } from '@angular/core';
import { SiremOverlayTrigger } from '../../overlays/overlay/sirem-overlay-trigger';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/** Evento de agenda. `color` acepta cualquier color CSS (p. ej. `#26272b`). */
export interface SiremCalendarEvent {
  /** Día en ISO `yyyy-MM-dd`. */
  date: string;
  label: string;
  color?: string;
}

export type SiremCalendarSize = 'small' | 'medium' | 'large';
/** Variante visual del calendario. */
export type SiremCalendarVariant = 'card' | 'plain';

interface DayCell {
  iso: string | null;
  day: number | null;
  today: boolean;
  selected: boolean;
  /** Día marcado como no disponible (se pinta rayado). */
  striped: boolean;
  dots: string[];
  events: SiremCalendarEvent[];
}

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const MONTHS_SHORT = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];

/**
 * Calendario mensual único de agenda (`ScheduleListComponent`) con tres tamaños:
 * - `small`: compacto para popups (p. ej. `sirem-date-field`) y vistas densas.
 * - `medium`: vista normal con puntos de estado por día.
 * - `large`: tipo Google Calendar, celdas amplias con etiquetas de eventos.
 *
 * Los tres navegan fácil entre meses y años: flechas ‹ ›, botón Hoy y
 * selector de mes/año (toca el título). Día seleccionado en doble vía.
 *
 * ## Variante
 * - `variant="card"` (defecto): caja con marco, fondo y cabecera de navegación.
 * - `variant="plain"`: sin marco ni fondo, para incrustar sobre una tarjeta de
 *   color. Los días se pintan en círculo: acento lima si el día tiene eventos,
 *   tinta el seleccionado y rayado el no disponible.
 *
 * Uso:
 * ```html
 * <sirem-calendar size="small" [events]="citas" [(selected)]="dia" (dayPressed)="ver($event)" />
 * <sirem-calendar variant="plain" size="small" [events]="citas" />
 * ```
 */
@Component({
  selector: 'sirem-calendar',
  standalone: true,
  imports: [SiremOverlayTrigger],
  styleUrl: './sirem-calendar.scss',
  template: `
    <div
      class="sirem-cal"
      [class.sirem-cal--small]="size() === 'small'"
      [class.sirem-cal--medium]="size() === 'medium'"
      [class.sirem-cal--large]="size() === 'large'"
      [class.sirem-cal--plain]="variant() === 'plain'"
    >
      <div class="sirem-cal__head">
        <button
          type="button"
          [siremOverlay]="pickerTpl"
          [open]="pickerOpen()"
          (openChange)="pickerOpen.set($event)"
          siremOverlayTrigger="click"
          siremOverlayPlacement="bottom-start"
          [siremOverlayLockScroll]="true"
          aria-haspopup="dialog"
          aria-label="Elegir mes y año"
          class="sirem-cal__title"
        >
          {{ titleShort() }}
        </button>
        <button
          type="button"
          (click)="go(-1)"
          [attr.aria-label]="labelPrevMonth()"
          class="sirem-cal__nav"
        >
          ‹
        </button>
        <button
          type="button"
          (click)="go(1)"
          [attr.aria-label]="labelNextMonth()"
          class="sirem-cal__nav"
        >
          ›
        </button>

      </div>

      <div
        class="sirem-cal__week"
        aria-hidden="true"
      >
        @for (d of weekDays; track d) {
          <span>{{ size() === 'large' ? d.long : d.short }}</span>
        }
      </div>

      <div class="sirem-cal__grid" role="grid" aria-label="Calendario">
        @for (cell of cells(); track cell.iso ?? 'blank-' + $index) {
          @if (cell.iso) {
            @if (size() === 'large') {
              <button
                type="button"
                role="gridcell"
                (click)="pick(cell.iso)"
                [attr.aria-label]="cell.iso"
                [attr.aria-pressed]="cell.selected"
                class="sirem-cal__cell"
                [class.sirem-cal__cell--selected]="cell.selected"
                [class.sirem-cal__cell--striped]="cell.striped"
              >
                <span
                  class="sirem-cal__cell-day"
                  [class.sirem-cal__cell-day--today]="cell.today"
                >
                  {{ cell.day }}
                </span>
                @for (ev of cell.events.slice(0, 2); track ev.label + ev.date) {
                  <span
                    class="sirem-cal__event"
                    [style.background]="ev.color ?? '#26272b'"
                  >
                    {{ ev.label }}
                  </span>
                }
                @if (cell.events.length > 2) {
                  <span class="sirem-cal__more">
                    +{{ cell.events.length - 2 }} más
                  </span>
                }
              </button>
            } @else {
              <button
                type="button"
                role="gridcell"
                (click)="pick(cell.iso)"
                [attr.aria-label]="cell.iso"
                [attr.aria-pressed]="cell.selected"
                class="sirem-cal__day"
                [class.sirem-cal__day--selected]="cell.selected"
                [class.sirem-cal__day--today]="cell.today && !cell.selected"
                [class.sirem-cal__day--striped]="cell.striped"
                [class.sirem-cal__day--has-events]="cell.dots.length > 0"
              >
                {{ cell.day }}
                @if (size() !== 'small' && variant() !== 'plain') {
                  <span class="sirem-cal__dots" aria-hidden="true">
                    @for (dot of cell.dots; track dot + $index) {
                      <span class="sirem-cal__dot" [style.background]="dot"></span>
                    }
                  </span>
                }
              </button>
            }
          } @else {
            <span aria-hidden="true"></span>
          }
        }
      </div>

      @if (legend().length && size() !== 'small' && variant() !== 'plain') {
        <div class="sirem-cal__legend">
          @for (entry of legend(); track entry.label) {
            <span class="sirem-cal__legend-item">
              <span
                class="sirem-cal__legend-dot"
                [style.background]="entry.color"
                aria-hidden="true"
              ></span>
              {{ entry.label }}
            </span>
          }
        </div>
      }
    </div>

    <!--
      Selector de mes y anio en la capa de overlays: asi no lo recorta el
      overflow de la celda, de la card o de una tabla.
    -->
    <ng-template #pickerTpl>
      <div
        role="dialog"
        aria-label="Selector de mes y año"
        class="sirem-cal__picker"
      >
        <div class="sirem-cal__year">
          <button
            type="button"
            (click)="goYear(-1)"
            [attr.aria-label]="labelPrevYear()"
            class="sirem-cal__year-btn"
          >
            ‹
          </button>
          <span class="sirem-cal__year-label">{{ year() }}</span>
          <button
            type="button"
            (click)="goYear(1)"
            [attr.aria-label]="labelNextYear()"
            class="sirem-cal__year-btn"
          >
            ›
          </button>
        </div>
        <div class="sirem-cal__months">
          @for (m of monthNames; track m; let i = $index) {
            <button
              type="button"
              (click)="pickMonth(i)"
              [attr.aria-pressed]="i === month()"
              class="sirem-cal__month"
              [class.sirem-cal__month--current]="i === month()"
            >
              {{ m.slice(0, 3) }}
            </button>
          }
        </div>
      </div>
    </ng-template>
  `,
})
export class SiremCalendar {
  private readonly i18n = inject(SiremI18nService, { optional: true });

  protected readonly labelPrevMonth = computed(() => this.i18n ? this.i18n.t('calendar.prevMonth') : 'Mes anterior');
  protected readonly labelNextMonth = computed(() => this.i18n ? this.i18n.t('calendar.nextMonth') : 'Mes siguiente');
  protected readonly labelPrevYear = computed(() => this.i18n ? this.i18n.t('calendar.prevYear') : 'Año anterior');
  protected readonly labelNextYear = computed(() => this.i18n ? this.i18n.t('calendar.nextYear') : 'Año siguiente');

  /** Eventos a pintar (fecha ISO, etiqueta y color). */
  readonly events = input<SiremCalendarEvent[]>([]);
  /** Leyenda estado → color (p. ej. Confirmada, Pendiente, Cancelada). */
  readonly legend = input<{ label: string; color: string }[]>([]);
  /** Tamaño: small (popups), medium (normal), large (tipo Google Calendar). */
  readonly size = input<SiremCalendarSize>('medium');
  /**
   * Variante visual: `card` (defecto, con marco y cabecera) o `plain` (sin
   * marco ni fondo, días en círculo, para una tarjeta de color).
   */
  readonly variant = input<SiremCalendarVariant>('card');
  /**
   * Días no disponibles (`yyyy-MM-dd`): se pintan con el patrón rayado
   * (`--sirem-hatch`), como la referencia de dashboard Bento.
   */
  readonly stripedDays = input<string[]>([]);
  /** Día seleccionado en ISO. */
  readonly selected = model<string | null>(null);

  /** Se emite con la fecha ISO del día pulsado. */
  readonly dayPressed = output<string>();

  readonly weekDays = [
    { short: 'L', long: 'Lun' },
    { short: 'M', long: 'Mar' },
    { short: 'M', long: 'Mié' },
    { short: 'J', long: 'Jue' },
    { short: 'V', long: 'Vie' },
    { short: 'S', long: 'Sáb' },
    { short: 'D', long: 'Dom' },
  ];
  readonly monthNames = MONTHS;

  private readonly cursor = signal(startOfMonth(new Date()));
  readonly pickerOpen = signal(false);

  constructor() {
    effect(() => {
      const sel = this.selected();
      if (sel) {
        const parts = sel.split('-');
        if (parts.length === 3) {
          const y = Number(parts[0]);
          const m = Number(parts[1]) - 1;
          const d = Number(parts[2]);
          if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
            const date = new Date(y, m, d);
            if (!Number.isNaN(date.getTime())) {
              this.cursor.set(startOfMonth(date));
            }
          }
        }
      }
    });
  }

  readonly monthLabel = computed(() =>
    new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' }).format(this.cursor()),
  );
  /** Título corto estilo "Abr 2022". */
  readonly titleShort = computed(() => {
    const c = this.cursor();
    return `${MONTHS_SHORT[c.getMonth()]} ${c.getFullYear()}`;
  });
  readonly month = computed(() => this.cursor().getMonth());
  readonly year = computed(() => this.cursor().getFullYear());

  private readonly eventsByDay = computed(() => {
    const map = new Map<string, SiremCalendarEvent[]>();
    for (const e of this.events()) {
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    }
    return map;
  });

  readonly cells = computed<DayCell[]>(() => {
    const base = this.cursor();
    const year = base.getFullYear();
    const month = base.getMonth();
    const first = new Date(year, month, 1);
    // Lunes = 0
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const todayIso = toIso(new Date());
    const selected = this.selected();
    const byDay = this.eventsByDay();
    const striped = new Set(this.stripedDays());
    const cells: DayCell[] = [];
    for (let i = 0; i < lead; i++) {
      cells.push({
        iso: null,
        day: null,
        today: false,
        selected: false,
        striped: false,
        dots: [],
        events: [],
      });
    }
    for (let d = 1; d <= days; d++) {
      const iso = toIso(new Date(year, month, d));
      const events = byDay.get(iso) ?? [];
      cells.push({
        iso,
        day: d,
        today: iso === todayIso,
        selected: iso === selected,
        striped: striped.has(iso),
        dots: events.slice(0, 3).map((e) => e.color ?? '#26272b'),
        events,
      });
    }
    return cells;
  });

  go(delta: number): void {
    const c = this.cursor();
    this.cursor.set(startOfMonth(new Date(c.getFullYear(), c.getMonth() + delta, 1)));
  }

  goYear(delta: number): void {
    const c = this.cursor();
    this.cursor.set(startOfMonth(new Date(c.getFullYear() + delta, c.getMonth(), 1)));
  }

  pickMonth(month: number): void {
    const c = this.cursor();
    this.cursor.set(startOfMonth(new Date(c.getFullYear(), month, 1)));
    this.pickerOpen.set(false);
  }

  titlePressed(): void {
    this.pickerOpen.update((v) => !v);
  }

  today(): void {
    this.cursor.set(startOfMonth(new Date()));
    this.pickerOpen.set(false);
  }

  pick(iso: string): void {
    this.selected.set(iso);
    this.dayPressed.emit(iso);
  }
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function toIso(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}
