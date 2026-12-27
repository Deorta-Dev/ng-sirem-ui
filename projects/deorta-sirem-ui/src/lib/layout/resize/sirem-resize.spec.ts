import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiremResize } from './sirem-resize';

@Component({
  standalone: true,
  imports: [SiremResize],
  template: `
    <sirem-resize
      variant="custom"
      handleVariant="custom"
      containerClass="mi-caja"
      [containerStyle]="{ border: '2px solid red' }"
      [handleTemplate]="tpl"
      [width]="240"
      [height]="120"
    >
      Contenido
    </sirem-resize>
    <ng-template #tpl let-edge>
      <span class="custom-handle">{{ edge }}</span>
    </ng-template>
  `,
})
class ResizeHost {}

describe('SiremResize', () => {
  let fixture: ComponentFixture<SiremResize>;
  let component: SiremResize;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SiremResize] }).compileComponents();
    fixture = TestBed.createComponent(SiremResize);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render a handle', () => {
    expect(component).toBeTruthy();
    const handle = (fixture.nativeElement as HTMLElement).querySelector('.sirem-resize__handle');
    expect(handle).toBeTruthy();
    expect(handle?.getAttribute('aria-label')).toContain('inferior derecha');
  });

  it('should apply width/height and variant classes', () => {
    fixture.componentRef.setInput('width', 320);
    fixture.componentRef.setInput('height', 180);
    fixture.componentRef.setInput('variant', 'outlined');
    fixture.componentRef.setInput('handleVariant', 'line');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.width).toBe('320px');
    expect(host.style.height).toBe('180px');
    const box = host.querySelector('.sirem-resize') as HTMLElement;
    expect(box.classList).toContain('sirem-resize--variant-outlined');
    expect(box.classList).toContain('sirem-resize--handle-line');
  });

  it('should resize with pointer events and emit resize events', () => {
    fixture.componentRef.setInput('width', 200);
    fixture.componentRef.setInput('height', 100);
    fixture.detectChanges();
    let ends = 0;
    let last: unknown = null;
    component.resizeEnd.subscribe((e) => {
      ends++;
      last = e;
    });
    const handle = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-resize__handle--se',
    ) as HTMLElement;

    handle.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 }),
    );
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 70, clientY: 50 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 70, clientY: 50 }));

    expect(component.width()).toBe(260);
    expect(component.height()).toBe(140);
    expect(ends).toBe(1);
    expect(last).toEqual(expect.objectContaining({ width: 260, height: 140, edge: 'se' }));
  });

  it('should respect min/max, grid and aspectRatio', () => {
    fixture.componentRef.setInput('width', 200);
    fixture.componentRef.setInput('height', 100);
    fixture.componentRef.setInput('minWidth', 150);
    fixture.componentRef.setInput('minHeight', 80);
    fixture.componentRef.setInput('maxWidth', 400);
    fixture.componentRef.setInput('maxHeight', 300);
    fixture.componentRef.setInput('grid', 10);
    fixture.componentRef.setInput('aspectRatio', 2);
    fixture.detectChanges();
    const handle = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-resize__handle--se',
    ) as HTMLElement;

    handle.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0 }),
    );
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 37, clientY: 0 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 37, clientY: 0 }));

    expect(component.width()).toBe(240);
    expect(component.height()).toBe(120);
  });

  it('should resize with the keyboard and ignore disabled state', () => {
    fixture.componentRef.setInput('width', 200);
    fixture.componentRef.setInput('height', 100);
    fixture.componentRef.setInput('step', 10);
    fixture.detectChanges();
    const handle = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-resize__handle--se',
    ) as HTMLElement;
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(component.width()).toBe(210);
    handle.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', shiftKey: true, bubbles: true }),
    );
    expect(component.height()).toBe(140);

    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(component.width()).toBe(210);
  });

  it('should render the ghost variant class', () => {
    fixture.componentRef.setInput('variant', 'ghost');
    fixture.detectChanges();
    const box = (fixture.nativeElement as HTMLElement).querySelector('.sirem-resize') as HTMLElement;
    expect(box.classList).toContain('sirem-resize--variant-ghost');
  });

  it('should constrain resize to the selected axis', () => {
    fixture.componentRef.setInput('width', 200);
    fixture.componentRef.setInput('height', 100);
    fixture.componentRef.setInput('handles', ['e', 's', 'se']);
    fixture.componentRef.setInput('axis', 'x');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('.sirem-resize__handle').length).toBe(2);
    expect(host.querySelector('.sirem-resize__handle--s')).toBeNull();
    const handle = host.querySelector('.sirem-resize__handle--se') as HTMLElement;
    handle.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0 }),
    );
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 60, clientY: 40 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 60, clientY: 40 }));
    expect(component.width()).toBe(260);
    expect(component.height()).toBe(100);

    fixture.componentRef.setInput('axis', 'y');
    fixture.detectChanges();
    expect(host.querySelectorAll('.sirem-resize__handle').length).toBe(2);
    expect(host.querySelector('.sirem-resize__handle--e')).toBeNull();
    const seHandle = host.querySelector('.sirem-resize__handle--se') as HTMLElement;
    seHandle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(component.width()).toBe(260);
    seHandle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(component.height()).toBe(108);
  });

  it('should resize grid column and row spans in grid mode', () => {
    fixture.componentRef.setInput('sizeMode', 'grid');
    fixture.componentRef.setInput('columnSpan', 2);
    fixture.componentRef.setInput('rowSpan', 1);
    fixture.componentRef.setInput('gridColumnWidth', 100);
    fixture.componentRef.setInput('gridRowHeight', 50);
    fixture.componentRef.setInput('gridGap', 10);
    fixture.componentRef.setInput('minColumns', 2);
    fixture.componentRef.setInput('maxColumns', 4);
    fixture.componentRef.setInput('minRows', 1);
    fixture.componentRef.setInput('maxRows', 3);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.gridColumn).toBe('span 2');
    expect(host.style.gridRow).toBe('span 1');
    expect(host.style.width).toBe('');
    let last: unknown = null;
    component.resizeEnd.subscribe((event) => (last = event));
    const handle = host.querySelector('.sirem-resize__handle--se') as HTMLElement;

    handle.dispatchEvent(
      new MouseEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0 }),
    );
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 330, clientY: 125 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 330, clientY: 125 }));
    fixture.detectChanges();

    expect(component.columnSpan()).toBe(4);
    expect(component.rowSpan()).toBe(3);
    expect(last).toEqual(
      expect.objectContaining({ columnSpan: 4, rowSpan: 3, edge: 'se' }),
    );
    expect(host.style.gridColumn).toBe('span 4');
    expect(host.style.gridRow).toBe('span 3');

    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(component.columnSpan()).toBe(3);
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    fixture.detectChanges();
    expect(component.rowSpan()).toBe(2);
  });

  it('should toggle active state on click and expose selected activation classes', () => {
    fixture.componentRef.setInput('activation', 'selected');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const box = host.querySelector('.sirem-resize') as HTMLElement;
    expect(box.classList).toContain('sirem-resize--activation-selected');
    expect(component.active()).toBe(false);

    box.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(true);
    expect(box.classList).toContain('sirem-resize--active');
    expect(host.classList).toContain('sirem-resize-host--active');

    const handle = host.querySelector('.sirem-resize__handle') as HTMLElement;
    handle.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(true);

    box.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(false);
    expect(host.classList).not.toContain('sirem-resize-host--active');
  });

  it('should deselect when clicking outside the component', () => {
    const host = fixture.nativeElement as HTMLElement;
    const box = host.querySelector('.sirem-resize') as HTMLElement;
    box.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(true);

    box.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(true);

    document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(component.active()).toBe(false);
  });

  it('should keep only one active instance per selection group', () => {
    const second = TestBed.createComponent(SiremResize);
    second.detectChanges();
    const host1 = fixture.nativeElement as HTMLElement;
    const host2 = second.nativeElement as HTMLElement;
    const box1 = host1.querySelector('.sirem-resize') as HTMLElement;
    const box2 = host2.querySelector('.sirem-resize') as HTMLElement;

    box1.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    second.detectChanges();
    expect(component.active()).toBe(true);

    box2.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    second.detectChanges();
    expect(component.active()).toBe(false);
    expect(second.componentInstance.active()).toBe(true);
  });

  it('should render custom variant classes, styles and handle template', () => {
    const hostFixture = TestBed.createComponent(ResizeHost);
    hostFixture.detectChanges();
    const host = hostFixture.nativeElement as HTMLElement;
    const box = host.querySelector('.sirem-resize') as HTMLElement;
    expect(box.classList).toContain('sirem-resize--variant-custom');
    expect(box.classList).toContain('sirem-resize--handle-custom');
    expect(box.classList).toContain('mi-caja');
    expect(box.style.border).toBe('2px solid red');
    expect(host.querySelector('.custom-handle')?.textContent).toBe('se');
  });
});
