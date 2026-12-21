import { TestBed } from '@angular/core/testing';
import { SiremSegmented } from './sirem-segmented';

describe('SiremSegmented', () => {
  it('should keep the first option active by default and update on select', () => {
    const fixture = TestBed.createComponent(SiremSegmented);
    fixture.componentRef.setInput('items', [
      { value: 'bnb', label: '0.34 BNB' },
      { value: 'btc', label: '0.09 BTC' },
    ]);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      '.sirem-seg__item',
    ) as NodeListOf<HTMLButtonElement>;
    expect(buttons[0].className).toContain('sirem-seg__item--active');
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('btc');
    expect(buttons[1].className).toContain('sirem-seg__item--active');
    expect(buttons[0].className).not.toContain('sirem-seg__item--active');
  });

  it('should apply the accent and stretch modifiers', () => {
    const fixture = TestBed.createComponent(SiremSegmented);
    fixture.componentRef.setInput('items', [{ value: 'a', label: 'A' }]);
    fixture.componentRef.setInput('tone', 'accent');
    fixture.componentRef.setInput('stretch', true);
    fixture.detectChanges();
    const group = fixture.nativeElement.querySelector('.sirem-seg') as HTMLElement;
    expect(group.className).toContain('sirem-seg--accent');
    expect(group.className).toContain('sirem-seg--stretch');
    expect((fixture.nativeElement as HTMLElement).classList.contains('sirem-segmented--stretch')).toBe(
      true,
    );
  });

  it('should scroll horizontally with the wheel when options overflow', () => {
    const fixture = TestBed.createComponent(SiremSegmented);
    fixture.componentRef.setInput('items', [
      { value: 'a', label: 'Opción A' },
      { value: 'b', label: 'Opción B' },
    ]);
    fixture.detectChanges();

    const group = fixture.nativeElement.querySelector('.sirem-seg') as HTMLElement;
    let scrollLeft = 0;
    Object.defineProperties(group, {
      clientWidth: { value: 200, configurable: true },
      scrollWidth: { value: 600, configurable: true },
      scrollLeft: {
        get: () => scrollLeft,
        set: (value: number) => {
          scrollLeft = value;
        },
        configurable: true,
      },
    });

    const wheel = new WheelEvent('wheel', {
      deltaY: 80,
      bubbles: true,
      cancelable: true,
    });
    group.dispatchEvent(wheel);
    expect(scrollLeft).toBe(80);
    expect(wheel.defaultPrevented).toBe(true);

    // En el extremo derecho deja pasar el scroll vertical de la página.
    scrollLeft = 400;
    const atEdge = new WheelEvent('wheel', {
      deltaY: 80,
      bubbles: true,
      cancelable: true,
    });
    group.dispatchEvent(atEdge);
    expect(scrollLeft).toBe(400);
    expect(atEdge.defaultPrevented).toBe(false);

    // Sin desbordamiento no intercepta la rueda.
    scrollLeft = 0;
    Object.defineProperty(group, 'scrollWidth', { value: 200, configurable: true });
    const noOverflow = new WheelEvent('wheel', {
      deltaY: 80,
      bubbles: true,
      cancelable: true,
    });
    group.dispatchEvent(noOverflow);
    expect(noOverflow.defaultPrevented).toBe(false);
  });

  it('should fall back to the table/cards preset when no items are given', () => {
    const fixture = TestBed.createComponent(SiremSegmented);
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll(
      '.sirem-seg__item',
    ) as NodeListOf<HTMLButtonElement>;

    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toContain('Tabla');
    expect(buttons[1].textContent).toContain('Tarjetas');
    // Sin `value`, la primera opción hace de activa.
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('cards');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
  });
});
