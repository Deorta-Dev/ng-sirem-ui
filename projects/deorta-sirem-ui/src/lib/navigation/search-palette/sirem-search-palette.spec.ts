import { TestBed } from '@angular/core/testing';
import { SiremSearchPalette, type SiremPaletteItem } from './sirem-search-palette';

describe('SiremSearchPalette', () => {
  it('should create closed by default', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.detectChanges();
    expect(fixture.componentInstance.open()).toBe(false);
    expect(fixture.nativeElement.textContent).not.toContain('Búsqueda global');
  });

  it('should filter items by query and description', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.componentRef.setInput('items', [
      { label: 'Ana Pérez', description: 'Historia clínica 1024', group: 'Pacientes' },
      { label: 'Factura FV-001', group: 'Facturación' },
    ]);
    const c = fixture.componentInstance;
    c.query.set('1024');
    expect(c.filtered().length).toBe(1);
    expect(c.filtered()[0].label).toBe('Ana Pérez');
  });

  it('should navigate horizontal sub-items using ArrowRight and ArrowLeft', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    const items: SiremPaletteItem[] = [
      {
        label: 'Paciente Juan',
        icon: 'fi fi-rr-user',
        subItemsLayout: 'horizontal',
        subItems: [
          { label: 'Ver HC' },
          { label: 'Facturar' },
          { label: 'Agendar' },
        ],
      },
    ];
    fixture.componentRef.setInput('items', items);
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    const c = fixture.componentInstance;
    expect(c.active()).toBe(0);
    expect(c.activeSub()).toBe(null);

    // Flecha derecha activa el primer subitem
    c.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(c.activeSub()).toBe(0);

    // Flecha derecha se mueve al siguiente subitem
    c.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(c.activeSub()).toBe(1);

    // Flecha izquierda retrocede al anterior subitem
    c.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(c.activeSub()).toBe(0);

    // Flecha izquierda vuelve a deseleccionar el subitem (enfoca el item principal)
    c.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(c.activeSub()).toBe(null);
  });

  it('should select sub-item and emit subItemSelected on Enter', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    const items: SiremPaletteItem[] = [
      {
        label: 'Factura 100',
        subItemsLayout: 'horizontal',
        subItems: [{ label: 'Descargar PDF' }],
      },
    ];
    fixture.componentRef.setInput('items', items);
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    let emittedSub: unknown = null;
    fixture.componentInstance.subItemSelected.subscribe((val) => {
      emittedSub = val;
    });

    const c = fixture.componentInstance;
    c.onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(c.activeSub()).toBe(0);

    c.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(emittedSub).toEqual({
      item: items[0],
      subItem: items[0].subItems![0],
    });
    expect(c.open()).toBe(false);
  });

  it('should focus the search input when the palette opens', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.detectChanges();

    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      '.sirem-palette__input',
    ) as HTMLInputElement | null;
    expect(input).toBeTruthy();
    expect(document.activeElement).toBe(input);
  });

  it('should focus the search input again after closing and reopening', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.detectChanges();

    const c = fixture.componentInstance;
    c.open.set(true);
    fixture.detectChanges();
    c.close();
    fixture.detectChanges();

    const host = document.createElement('button');
    document.body.appendChild(host);
    host.focus();

    c.open.set(true);
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector(
      '.sirem-palette__input',
    ) as HTMLInputElement | null;
    expect(document.activeElement).toBe(input);
    host.remove();
  });

  it('should focus and scroll active item into view when setting active', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    const items = Array.from({ length: 20 }, (_, i) => ({ label: `Item ${i}` }));
    fixture.componentRef.setInput('items', items);
    fixture.componentInstance.open.set(true);
    fixture.detectChanges();

    const c = fixture.componentInstance;
    c.setActive(15);
    expect(c.active()).toBe(15);
  });

  it('should render up to three badge actions and emit badgeActionPressed without closing', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.componentRef.setInput('items', [{ label: 'Paciente' }]);
    fixture.componentRef.setInput('badges', [
      {
        label: 'Sede Central',
        variant: 'primary',
        icon: 'fi fi-rr-building',
        actions: [
          { label: 'Editar sede', icon: 'fi fi-rr-pencil' },
          { label: 'Quitar sede', icon: 'fi fi-rr-trash' },
          { label: 'Ver sede', icon: 'fi fi-rr-eye' },
          { label: 'Cuarta acción', icon: 'fi fi-rr-cross' },
        ],
      },
      { label: 'Online', variant: 'success' },
    ]);
    const c = fixture.componentInstance;
    c.open.set(true);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      '.sirem-palette__badge-action',
    ) as NodeListOf<HTMLButtonElement>;
    expect(buttons.length).toBe(3);
    expect(buttons[0].getAttribute('aria-label')).toBe('Editar sede');

    let emitted: unknown = null;
    c.badgeActionPressed.subscribe((ev) => (emitted = ev));
    buttons[1].click();
    fixture.detectChanges();

    expect(emitted).toBeTruthy();
    expect((emitted as { action: { label: string } }).action.label).toBe('Quitar sede');
    expect((emitted as { actionIndex: number }).actionIndex).toBe(1);
    expect((emitted as { badgeIndex: number }).badgeIndex).toBe(0);
    expect(c.open()).toBe(true);
  });

  it('should render description and messages below the search bar', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    fixture.componentRef.setInput('items', [{ label: 'Paciente' }]);
    fixture.componentRef.setInput('description', 'Escribe para filtrar resultados.');
    fixture.componentRef.setInput('messages', [
      'Mensaje simple',
      { text: 'Operación completada', variant: 'success', icon: 'fi fi-rr-check' },
    ]);
    const c = fixture.componentInstance;
    c.open.set(true);
    fixture.detectChanges();

    const info = fixture.nativeElement.querySelector(
      '.sirem-palette__search-info',
    ) as HTMLElement | null;
    expect(info).toBeTruthy();
    expect(info?.textContent).toContain('Escribe para filtrar resultados.');
    expect(info?.textContent).toContain('Mensaje simple');
    expect(info?.textContent).toContain('Operación completada');
    expect(info?.querySelectorAll('.sirem-palette__message').length).toBe(2);
    expect(info?.querySelector('.sirem-palette__message--success')).toBeTruthy();
  });

  it('should keep the palette open when closeOnSelect is false', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    const items: SiremPaletteItem[] = [{ label: 'Acción rápida' }];
    fixture.componentRef.setInput('items', items);
    fixture.componentRef.setInput('closeOnSelect', false);
    const c = fixture.componentInstance;
    c.open.set(true);
    fixture.detectChanges();

    c.choose(items[0]);
    expect(c.open()).toBe(true);

    c.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(c.open()).toBe(true);
  });

  it('should decide whether to close on select/Enter from the item content', () => {
    const fixture = TestBed.createComponent(SiremSearchPalette);
    const items: SiremPaletteItem[] = [
      {
        label: 'Aplicar filtro',
        data: { keepOpen: true },
        subItems: [{ label: 'Filtro pendientes' }],
      },
      { label: 'Ir al paciente' },
    ];
    fixture.componentRef.setInput('items', items);
    fixture.componentRef.setInput(
      'closeOnSelect',
      (item: SiremPaletteItem) => !(item.data as { keepOpen?: boolean } | undefined)?.keepOpen,
    );
    const c = fixture.componentInstance;
    c.open.set(true);
    fixture.detectChanges();

    // Enter sobre el primer ítem: se queda abierta.
    c.onKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(c.open()).toBe(true);

    // Su sub-ítem también respeta la regla del contenido.
    c.chooseSubItem(items[0], items[0].subItems![0]);
    expect(c.open()).toBe(true);

    // Un ítem cuyo contenido no pide quedarse abierto sí cierra.
    c.choose(items[1]);
    expect(c.open()).toBe(false);
  });
});
