import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  SiremCodeEditor,
  SiremCodeEditorAction,
  SiremCodeEditorContextAction,
} from './sirem-code-editor';

describe('SiremCodeEditor', () => {
  let fixture: ComponentFixture<SiremCodeEditor>;
  let component: SiremCodeEditor;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SiremCodeEditor] }).compileComponents();
    fixture = TestBed.createComponent(SiremCodeEditor);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('code', 'const a = 1;');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the editor box and the default bar without dots', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed__editor .cm-editor')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__bar')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__dots')).toBeNull();
  });

  it('should support rounded=false and bordered=false modifiers', async () => {
    fixture.componentRef.setInput('rounded', false);
    fixture.componentRef.setInput('bordered', false);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed--no-rounded')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed--borderless')).toBeTruthy();
  });

  it('should hide the bar when showBar is false', async () => {
    fixture.componentRef.setInput('showBar', false);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed__bar')).toBeNull();
    expect(el.querySelector('.sirem-codeed--no-bar')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__editor--standalone')).toBeTruthy();
  });

  it('should render custom actions in the bar and trigger them', async () => {
    let handlerCalled = false;
    const testAction: SiremCodeEditorAction = {
      id: 'copy-btn',
      label: 'Copiar',
      icon: 'fi-rr-copy',
      handler: () => {
        handlerCalled = true;
      },
    };

    const actionClicks: SiremCodeEditorAction[] = [];
    component.actionClick.subscribe((act) => actionClicks.push(act));

    fixture.componentRef.setInput('actions', [testAction]);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const btn = el.querySelector<HTMLButtonElement>('.sirem-codeed__btn');
    expect(btn).toBeTruthy();
    expect(btn?.textContent).toContain('Copiar');
    expect(btn?.querySelector('.fi-rr-copy')).toBeTruthy();

    btn?.click();
    expect(handlerCalled).toBe(true);
    expect(actionClicks.length).toBe(1);
    expect(actionClicks[0].id).toBe('copy-btn');
  });

  it('should not destroy view or lose focus when code changes internally', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const editorDomBefore = el.querySelector('.sirem-codeed__editor .cm-editor');
    expect(editorDomBefore).toBeTruthy();

    component.insertText('\nconst b = 2;');
    fixture.detectChanges();
    await fixture.whenStable();

    const editorDomAfter = el.querySelector('.sirem-codeed__editor .cm-editor');
    expect(editorDomAfter).toBe(editorDomBefore);
    expect(component.code()).toContain('const b = 2;');
  });

  it('should configure variables and properties for autocomplete overlay without error', async () => {
    fixture.componentRef.setInput('variables', {
      paciente: {
        nombre: 'Carlos',
        edad: 42,
        consulta: { motivo: 'Revisión' },
      },
      doctor: 'Dr. Pérez',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(() => component.triggerSuggestions()).not.toThrow();
  });

  it('should support helper methods insertVariable, selectAll and clear', async () => {
    component.insertVariable('paciente.nombre');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(component.code()).toContain('paciente.nombre');

    expect(() => component.selectAll()).not.toThrow();

    component.clear();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(component.code()).toBe('');
  });

  it('should activate fullMode workbench layout with sidebars and status bar', async () => {
    fixture.componentRef.setInput('fullMode', true);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed--full')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__workbench')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__sidebar--start')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__sidebar--end')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__status-bar')).toBeTruthy();
  });

  it('should toggle sidebars and bottom panel in fullMode', async () => {
    fixture.componentRef.setInput('fullMode', true);
    fixture.detectChanges();
    await fixture.whenStable();

    // Colapsar sidebar izquierdo
    expect(component.sidebarStartCollapsed()).toBe(false);
    component.toggleSidebarStart();
    expect(component.sidebarStartCollapsed()).toBe(true);

    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed__sidebar--start')).toBeNull();

    // Alternar panel inferior
    expect(component.panelBottomCollapsed()).toBe(true);
    component.togglePanelBottom();
    expect(component.panelBottomCollapsed()).toBe(false);

    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('.sirem-codeed__bottom-panel')).toBeTruthy();
  });

  it('should handle context menu trigger and action execution', async () => {
    let triggeredActionId = '';
    const customActions: SiremCodeEditorContextAction[] = [
      {
        id: 'format-custom',
        label: 'Formatear código',
        icon: 'fi-rr-align-left',
        handler: () => {
          triggeredActionId = 'format-custom';
        },
      },
    ];

    fixture.componentRef.setInput('contextMenuItems', customActions);
    fixture.detectChanges();
    await fixture.whenStable();

    const mockEvent = new MouseEvent('contextmenu', {
      clientX: 120,
      clientY: 180,
    });
    component.onEditorContextMenu(mockEvent);

    expect(component.contextMenuOpen()).toBe(true);
    expect(component.contextMenuPos().x).toBe(120);
    expect(component.contextMenuPos().y).toBe(180);

    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const ctxItem = el.querySelector<HTMLButtonElement>('.sirem-codeed-ctx-menu__item');
    expect(ctxItem?.textContent).toContain('Formatear código');

    ctxItem?.click();
    expect(triggeredActionId).toBe('format-custom');
    expect(component.contextMenuOpen()).toBe(false);
  });

  it('should render floating panels and gradient overlays with padding synchronization', async () => {
    fixture.componentRef.setInput('floatingRightActions', [
      { id: 'f-copy', label: 'Copiar', icon: 'fi-rr-copy' },
      { id: 'f-play', label: 'Run', icon: 'fi-rr-play' },
    ]);
    fixture.componentRef.setInput('floatingBottomActions', [
      { id: 'f-status', label: 'Estado OK', icon: 'fi-rr-check' },
    ]);
    fixture.componentRef.setInput('floatingTopActions', [
      { id: 'f-pin', label: 'Fijar', icon: 'fi-rr-thumbtack' },
    ]);
    fixture.componentRef.setInput('floatingRightOffset', 60);
    fixture.componentRef.setInput('floatingBottomOffset', 45);
    fixture.componentRef.setInput('floatingTopOffset', 35);

    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-codeed__floating--right')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__floating--bottom')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__floating--top')).toBeTruthy();

    expect(el.querySelector('.sirem-codeed__floating-gradient--right')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__floating-gradient--bottom')).toBeTruthy();
    expect(el.querySelector('.sirem-codeed__floating-gradient--top')).toBeTruthy();

    expect(component.padRight()).toBe(60);
    expect(component.padBottom()).toBe(45);
    expect(component.padTop()).toBe(35);
  });
});
