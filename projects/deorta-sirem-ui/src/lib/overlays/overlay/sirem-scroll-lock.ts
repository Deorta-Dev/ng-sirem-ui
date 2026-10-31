/**
 * Gestor de bloqueo de desplazamiento global para overlays (SIREM).
 *
 * Oculta la barra de desplazamiento global y desactiva el scroll de la página
 * sin alterar la posición actual del usuario (sin saltos al inicio).
 * Permite el scroll interno de los paneles con clase `.sirem-overlay-panel`.
 */

let lockCount = 0;
let savedX = 0;
let savedY = 0;
let styleEl: HTMLStyleElement | null = null;

const onWheel = (e: WheelEvent) => {
  const target = e.target as HTMLElement | null;
  if (target && target.closest('.sirem-overlay-panel')) {
    return;
  }
  e.preventDefault();
};

const onTouchMove = (e: TouchEvent) => {
  const target = e.target as HTMLElement | null;
  if (target && target.closest('.sirem-overlay-panel')) {
    return;
  }
  e.preventDefault();
};

const onScroll = () => {
  if (typeof window !== 'undefined' && (window.scrollX !== savedX || window.scrollY !== savedY)) {
    window.scrollTo(savedX, savedY);
  }
};

const onKeyDown = (e: KeyboardEvent) => {
  const target = e.target as HTMLElement | null;
  if (target && target.closest('.sirem-overlay-panel')) {
    return;
  }
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      (target as HTMLElement).isContentEditable)
  ) {
    if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault();
    }
    return;
  }
  if ([' ', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
    e.preventDefault();
  }
};

function injectHideScrollbarStyle(): void {
  if (typeof document === 'undefined') return;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.setAttribute('data-sirem-scroll-lock', '');
    styleEl.textContent = `
      html, body {
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }
      html::-webkit-scrollbar,
      body::-webkit-scrollbar {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
      }
    `;
    document.head.appendChild(styleEl);
  }
}

function removeHideScrollbarStyle(): void {
  if (styleEl && styleEl.parentNode) {
    styleEl.parentNode.removeChild(styleEl);
    styleEl = null;
  }
}

/**
 * Desactiva el scroll global de la página y oculta la barra de scroll,
 * manteniendo intacta la posición actual. Devuelve una función para liberar el bloqueo.
 */
export function acquireScrollLock(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  if (lockCount === 0) {
    savedX = window.scrollX || document.documentElement.scrollLeft || document.body.scrollLeft || 0;
    savedY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    injectHideScrollbarStyle();

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown, { passive: false });
  }

  lockCount++;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);

    if (lockCount === 0) {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);

      removeHideScrollbarStyle();
    }
  };
}
