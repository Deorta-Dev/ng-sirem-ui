/** Borde o esquina desde la que se puede redimensionar. */
export type SiremResizeEdge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

/** Modo de medición del redimensionado: píxeles libres o celdas de grid (columnas/filas). */
export type SiremResizeSizeMode = 'px' | 'grid';

/** Eje permitido al redimensionar: ambos, solo horizontal (ancho/columnas) o solo vertical (alto/filas). */
export type SiremResizeAxis = 'both' | 'x' | 'y';

/** Estilo visual del contenedor redimensionable. */
export type SiremResizeVariant = 'plain' | 'outlined' | 'card' | 'soft' | 'ghost' | 'custom';

/** Estilo visual del asa de redimensionado. */
export type SiremResizeHandleVariant = 'dots' | 'line' | 'pill' | 'custom';

/** Cuándo mostrar los controles de redimensionado. */
export type SiremResizeActivation = 'always' | 'hover' | 'selected' | 'click';

/** Mapa de propiedades CSS para `containerStyle`/`handleStyle` (nombres kebab-case o camelCase). */
export type SiremResizeStyle = Record<string, string | number | null | undefined>;

/** Datos que acompañan a los eventos de redimensionado. */
export interface SiremResizeInfo {
  /** Ancho actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`). */
  width: number | null;
  /** Alto actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`). */
  height: number | null;
  /** Columnas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles. */
  columnSpan: number | null;
  /** Filas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles. */
  rowSpan: number | null;
  /** Borde o esquina que se está arrastrando. */
  edge: SiremResizeEdge;
}

/**
 * Contexto que recibe `handleTemplate` en cada asa.
 * Se usa `let-edge` (equivale a `$implicit`) y opcionalmente `let-width`/`let-height`/`let-resizing`.
 */
export interface SiremResizeHandleContext {
  /** Borde o esquina del asa actual (equivale a `let-edge`). */
  $implicit: SiremResizeEdge;
  /** Borde o esquina del asa actual, alias explícito. */
  edge: SiremResizeEdge;
  /** Ancho actual en px o `null`. */
  width: number | null;
  /** Alto actual en px o `null`. */
  height: number | null;
  /** `true` mientras esta asa se está arrastrando. */
  resizing: boolean;
}
