/**
 * Capa de overlays: elemento compartido a pantalla completa.
 *
 * Se gestiona como singleton de módulo en lugar de por inyección de
 * dependencias, porque un provider a nivel de componente solo es visible
 * para ese componente y sus hijos de vista: la directiva se usa en
 * cualquier página y nunca vería un token definido en otro componente.
 *
 * La capa se crea bajo demanda y se inserta en `<body>`, de modo que
 * funciona aunque la app no monte `<sirem-overlay-viewport>`. Los estilos se
 * inyectan una sola vez por la misma razón: si vivieran en el `styleUrl` del
 * componente, no existirían cuando el componente no se usa.
 */

/** `z-index` por defecto de la capa. */
const DEFAULT_ZINDEX = 1200;

const STYLE_ID = 'sirem-overlay-styles';

const CSS = `
.sirem-overlay-layer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform-origin: top left;
  /* La capa no intercepta clics; solo los paneles con contenido lo hacen. */
  pointer-events: none;
  overflow: visible;
}
.sirem-overlay-panel {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  pointer-events: auto;
  /* Si el panel es más alto que el hueco disponible, scrollea él mismo. */
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  /* La directiva recalcula el alto maximo con la medicion real; este es
     el respaldo inicial, para que un panel alto nunca desborde la pantalla. */
  max-width: 100vw;
  max-height: 100vh;
  visibility: hidden;
  opacity: 0;
  /*
   * El panel se posiciona con transform inline (translate3d). Por eso la
   * entrada se hace con la propiedad scale (se compone con el transform y no
   * lo pisa) y con el origen en el lado del disparador: crece desde el y no
   * desde la esquina de la pantalla.
   */
  scale: 0.97;
  transform-origin: var(--sirem-overlay-origin, center);
  transition:
    opacity var(--sirem-duration-fast, 120ms) var(--sirem-ease, ease),
    scale var(--sirem-duration-fast, 120ms) var(--sirem-ease-out, ease),
    visibility var(--sirem-duration-fast, 120ms);
}
.sirem-overlay-panel--visible {
  visibility: visible;
  opacity: 1;
  scale: 1;
}
.sirem-overlay__panel {
  min-width: 12rem;
  border-radius: var(--sirem-radius-lg, 1.5rem);
  border: 1px solid var(--sirem-border, #e2e3e8);
  background: var(--sirem-surface, #ffffff);
  padding: 0.375rem;
  box-shadow: var(--sirem-shadow-md, 0 10px 30px rgb(18 20 24 / 0.06));
}
.sirem-overlay__item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0.625rem;
  border: 0;
  border-radius: var(--sirem-radius-pill, 999px);
  background: none;
  padding: 0.5rem 0.625rem;
  font-size: 0.875rem;
  font-family: inherit;
  text-align: left;
  color: var(--sirem-text-soft, #3c3d42);
  cursor: pointer;
  transition:
    background-color var(--sirem-duration-fast, 120ms) var(--sirem-ease, ease),
    color var(--sirem-duration-fast, 120ms) var(--sirem-ease, ease);
}
.sirem-overlay__item:hover:not(:disabled) {
  background: var(--sirem-surface-hover, #eceef2);
  color: var(--sirem-text, #1a1a1a);
}
.sirem-overlay__item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.sirem-overlay__item--active {
  background: var(--sirem-tint-bg, #f3ffc7);
  color: var(--sirem-tint-text, #3f4a00);
  font-weight: 600;
}
@media (prefers-reduced-motion: reduce) {
  .sirem-overlay-panel {
    transition: none;
    scale: 1;
  }
}
`;

let layer: HTMLElement | null = null;

function ensureStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

/** Devuelve la capa compartida, creándola la primera vez. */
export function siremOverlayLayer(): HTMLElement {
  // En SSR no hay `document`: se devuelve un dummy para no romper el render.
  if (typeof document === 'undefined') {
    return { appendChild: () => {}, style: {} } as unknown as HTMLElement;
  }
  ensureStyles();
  if (layer?.isConnected) return layer;

  layer = document.createElement('div');
  layer.className = 'sirem-overlay-layer';
  layer.style.zIndex = String(DEFAULT_ZINDEX);
  document.body.appendChild(layer);
  return layer;
}

/** Fija el `z-index` de la capa (lo usa `sirem-overlay-viewport`). */
export function setSiremOverlayZIndex(value: number): void {
  siremOverlayLayer().style.zIndex = String(value);
}

/**
 * Ajusta la capa de overlays al viewport visible: en móvil con teclado, la
 * capa se traslada y se acota al área por encima del teclado para que los
 * paneles se posicionen y hagan scroll dentro de lo realmente visible.
 */
export function syncSiremOverlayLayerViewport(metrics: {
  left: number;
  top: number;
  width: number;
  height: number;
}): void {
  if (!layer) return;
  layer.style.width = `${metrics.width}px`;
  layer.style.height = `${metrics.height}px`;
  layer.style.transform = `translate3d(${metrics.left}px, ${metrics.top}px, 0)`;
}
