import { TestBed } from '@angular/core/testing';
import { SiremTimeline } from './sirem-timeline';

describe('SiremTimeline', () => {
  it('should render items', () => {
    const fixture = TestBed.createComponent(SiremTimeline);
    fixture.componentRef.setInput('items', [
      { title: 'Consulta general', time: '2026-09-01', tone: 'success' },
    ]);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Consulta general');
  });

  it('should apply each visual variant on the root list', () => {
    const fixture = TestBed.createComponent(SiremTimeline);
    fixture.componentRef.setInput('items', [{ title: 'Paso' }]);
    for (const variant of ['vertical', 'alternating', 'horizontal', 'compact', 'cards'] as const) {
      fixture.componentRef.setInput('variant', variant);
      fixture.detectChanges();
      const list = (fixture.nativeElement as HTMLElement).querySelector(
        '.sirem-timeline',
      ) as HTMLElement;
      expect(list.className).toContain(`sirem-timeline--${variant}`);
    }
  });

  it('should render optional icon inside the dot and a badge with tone', () => {
    const fixture = TestBed.createComponent(SiremTimeline);
    fixture.componentRef.setInput('variant', 'cards');
    fixture.componentRef.setInput('ariaLabel', 'Historial');
    fixture.componentRef.setInput('items', [
      {
        title: 'Pago confirmado',
        icon: 'fi fi-rr-check',
        badge: 'Aprobado',
        badgeTone: 'success',
        tone: 'success',
      },
    ]);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.sirem-timeline__dot i.fi.fi-rr-check')).toBeTruthy();
    expect(el.querySelector('.sirem-timeline__item--icon')).toBeTruthy();
    expect(el.querySelector('.sirem-timeline__badge--success')?.textContent).toContain('Aprobado');
    expect(el.querySelector('.sirem-timeline')?.getAttribute('aria-label')).toBe('Historial');
  });
});
