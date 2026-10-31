import { acquireScrollLock } from './sirem-scroll-lock';

describe('sirem-scroll-lock', () => {
  afterEach(() => {
    // Limpieza de cualquier style residual
    document.querySelectorAll('[data-sirem-scroll-lock]').forEach((el) => el.remove());
  });

  it('inyecta estilos para ocultar el scrollbar y mantiene la posición intacta', () => {
    const originalScrollY = 320;
    Object.defineProperty(window, 'scrollY', { value: originalScrollY, writable: true, configurable: true });

    const release = acquireScrollLock();
    expect(document.querySelector('[data-sirem-scroll-lock]')).not.toBeNull();
    // La posición de scroll no se resetea a 0
    expect(window.scrollY).toBe(originalScrollY);

    release();
    expect(document.querySelector('[data-sirem-scroll-lock]')).toBeNull();
    expect(window.scrollY).toBe(originalScrollY);
  });

  it('gestiona múltiples bloqueos concurrentes sin retirar estilos prematuramente', () => {
    const release1 = acquireScrollLock();
    const release2 = acquireScrollLock();

    expect(document.querySelector('[data-sirem-scroll-lock]')).not.toBeNull();

    release1();
    // Aún debe estar activo porque release2 sigue pendiente
    expect(document.querySelector('[data-sirem-scroll-lock]')).not.toBeNull();

    release2();
    expect(document.querySelector('[data-sirem-scroll-lock]')).toBeNull();
  });
});
