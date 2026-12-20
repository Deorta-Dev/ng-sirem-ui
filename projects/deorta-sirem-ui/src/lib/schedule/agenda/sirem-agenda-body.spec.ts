import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SiremAgendaBody } from './sirem-agenda-body';
import type {
  SiremAgendaEvent,
  SiremAgendaMode,
  SiremAgendaSlot,
} from './sirem-agenda-types';

@Component({
  standalone: true,
  imports: [SiremAgendaBody],
  template: `
    <sirem-agenda-body
      [mode]="mode()"
      [date]="date()"
      [events]="events()"
      [showRail]="true"
      (slotPressed)="slot.set($event)"
      (eventPressed)="pressedEvent.set($event)"
      (reachEnd)="endReached.set(true)"
      (reachStart)="startReached.set(true)"
    />
  `,
})
class HostComponent {
  readonly mode = signal<SiremAgendaMode>('week');
  readonly date = signal(new Date(2026, 9, 21));
  readonly events = signal<SiremAgendaEvent[]>([
    {
      id: 'e1',
      title: 'Consulta General',
      start: new Date(2026, 9, 21, 9, 0),
      end: new Date(2026, 9, 21, 10, 0),
    },
  ]);
  readonly slot = signal<SiremAgendaSlot | null>(null);
  readonly pressedEvent = signal<SiremAgendaEvent | null>(null);
  readonly endReached = signal(false);
  readonly startReached = signal(false);
}

describe('SiremAgendaBody', () => {
  it('should render seven columns in week mode', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const cols = fixture.nativeElement.querySelectorAll('.sirem-agenda__col');
    expect(cols.length).toBe(7);
  });

  it('should render one column in day mode', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('day');
    fixture.detectChanges();

    const cols = fixture.nativeElement.querySelectorAll('.sirem-agenda__col');
    expect(cols.length).toBe(1);
  });

  it('should render month cells in month mode', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('month');
    fixture.detectChanges();

    const cells = fixture.nativeElement.querySelectorAll('.sirem-agenda__mcell');
    expect(cells.length).toBeGreaterThan(27);
  });

  it('should emit reachEnd and extend list when scrolling near bottom', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('list');
    fixture.detectChanges();

    const comp = fixture.debugElement.children[0].componentInstance as SiremAgendaBody;
    const initialDays = comp.effectiveListDays();

    // Simular evento de scroll
    const dummyEl = {
      scrollTop: 1000,
      clientHeight: 500,
      scrollHeight: 1520, // 1520 - 500 = 1020 <= 1000 + 100
    } as unknown as HTMLElement;

    comp.onContainerScroll({ target: dummyEl } as unknown as Event);
    fixture.detectChanges();

    expect(fixture.componentInstance.endReached()).toBe(true);
    expect(comp.effectiveListDays()).toBe(initialDays + 15);
  });

  it('should render the all-day row below the date headers and above the hours', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.events.set([
      {
        id: 'ad',
        title: 'Congreso',
        start: new Date(2026, 9, 21),
        end: new Date(2026, 9, 22),
        allDay: true,
      },
    ]);
    fixture.detectChanges();

    const timeview = fixture.nativeElement.querySelector('.sirem-agenda__timeview') as HTMLElement;
    const daysrow = timeview.querySelector('.sirem-agenda__daysrow') as HTMLElement;
    const grid = timeview.querySelector('.sirem-agenda__grid') as HTMLElement;
    expect(daysrow).toBeTruthy();
    expect(daysrow.querySelectorAll('.sirem-agenda__head').length).toBe(7);
    expect(daysrow.querySelector('.sirem-agenda__corner')).toBeTruthy();
    // La fila de días vive fuera de la rejilla con padding y va antes que ella.
    const tvChildren = Array.from(timeview.children) as HTMLElement[];
    expect(tvChildren.indexOf(daysrow)).toBeLessThan(tvChildren.indexOf(grid));
    // Dentro de la rejilla, «Todo el día» va antes de las horas.
    const children = Array.from(grid.children) as HTMLElement[];
    const allday = children.findIndex((el) => el.classList.contains('sirem-agenda__allday'));
    const hours = children.findIndex((el) => el.classList.contains('sirem-agenda__hours'));
    expect(allday).toBeGreaterThanOrEqual(0);
    expect(hours).toBeGreaterThan(allday);
  });

  it('should align all-day events to the day columns and span consecutive days', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.events.set([
      {
        id: 'multi',
        title: 'Congreso',
        start: new Date(2026, 9, 21),
        end: new Date(2026, 9, 24),
        allDay: true,
      },
      {
        id: 'single',
        title: 'Feriado',
        start: new Date(2026, 9, 20),
        end: new Date(2026, 9, 21),
        allDay: true,
      },
      {
        id: 'overlap',
        title: 'Capacitación',
        start: new Date(2026, 9, 21),
        end: new Date(2026, 9, 22),
        allDay: true,
      },
    ]);
    fixture.detectChanges();

    const chips = Array.from(
      fixture.nativeElement.querySelectorAll('.sirem-agenda__allday-chip') as NodeListOf<HTMLElement>,
    );
    const chip = (title: string) => chips.find((el) => el.textContent?.includes(title)) as HTMLElement;
    // Semana del 19 al 25 de octubre de 2026: col 2 = lunes … col 8 = domingo.
    // Congreso: miércoles 21 → viernes 23 (3 columnas desde la 4).
    expect(chip('Congreso').style.gridColumn).toBe('4 / span 3');
    expect(chip('Congreso').style.gridRow).toBe('1');
    // Feriado: solo el martes 20 (columna 3).
    expect(chip('Feriado').style.gridColumn).toBe('3 / span 1');
    expect(chip('Feriado').style.gridRow).toBe('1');
    // Capacitación: solo el miércoles 21; se apila en la segunda fila por solape.
    expect(chip('Capacitación').style.gridColumn).toBe('4 / span 1');
    expect(chip('Capacitación').style.gridRow).toBe('2');
  });

  it('should extend the day rail infinitely on horizontal scroll', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('day');
    fixture.detectChanges();

    const comp = fixture.debugElement.children[0].componentInstance as SiremAgendaBody;
    const rail = fixture.nativeElement.querySelector('.sirem-agenda__rail') as HTMLElement;
    const initial = comp.railDays().length;
    expect(initial).toBe(28);
    expect(fixture.nativeElement.querySelectorAll('.sirem-agenda__rail sirem-date-chip').length).toBe(
      initial,
    );

    Object.defineProperty(rail, 'scrollWidth', { value: 2000, configurable: true });
    Object.defineProperty(rail, 'clientWidth', { value: 500, configurable: true });
    Object.defineProperty(rail, 'scrollLeft', { value: 1450, configurable: true, writable: true });

    comp.onRailScroll();
    fixture.detectChanges();

    expect(comp.railDays().length).toBe(initial + 14);
    expect(fixture.nativeElement.querySelectorAll('.sirem-agenda__rail sirem-date-chip').length).toBe(
      initial + 14,
    );
  });

  it('should prepend days to the day rail when scrolling to the start', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('day');
    fixture.detectChanges();

    const comp = fixture.debugElement.children[0].componentInstance as SiremAgendaBody;
    const rail = fixture.nativeElement.querySelector('.sirem-agenda__rail') as HTMLElement;
    const initial = comp.railDays().length;
    const firstBefore = comp.railDays()[0].getTime();

    Object.defineProperty(rail, 'scrollWidth', { value: 2000, configurable: true });
    Object.defineProperty(rail, 'clientWidth', { value: 500, configurable: true });
    Object.defineProperty(rail, 'scrollLeft', { value: 0, configurable: true, writable: true });

    comp.onRailScroll();
    fixture.detectChanges();

    expect(comp.railDays().length).toBe(initial + 14);
    expect(comp.railDays()[0].getTime()).toBeLessThan(firstBefore);
  });

  it('should autofocus the day chip clicked in the rail', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.mode.set('day');
    fixture.detectChanges();

    const chip = fixture.nativeElement.querySelectorAll(
      '.sirem-agenda__rail sirem-date-chip button',
    )[2] as HTMLButtonElement;
    chip.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(document.activeElement).toBe(chip);
  });
});
