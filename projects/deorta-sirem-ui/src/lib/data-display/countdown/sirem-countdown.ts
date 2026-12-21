import {
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { SiremI18nService } from '../../i18n/sirem-i18n.service';

/** Indicador visual de avance del contador. */
export type SiremCountdownIndicator = 'none' | 'linear' | 'circular';
/** Tamaño del contador. */
export type SiremCountdownSize = 'sm' | 'md' | 'lg';
/** Tono de color del indicador y los dígitos. */
export type SiremCountdownTone = 'default' | 'accent' | 'success' | 'warning' | 'danger';
/** Formato de los dígitos del tiempo restante. */
export type SiremCountdownFormat = 'auto' | 'mm:ss' | 'hh:mm:ss';

function parseTargetMs(target: Date | string | number | null | undefined): number | null {
  if (target === null || target === undefined || target === '') return null;
  if (target instanceof Date) {
    const ms = target.getTime();
    return Number.isFinite(ms) ? ms : null;
  }
  if (typeof target === 'number') {
    return Number.isFinite(target) ? target : null;
  }
  const raw = target.trim();
  if (!raw) return null;
  if (/^-?\d+$/.test(raw)) {
    const num = Number(raw);
    return Number.isFinite(num) ? num : null;
  }
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : null;
}

function normalizeDurationMs(seconds: number): number {
  const value = Number(seconds);
  return Number.isFinite(value) && value > 0 ? Math.round(value * 1000) : 0;
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function formatCountdown(totalSeconds: number, format: SiremCountdownFormat): string {
  const total = Math.max(0, Math.ceil(totalSeconds));
  const hours = Math.floor(total / 3600);
  const totalMinutes = Math.floor(total / 60);
  const withHours = format === 'hh:mm:ss' || (format === 'auto' && hours > 0);
  if (withHours) {
    return `${pad2(hours)}:${pad2(totalMinutes % 60)}:${pad2(total % 60)}`;
  }
  return `${pad2(totalMinutes)}:${pad2(total % 60)}`;
}

/**
 * Contador regresivo con dos modos y varios indicadores de tiempo restante.
 *
 * - **Por duración**: `[duration]="300"` (segundos) inicia la cuenta desde ese
 *   tiempo. Es el modo por defecto (300 s = 05:00).
 * - **Por fecha/hora objetivo**: `[target]="fecha"` acepta `Date`, timestamp en
 *   ms o texto ISO/fecha; cuenta hasta ese instante. Tiene prioridad sobre
 *   `duration`.
 * - **Indicador visual**: `indicator="none"` (solo dígitos), `"linear"` (barra
 *   que se vacía, por defecto) o `"circular"` (anillo que se agota).
 * - **Se está acabando**: cuando el tiempo restante baja de `criticalThreshold`
 *   (20 % por defecto), el indicador y los dígitos pasan a tono de peligro.
 * - **Control**: expone `playing`, `remainingMs`, `progress`, `formatted` y los
 *   métodos `start()`, `pause()`, `toggle()` y `reset()`; emite `finished` al
 *   llegar a cero.
 *
 * Uso:
 * ```html
 * <sirem-countdown [duration]="300" label="Oferta termina en" />
 * <sirem-countdown [target]="fechaLimite" indicator="circular" />
 * <sirem-countdown [duration]="60" indicator="none" format="mm:ss" />
 * ```
 */
@Component({
  selector: 'sirem-countdown',
  standalone: true,
  styleUrl: './sirem-countdown.scss',
  template: `
    <div
      [class]="countdownClass()"
      role="timer"
      [attr.aria-label]="label() ? null : resolvedTimerAria()"
    >
      @if (indicator() === 'circular') {
        <div class="sirem-countdown__ring">
          <svg class="sirem-countdown__ring-svg" viewBox="0 0 44 44" aria-hidden="true">
            <circle class="sirem-countdown__ring-track" cx="22" cy="22" r="18" pathLength="100" />
            <circle
              class="sirem-countdown__ring-value"
              cx="22"
              cy="22"
              r="18"
              pathLength="100"
              [style.stroke-dashoffset]="ringOffset()"
            />
          </svg>
          <span class="sirem-countdown__digits">{{ formatted() }}</span>
        </div>
        @if (label()) {
          <span class="sirem-countdown__label">{{ label() }}</span>
        }
      } @else {
        <div class="sirem-countdown__head">
          @if (label()) {
            <span class="sirem-countdown__label">{{ label() }}</span>
          }
          <span class="sirem-countdown__digits">{{ formatted() }}</span>
        </div>
        @if (indicator() === 'linear') {
          <div
            class="sirem-countdown__bar"
            role="progressbar"
            [attr.aria-label]="resolvedProgressAria()"
            aria-valuemin="0"
            aria-valuemax="100"
            [attr.aria-valuenow]="percent()"
          >
            <span class="sirem-countdown__bar-fill" [style.width.%]="progress() * 100"></span>
          </div>
        }
      }
    </div>
  `,
})
export class SiremCountdown {
  private readonly i18n = inject(SiremI18nService, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  /**
   * Duración inicial en segundos para el modo cuenta regresiva normal.
   * Se ignora si `target` es una fecha/hora válida.
   */
  readonly duration = input<number>(300);
  /**
   * Fecha/hora objetivo para la cuenta regresiva por tiempo (`Date`, timestamp
   * en milisegundos o texto parseable por `Date`). Si es válida, tiene prioridad
   * sobre `duration`.
   */
  readonly target = input<Date | string | number | null>(null);
  /** Indicador visual del tiempo restante: sin indicador, barra lineal o anillo circular. */
  readonly indicator = input<SiremCountdownIndicator>('linear');
  /** Tamaño del contador (`sm`, `md` o `lg`). */
  readonly size = input<SiremCountdownSize>('md');
  /** Tono de color del indicador y los dígitos. */
  readonly tone = input<SiremCountdownTone>('default');
  /** Formato de los dígitos: automático (hh:mm:ss si hay horas), mm:ss o hh:mm:ss. */
  readonly format = input<SiremCountdownFormat>('auto');
  /** Etiqueta opcional visible (p. ej. «La oferta termina en»). */
  readonly label = input('');
  /**
   * Proporción restante (0–1) a partir de la cual se marca el estado crítico
   * («se está acabando»). `0` desactiva el aviso automático.
   */
  readonly criticalThreshold = input<number>(0.2);

  /** Se emite una sola vez cuando la cuenta llega a cero. */
  readonly finished = output<void>();

  /** Si la cuenta está corriendo (se puede pausar o reanudar). */
  readonly playing = signal(true);

  private readonly totalMsState = signal(0);
  private readonly remainingMsState = signal(0);
  private lastTick = Date.now();
  private finishedEmitted = false;
  private timerId: ReturnType<typeof setInterval> | null = null;

  private readonly config = computed(() => {
    const targetMs = parseTargetMs(this.target());
    if (targetMs !== null) {
      return { totalMs: Math.max(0, targetMs - Date.now()) };
    }
    return { totalMs: normalizeDurationMs(this.duration()) };
  });

  /** Tiempo total de referencia en milisegundos. */
  readonly totalMs = computed(() => this.totalMsState());
  /** Tiempo restante en milisegundos. */
  readonly remainingMs = computed(() => this.remainingMsState());
  /** Segundos restantes redondeados hacia arriba. */
  readonly remainingSeconds = computed(() =>
    Math.max(0, Math.ceil(this.remainingMsState() / 1000)),
  );
  /** Proporción restante entre 0 y 1 (1 = lleno, 0 = agotado). */
  readonly progress = computed(() => {
    const total = this.totalMsState();
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, this.remainingMsState() / total));
  });
  /** Porcentaje restante redondeado (0–100). */
  readonly percent = computed(() => Math.round(this.progress() * 100));
  /** Texto formateado del tiempo restante. */
  readonly formatted = computed(() => formatCountdown(this.remainingSeconds(), this.format()));
  /** `true` cuando el tiempo restante está por debajo del umbral crítico. */
  readonly critical = computed(() => {
    const threshold = Math.min(1, Math.max(0, this.criticalThreshold()));
    return (
      this.totalMsState() > 0 &&
      this.remainingMsState() > 0 &&
      this.progress() <= threshold
    );
  });
  /** `stroke-dashoffset` del anillo circular (0 lleno, 100 vacío). */
  readonly ringOffset = computed(() => 100 - this.progress() * 100);

  /** Clases visuales del contenedor. */
  readonly countdownClass = computed(() => {
    let classes = `sirem-countdown sirem-countdown--${this.size()} sirem-countdown--${this.indicator()} sirem-countdown--tone-${this.tone()}`;
    if (this.critical()) classes += ' sirem-countdown--critical';
    if (!this.playing()) classes += ' sirem-countdown--paused';
    return classes;
  });

  protected readonly resolvedTimerAria = computed(() =>
    this.i18n ? this.i18n.t('countdown.aria') : 'Cuenta regresiva',
  );

  protected readonly resolvedProgressAria = computed(() =>
    this.i18n ? this.i18n.t('countdown.remaining') : 'Tiempo restante',
  );

  constructor() {
    effect(() => {
      const { totalMs } = this.config();
      untracked(() => this.applyConfig(totalMs));
    });

    if (typeof setInterval === 'function') {
      this.lastTick = Date.now();
      this.timerId = setInterval(() => this.tick(), 250);
      this.destroyRef.onDestroy(() => {
        if (this.timerId !== null) clearInterval(this.timerId);
      });
    }
  }

  /** Pausa la cuenta conservando el tiempo restante. */
  pause(): void {
    if (!this.playing()) return;
    this.consumeElapsed();
    if (this.playing()) this.playing.set(false);
  }

  /** Reanuda la cuenta pausada (si terminó, reinicia desde el total). */
  start(): void {
    if (this.playing()) return;
    if (this.totalMsState() <= 0) return;
    if (this.remainingMsState() <= 0) {
      this.remainingMsState.set(this.totalMsState());
      this.finishedEmitted = false;
    }
    this.lastTick = Date.now();
    this.playing.set(true);
  }

  /** Alterna entre pausado y en marcha. */
  toggle(): void {
    if (this.playing()) this.pause();
    else this.start();
  }

  /** Reinicia la cuenta desde el total y la deja en marcha. */
  reset(): void {
    this.remainingMsState.set(this.totalMsState());
    this.finishedEmitted = false;
    this.lastTick = Date.now();
    this.playing.set(this.totalMsState() > 0);
  }

  private applyConfig(totalMs: number): void {
    const previousRemaining = this.remainingMsState();
    const shouldRun = this.playing() || previousRemaining <= 0;
    this.totalMsState.set(totalMs);
    this.remainingMsState.set(totalMs);
    this.finishedEmitted = false;
    this.lastTick = Date.now();
    this.playing.set(shouldRun && totalMs > 0);
  }

  private tick(): void {
    if (!this.playing()) {
      this.lastTick = Date.now();
      return;
    }
    this.consumeElapsed();
  }

  private consumeElapsed(): void {
    const now = Date.now();
    const elapsed = Math.max(0, now - this.lastTick);
    this.lastTick = now;
    if (elapsed <= 0) return;
    const next = Math.max(0, this.remainingMsState() - elapsed);
    this.remainingMsState.set(next);
    if (next <= 0) {
      this.playing.set(false);
      this.emitFinished();
    }
  }

  private emitFinished(): void {
    if (this.finishedEmitted) return;
    this.finishedEmitted = true;
    this.finished.emit();
  }
}
