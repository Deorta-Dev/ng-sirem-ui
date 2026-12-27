/** Entrada registrada para mantener una única selección activa por grupo. */
export interface SiremSelectionEntry {
  /** Grupo de selección actual. */
  group: () => string;
  /** Desactiva este elemento cuando otro del mismo grupo se activa. */
  deactivate: () => void;
}

/** Registro interno de selección única por grupo (compartido entre instancias). */
export class SiremSelectionRegistry {
  private readonly entries = new Set<SiremSelectionEntry>();

  register(entry: SiremSelectionEntry): () => void {
    this.entries.add(entry);
    return () => this.entries.delete(entry);
  }

  activate(entry: SiremSelectionEntry): void {
    const group = entry.group();
    for (const other of this.entries) {
      if (other !== entry && other.group() === group) other.deactivate();
    }
  }
}

/**
 * Escucha un `pointerdown` fuera del host y llama a `onOutside`.
 * Devuelve la función para quitar el listener.
 */
export function attachOutsideDeselect(
  host: HTMLElement,
  onOutside: () => void,
): () => void {
  if (typeof document === 'undefined') return () => {};
  const handler = (event: PointerEvent): void => {
    const target = event.target as Node | null;
    if (!target || !host.contains(target)) onOutside();
  };
  document.addEventListener('pointerdown', handler, true);
  return () => document.removeEventListener('pointerdown', handler, true);
}

/** Registro compartido por las instancias de `sirem-resize`. */
export const siremResizeSelection = new SiremSelectionRegistry();

/** Registro compartido por las instancias de `sirem-sortable`. */
export const siremSortableSelection = new SiremSelectionRegistry();
