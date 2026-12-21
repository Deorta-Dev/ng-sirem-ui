/**
 * Métricas del viewport visual (VisualViewport API) con respaldo para SSR o
 * navegadores sin soporte.
 *
 * En móvil, cuando aparece el teclado, el viewport de layout (`innerHeight`)
 * puede seguir ocupando toda la pantalla mientras el viewport **visible**
 * (`visualViewport`) se reduce y se desplaza. Los overlays y la paleta usan
 * estas métricas para mantenerse dentro del área realmente visible.
 */
export interface SiremVisualViewportMetrics {
  /** Desplazamiento horizontal de la ventana visible respecto al layout. */
  left: number;
  /** Desplazamiento vertical de la ventana visible respecto al layout. */
  top: number;
  /** Ancho visible en px CSS. */
  width: number;
  /** Alto visible en px CSS (excluye el teclado en móvil). */
  height: number;
  /** Ancho del viewport de layout (`window.innerWidth`). */
  layoutWidth: number;
  /** Alto del viewport de layout (`window.innerHeight`). */
  layoutHeight: number;
  /** Escala de zoom visual. */
  scale: number;
  /** `true` si la altura visible está reducida de forma notable respecto al layout. */
  keyboardOpen: boolean;
}

/** Sin ventana (SSR): geometría neutra para no romper el render. */
const EMPTY_VIEWPORT: SiremVisualViewportMetrics = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  layoutWidth: 0,
  layoutHeight: 0,
  scale: 1,
  keyboardOpen: false,
};

/** Diferencia mínima de altura para considerar que el teclado está abierto. */
const KEYBOARD_HEIGHT_THRESHOLD = 120;

/** Lee la geometría visible actual. */
export function readSiremVisualViewport(win?: Window | null): SiremVisualViewportMetrics {
  const target = win ?? (typeof window !== 'undefined' ? window : null);
  if (!target) return EMPTY_VIEWPORT;

  const layoutWidth = target.innerWidth || 0;
  const layoutHeight = target.innerHeight || 0;
  const visual = target.visualViewport;
  if (!visual) {
    return {
      left: 0,
      top: 0,
      width: layoutWidth,
      height: layoutHeight,
      layoutWidth,
      layoutHeight,
      scale: 1,
      keyboardOpen: false,
    };
  }

  const width = visual.width > 0 ? visual.width : layoutWidth;
  const height = visual.height > 0 ? visual.height : layoutHeight;
  const left = Number.isFinite(visual.offsetLeft) ? visual.offsetLeft : 0;
  const top = Number.isFinite(visual.offsetTop) ? visual.offsetTop : 0;
  const scale = visual.scale > 0 ? visual.scale : 1;
  const keyboardOpen = layoutHeight - height > KEYBOARD_HEIGHT_THRESHOLD;

  return {
    left,
    top,
    width,
    height,
    layoutWidth,
    layoutHeight,
    scale,
    keyboardOpen,
  };
}

/**
 * Suscribe `onChange` a los cambios de viewport: resize/orientation de la
 * ventana y resize/scroll del viewport visual (teclado, scroll de página,
 * zoom). Devuelve la función para cancelar la suscripción.
 */
export function observeSiremViewport(onChange: () => void, win?: Window | null): () => void {
  const target = win ?? (typeof window !== 'undefined' ? window : null);
  if (!target) return () => {};

  const handler = () => onChange();
  target.addEventListener('resize', handler);
  target.addEventListener('orientationchange', handler);
  const visual = target.visualViewport;
  visual?.addEventListener('resize', handler);
  visual?.addEventListener('scroll', handler);

  return () => {
    target.removeEventListener('resize', handler);
    target.removeEventListener('orientationchange', handler);
    visual?.removeEventListener('resize', handler);
    visual?.removeEventListener('scroll', handler);
  };
}
