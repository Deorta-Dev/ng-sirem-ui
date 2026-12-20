import { TestBed } from '@angular/core/testing';
import { SiremInput } from './sirem-input';

describe('SiremInput', () => {
  it('should update value on input', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('label', 'Documento');
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = '12345';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.value()).toBe('12345');
  });

  it('should filter static options as autocomplete', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [
      { value: 'LENTE MONOFOCAL', label: 'LENTE MONOFOCAL' },
      { value: 'LENTE PROGRESIVO', label: 'LENTE PROGRESIVO' },
    ]);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    c.text.set('progresivo');
    expect(c.suggestions().length).toBe(1);
    expect(c.suggestions()[0].value).toBe('LENTE PROGRESIVO');
  });

  it('should revert free text in strict mode', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [{ value: 'A', label: 'Opción A' }]);
    fixture.componentRef.setInput('strictOptions', true);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    c.text.set('texto libre');
    c.value.set('texto libre');
    c.onBlur();
    expect(c.value()).toBe(null);
    expect(c.strictError()).toContain('opción válida');
  });

  it('should accumulate chips in multiple mode', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('multiple', true);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    c.choose({ value: 'H52.1', label: 'H52.1 - Miopía' });
    c.choose({ value: 'H52.2', label: 'H52.2 - Astigmatismo' });
    expect(c.value()).toEqual(['H52.1', 'H52.2']);
    expect(c.chips().length).toBe(2);
  });

  it('should show a clear button in strict single mode', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [{ value: 'A', label: 'Opción A' }]);
    fixture.componentRef.setInput('strictOptions', true);
    fixture.componentRef.setInput('value', 'A');
    fixture.detectChanges();
    const c = fixture.componentInstance;
    expect(c.showClear()).toBe(true);
    expect(
      fixture.nativeElement.querySelector('button[aria-label="Quitar selección"]'),
    ).toBeTruthy();
    c.clear();
    expect(c.value()).toBe(null);
    expect(c.showClear()).toBe(false);
  });

  it('should show a value set from outside as its option label', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [
      { value: 'H52.1', label: 'H52.1 Miopía' },
      { value: 'H52.0', label: 'H52.0 Hipermetropía' },
    ]);
    fixture.componentRef.setInput('value', 'H52.1');
    fixture.detectChanges();
    expect(fixture.componentInstance.text()).toBe('H52.1 Miopía');
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('H52.1 Miopía');
  });

  it('should mark free-text options with the pen indicator', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [{ value: 'A', label: 'Opción A' }]);
    fixture.detectChanges();
    const chev = fixture.nativeElement.querySelector('.sirem-input__chev') as HTMLElement;
    expect(chev).toBeTruthy();
    expect(chev.classList.contains('sirem-input__chev--free')).toBe(true);
    expect(chev.querySelector('i')?.className).toContain('fi-rr-pen-field');
    // Reserva sitio para el indicador (0.75rem + 1.25rem).
    expect(fixture.componentInstance.padRight()).toBe(2);
  });

  it('should mark strict options with the dropdown indicator', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [{ value: 'A', label: 'Opción A' }]);
    fixture.componentRef.setInput('strictOptions', true);
    fixture.detectChanges();
    const chev = fixture.nativeElement.querySelector('.sirem-input__chev') as HTMLElement;
    expect(chev).toBeTruthy();
    expect(chev.classList.contains('sirem-input__chev--free')).toBe(false);
    expect(chev.querySelector('i')?.className).toContain('fi-rr-angle-small-down');
  });

  it('activa el bloqueo de scroll sin alterar la posición del usuario al abrir el menú', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [
      { value: '1', label: 'Opción 1' },
      { value: '2', label: 'Opción 2' },
    ]);
    fixture.detectChanges();

    const c = fixture.componentInstance;
    c.ensureOpen();
    fixture.detectChanges();

    expect(c.open()).toBe(true);
    // El scroll lock inyecta la regla para ocultar el scrollbar global
    expect(document.querySelector('[data-sirem-scroll-lock]')).not.toBeNull();

    c.open.set(false);
    fixture.detectChanges();
    expect(document.querySelector('[data-sirem-scroll-lock]')).toBeNull();
  });

  it('muestra todas las opciones al hacer foco tras haber seleccionado una, y filtra solo si el usuario escribe', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('options', [
      { value: 'CO', label: 'Colombia' },
      { value: 'BR', label: 'Brasil' },
      { value: 'AR', label: 'Argentina' },
    ]);
    fixture.componentRef.setInput('strictOptions', true);
    fixture.detectChanges();

    const c = fixture.componentInstance;
    // 1. El usuario selecciona Colombia
    c.choose({ value: 'CO', label: 'Colombia' });
    expect(c.value()).toBe('CO');
    expect(c.text()).toBe('Colombia');
    expect(c.open()).toBe(false);

    // 2. Vuelve a hacer foco en el campo
    c.ensureOpen();
    fixture.detectChanges();
    expect(c.open()).toBe(true);
    // Debe mostrar todas las 3 opciones disponibles, no solo "Colombia"
    expect(c.suggestions().length).toBe(3);
    // La opción seleccionada debe tener active index correspondiente
    expect(c.suggestions()[c.active()].value).toBe('CO');

    // 3. Empieza a escribir para cambiar el texto ("br")
    const inputEl = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputEl.value = 'br';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    // Ahora sí se ajusta según lo que escribe
    expect(c.suggestions().length).toBe(1);
    expect(c.suggestions()[0].value).toBe('BR');
  });

  it('muestra el botón de ojo solo con type="password" y alterna mostrar/ocultar', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('label', 'Contraseña');
    fixture.componentRef.setInput('type', 'text');
    fixture.componentRef.setInput('value', 'secreto123');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.sirem-input__toggle')).toBeNull();

    fixture.componentRef.setInput('type', 'password');
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const toggle = fixture.nativeElement.querySelector(
      '.sirem-input__toggle',
    ) as HTMLButtonElement;
    expect(input.type).toBe('password');
    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute('aria-label')).toBe('Mostrar contraseña');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(toggle.querySelector('i')?.className).toContain('fi-rr-eye');

    toggle.click();
    fixture.detectChanges();
    expect(input.type).toBe('text');
    expect(input.value).toBe('secreto123');
    expect(toggle.getAttribute('aria-label')).toBe('Ocultar contraseña');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.querySelector('i')?.className).toContain('fi-rr-eye-crossed');

    toggle.click();
    fixture.detectChanges();
    expect(input.type).toBe('password');
    expect(toggle.getAttribute('aria-label')).toBe('Mostrar contraseña');
  });

  it('deshabilita el botón de contraseña con el campo y lo oculta si hay lista de opciones', () => {
    const fixture = TestBed.createComponent(SiremInput);
    fixture.componentRef.setInput('type', 'password');
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const toggle = fixture.nativeElement.querySelector(
      '.sirem-input__toggle',
    ) as HTMLButtonElement;
    expect(toggle.disabled).toBe(true);

    fixture.componentRef.setInput('options', [{ value: 'A', label: 'Opción A' }]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.sirem-input__toggle')).toBeNull();
  });
});
