import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Marca cualquier elemento dentro de `itemTemplate` como asa de arrastre.
 *
 * Úsala para construir tu propia asa cuando pongas `showHandle="false"` y
 * `handleOnly="true"`: solo los elementos con esta directiva (o el atributo
 * `data-sirem-sortable-handle`) iniciarán el arrastre.
 *
 * ```html
 * <ng-template #item let-tarea>
 *   <span siremSortableHandle aria-hidden="true">⋮⋮</span>
 *   {{ tarea.titulo }}
 * </ng-template>
 * ```
 */
@Directive({
  selector: '[siremSortableHandle]',
  standalone: true,
  host: {
    '[attr.data-sirem-sortable-handle]': '""',
  },
})
export class SiremSortableHandle {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    element.style.cursor = 'grab';
    element.style.touchAction = 'none';
  }
}
