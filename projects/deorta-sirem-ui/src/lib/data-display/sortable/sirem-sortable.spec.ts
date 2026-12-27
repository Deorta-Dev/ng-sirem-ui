import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiremSortable } from './sirem-sortable';
import { SiremSortableContainer } from './sirem-sortable.types';

interface Item {
  id: string;
  nombre: string;
}

@Component({
  standalone: true,
  imports: [SiremSortable],
  template: `
    <sirem-sortable [(items)]="items" [itemTemplate]="tpl" />
    <ng-template #tpl let-item let-index="index">
      <span class="custom-item">{{ index }}:{{ item.nombre }}</span>
    </ng-template>
  `,
})
class SortableHost {
  readonly items = signal<Item[]>([
    { id: 'a', nombre: 'Alfa' },
    { id: 'b', nombre: 'Beta' },
  ]);
}

function mockRect(el: HTMLElement, left: number, top: number, width: number, height: number): void {
  const rect: DOMRect = {
    x: left,
    y: top,
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    toJSON: () => ({}),
  };
  el.getBoundingClientRect = () => rect;
}

describe('SiremSortable', () => {
  let fixture: ComponentFixture<SiremSortable<Item>>;
  let component: SiremSortable<Item>;

  const initial: Item[] = [
    { id: 'a', nombre: 'Alfa' },
    { id: 'b', nombre: 'Beta' },
    { id: 'c', nombre: 'Gamma' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SiremSortable] }).compileComponents();
    fixture = TestBed.createComponent(SiremSortable) as ComponentFixture<SiremSortable<Item>>;
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', initial.map((item) => ({ ...item })));
    fixture.detectChanges();
  });

  it('should create and render the items', () => {
    expect(component).toBeTruthy();
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll(
      '.sirem-sortable__item',
    );
    expect(items.length).toBe(3);
    expect(items[0].textContent).toContain('Alfa');
  });

  it('should reorder with the keyboard and emit reordered', () => {
    let event: unknown = null;
    component.reordered.subscribe((e) => (event = e));
    const first = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-sortable__item',
    ) as HTMLElement;
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();

    expect(component.items().map((item) => item.id)).toEqual(['b', 'a', 'c']);
    expect(event).toEqual(
      expect.objectContaining({ fromIndex: 0, toIndex: 1, item: expect.objectContaining({ id: 'a' }) }),
    );
  });

  it('should not reorder when disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const first = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-sortable__item',
    ) as HTMLElement;
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(component.items().map((item) => item.id)).toEqual(['a', 'b', 'c']);
  });

  it('should apply layout, variant, size and handle options', () => {
    fixture.componentRef.setInput('layout', 'grid');
    fixture.componentRef.setInput('variant', 'outlined');
    fixture.componentRef.setInput('size', 'sm');
    fixture.componentRef.setInput('columns', 2);
    fixture.componentRef.setInput('showHandle', false);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.sirem-sortable__list--grid')).toBeTruthy();
    const item = host.querySelector('.sirem-sortable__item') as HTMLElement;
    expect(item.classList).toContain('sirem-sortable__item--outlined');
    expect(item.classList).toContain('sirem-sortable__item--sm');
    expect(host.querySelector('.sirem-sortable__handle')).toBeNull();
  });

  it('should apply custom layout, list styles and per-item classes/styles', () => {
    component.items.set([...initial]);
    fixture.componentRef.setInput('layout', 'custom');
    fixture.componentRef.setInput('gridTemplateAreas', '"hero a b"');
    fixture.componentRef.setInput('gridTemplateColumns', 'repeat(3, 1fr)');
    fixture.componentRef.setInput('listClass', 'mi-grid');
    fixture.componentRef.setInput('listStyle', { 'align-items': 'start' });
    fixture.componentRef.setInput('itemClass', (_item: Item, index: number) => `pos-${index}`);
    fixture.componentRef.setInput('itemStyle', (_item: Item, index: number) => ({
      'grid-area': `area-${index}`,
      color: 'red',
    }));
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const list = host.querySelector('.sirem-sortable__list') as HTMLElement;
    expect(list.classList).toContain('sirem-sortable__list--custom');
    expect(list.classList).toContain('mi-grid');
    expect(list.style.gridTemplateAreas).toContain('hero a b');
    expect(list.style.gridTemplateColumns).toContain('repeat(3');
    const items = Array.from(host.querySelectorAll<HTMLElement>('.sirem-sortable__item'));
    expect(items[0].classList).toContain('pos-0');
    expect(items[1].classList).toContain('pos-1');
    expect(items[1].style.gridArea).toBe('area-1');
    expect(items[1].style.color).toBe('red');
  });

  it('should reorder in custom layout with the keyboard', () => {
    fixture.componentRef.setInput('layout', 'custom');
    fixture.componentRef.setInput('gridTemplateColumns', 'repeat(3, 1fr)');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const first = host.querySelector('.sirem-sortable__item') as HTMLElement;
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(component.items().map((item) => item.id)).toEqual(['b', 'a', 'c']);
  });

  it('should use the custom layout preview and nearest target while dragging', () => {
    fixture.componentRef.setInput('layout', 'custom');
    fixture.componentRef.setInput('gridTemplateColumns', 'repeat(3, 1fr)');
    fixture.componentRef.setInput('itemStyle', (_item: Item, index: number) => ({
      'grid-area': `area-${index}`,
    }));
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const items = Array.from(host.querySelectorAll<HTMLElement>('.sirem-sortable__item'));
    items.forEach((el, i) => mockRect(el, i * 200, 0, 200, 100));
    const list = host.querySelector('.sirem-sortable__list') as HTMLElement;
    mockRect(list, 0, 0, 600, 100);

    items[0].dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 }));
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 500, clientY: 50 }));
    fixture.detectChanges();

    const placeholder = host.querySelector('.sirem-sortable__placeholder') as HTMLElement;
    expect(placeholder).toBeTruthy();
    expect(placeholder.style.gridArea).toBe('area-2');
    expect(host.querySelectorAll('[data-sirem-sortable-item]').length).toBe(2);
    expect(host.querySelector('.sirem-sortable__ghost')).toBeTruthy();

    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 500, clientY: 50 }));
    fixture.detectChanges();
    expect(component.items().map((item) => item.id)).toEqual(['b', 'c', 'a']);
  });

  it('should reorder by dragging with pointer events', () => {
    const host = fixture.nativeElement as HTMLElement;
    const items = Array.from(host.querySelectorAll<HTMLElement>('.sirem-sortable__item'));
    items.forEach((el, i) => mockRect(el, 0, i * 40, 200, 40));
    const list = host.querySelector('.sirem-sortable__list') as HTMLElement;
    mockRect(list, 0, 0, 200, 120);

    items[0].dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 }));
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 10, clientY: 100 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 10, clientY: 100 }));
    fixture.detectChanges();

    expect(component.items().map((item) => item.id)).toEqual(['b', 'c', 'a']);
  });

  it('should render the empty state', () => {
    fixture.componentRef.setInput('items', []);
    fixture.componentRef.setInput('emptyText', 'Nada por aquí');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nada por aquí');
  });

  it('should only use grab cursor on the handle when handleOnly is true', () => {
    fixture.componentRef.setInput('handleOnly', true);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const root = host.querySelector('.sirem-sortable') as HTMLElement;
    expect(root.classList).toContain('sirem-sortable--handle-only');
  });

  it('should hide controls permanently with activation never', () => {
    fixture.componentRef.setInput('activation', 'never');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const root = host.querySelector('.sirem-sortable') as HTMLElement;
    expect(root.classList).toContain('sirem-sortable--activation-never');
    const items = host.querySelectorAll<HTMLElement>('.sirem-sortable__item');
    items[0].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBeNull();
  });

  it('should activate items on click and apply selected activation classes', () => {
    fixture.componentRef.setInput('activation', 'selected');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const root = host.querySelector('.sirem-sortable') as HTMLElement;
    expect(root.classList).toContain('sirem-sortable--activation-selected');
    const items = host.querySelectorAll<HTMLElement>('.sirem-sortable__item');
    items[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBe('b');
    expect(items[1].classList).toContain('sirem-sortable__item--active');
    items[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBeNull();
  });

  it('should deselect when clicking outside the component', () => {
    fixture.componentRef.setInput('activation', 'selected');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const items = host.querySelectorAll<HTMLElement>('.sirem-sortable__item');
    items[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBe('b');

    host.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBe('b');

    document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBeNull();
  });

  it('should keep a single active item and clear it when the item is removed', () => {
    fixture.componentRef.setInput('activation', 'selected');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const items = host.querySelectorAll<HTMLElement>('.sirem-sortable__item');

    items[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBe('b');

    items[2].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();
    expect(component.activeKey()).toBe('c');
    expect(items[1].classList).not.toContain('sirem-sortable__item--active');
    expect(items[2].classList).toContain('sirem-sortable__item--active');

    component.items.set(component.items().filter((item) => item.id !== 'c'));
    fixture.detectChanges();
    expect(component.activeKey()).toBeNull();
  });

  it('should support containers mode and keyboard moves inside a container', () => {
    const containers: SiremSortableContainer<Item>[] = [
      {
        id: 'todo',
        title: 'Pendientes',
        items: [
          { id: 'a', nombre: 'Alfa' },
          { id: 'b', nombre: 'Beta' },
        ],
      },
      { id: 'done', title: 'Hechas', items: [] },
    ];
    fixture.componentRef.setInput('layout', 'containers');
    fixture.componentRef.setInput('containers', containers);
    fixture.detectChanges();

    let event: unknown = null;
    component.containerMoved.subscribe((e) => (event = e));
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('.sirem-sortable__container').length).toBe(2);
    expect(host.textContent).toContain('Pendientes');
    expect(host.textContent).toContain('Hechas');

    const first = host.querySelector('.sirem-sortable__item') as HTMLElement;
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();

    expect(component.containers()[0].items.map((item) => item.id)).toEqual(['b', 'a']);
    expect(event).toEqual(
      expect.objectContaining({
        fromContainerId: 'todo',
        toContainerId: 'todo',
        fromIndex: 0,
        toIndex: 1,
      }),
    );
  });

  it('should move items between containers by dragging', () => {
    const containers: SiremSortableContainer<Item>[] = [
      {
        id: 'todo',
        title: 'Pendientes',
        items: [
          { id: 'a', nombre: 'Alfa' },
          { id: 'b', nombre: 'Beta' },
        ],
      },
      {
        id: 'done',
        title: 'Hechas',
        items: [{ id: 'c', nombre: 'Gamma' }],
      },
    ];
    fixture.componentRef.setInput('layout', 'containers');
    fixture.componentRef.setInput('containers', containers);
    fixture.detectChanges();

    let event: unknown = null;
    component.containerMoved.subscribe((e) => (event = e));
    const host = fixture.nativeElement as HTMLElement;
    const lists = Array.from(
      host.querySelectorAll<HTMLElement>('[data-sirem-sortable-container]'),
    );
    mockRect(lists[0], 0, 0, 200, 120);
    mockRect(lists[1], 220, 0, 200, 120);
    const items = Array.from(host.querySelectorAll<HTMLElement>('[data-sirem-sortable-item]'));
    mockRect(items[0], 0, 0, 200, 40);
    mockRect(items[1], 0, 40, 200, 40);
    mockRect(items[2], 220, 0, 200, 40);

    items[0].dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 }));
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 300, clientY: 60 }));
    window.dispatchEvent(new MouseEvent('pointerup', { clientX: 300, clientY: 60 }));
    fixture.detectChanges();

    expect(component.containers()[0].items.map((item) => item.id)).toEqual(['b']);
    expect(component.containers()[1].items.map((item) => item.id)).toEqual(['c', 'a']);
    expect(event).toEqual(
      expect.objectContaining({
        fromContainerId: 'todo',
        toContainerId: 'done',
        fromIndex: 0,
        toIndex: 1,
      }),
    );
  });

  it('should render a custom item template', async () => {
    const hostFixture = TestBed.createComponent(SortableHost);
    hostFixture.detectChanges();
    await hostFixture.whenStable();
    const host = hostFixture.nativeElement as HTMLElement;
    const custom = host.querySelectorAll('.custom-item');
    expect(custom.length).toBe(2);
    expect(custom[0].textContent).toContain('0:Alfa');
    expect(custom[1].textContent).toContain('1:Beta');
  });
});
