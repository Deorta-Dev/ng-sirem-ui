/** Disposición del componente `sirem-sortable`. */
export type SiremSortableLayout = 'list' | 'grid' | 'custom' | 'containers';

/** Estilo visual de cada elemento o contenedor ordenable. */
export type SiremSortableVariant = 'plain' | 'outlined' | 'card' | 'soft';

/** Cuándo mostrar los controles de ordenación. */
export type SiremSortableActivation = 'always' | 'hover' | 'selected' | 'click' | 'never';

/** Tamaño (relleno y tipografía) de los elementos ordenables. */
export type SiremSortableSize = 'sm' | 'md' | 'lg';

/** Función de seguimiento para `@for`; por defecto usa `item.id` o el índice. */
export type SiremSortableTrackFn<T = unknown> = (item: T, index: number) => unknown;

/** Mapa de propiedades CSS para `listStyle`/`itemStyle` (nombres kebab-case o camelCase). */
export type SiremSortableStyle = Record<string, string | number | null | undefined>;

/** Devuelve clases CSS extra para un elemento según sus datos y posición. */
export type SiremSortableItemClassFn<T = unknown> = (item: T, index: number) => string;

/**
 * Devuelve estilos CSS extra para un elemento según sus datos y posición.
 * En `layout="custom"` permite asignar `grid-area`, `grid-column`, `grid-row`, etc.
 */
export type SiremSortableItemStyleFn<T = unknown> = (
  item: T,
  index: number,
) => SiremSortableStyle | null;

/**
 * Contexto que recibe `itemTemplate` en cada elemento.
 * Se usa `let-item` (equivale a `$implicit`) y opcionalmente `let-index`/`let-containerId`.
 */
export interface SiremSortableItemContext<T = unknown> {
  /** El elemento actual (equivale a `let-item`). */
  $implicit: T;
  /** El elemento actual, alias explícito. */
  item: T;
  /** Posición actual dentro de su lista o contenedor (base 0). */
  index: number;
  /** Id del contenedor en modo `containers`; `null` en una lista única. */
  containerId: string | null;
}

/**
 * Contexto que recibe `containerHeaderTemplate` en modo `containers`.
 * Se usa `let-container` (equivale a `$implicit`) y opcionalmente `let-index`/`let-count`.
 */
export interface SiremSortableContainerHeaderContext<T = unknown> {
  /** El contenedor actual (equivale a `let-container`). */
  $implicit: SiremSortableContainer<T>;
  /** El contenedor actual, alias explícito. */
  container: SiremSortableContainer<T>;
  /** Posición del contenedor dentro del tablero (base 0). */
  index: number;
  /** Cantidad de elementos que contiene en este momento. */
  count: number;
}

/** Contenedor de elementos para el modo `containers` (p. ej. una columna de tablero). */
export interface SiremSortableContainer<T = unknown> {
  /** Identificador único del contenedor. */
  id: string;
  /** Título visible en la cabecera por defecto. */
  title?: string;
  /** Descripción corta opcional en la cabecera por defecto. */
  description?: string;
  /** Elementos que contiene el contenedor. */
  items: T[];
}

/** Evento `reordered` al soltar o mover un elemento con el teclado en modo lista/cuadrícula. */
export interface SiremSortableMoveEvent<T = unknown> {
  /** Elemento que se movió. */
  item: T;
  /** Posición anterior (base 0). */
  fromIndex: number;
  /** Posición nueva (base 0). */
  toIndex: number;
  /** Arreglo completo ya ordenado. */
  items: T[];
}

/** Evento `containerMoved` al mover un elemento dentro o entre contenedores. */
export interface SiremSortableContainerMoveEvent<T = unknown> {
  /** Elemento que se movió. */
  item: T;
  /** Id del contenedor de origen. */
  fromContainerId: string;
  /** Posición anterior dentro del contenedor de origen (base 0). */
  fromIndex: number;
  /** Id del contenedor de destino. */
  toContainerId: string;
  /** Posición nueva dentro del contenedor de destino (base 0). */
  toIndex: number;
  /** Estructura completa de contenedores ya actualizada. */
  containers: SiremSortableContainer<T>[];
}
