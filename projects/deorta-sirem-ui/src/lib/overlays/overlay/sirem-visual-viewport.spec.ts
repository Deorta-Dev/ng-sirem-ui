import {
  observeSiremViewport,
  readSiremVisualViewport,
} from './sirem-visual-viewport';

function fakeWindow(over: {
  innerWidth?: number;
  innerHeight?: number;
  visualViewport?: unknown;
}) {
  return over as unknown as Window;
}

describe('sirem-visual-viewport', () => {
  it('uses layout viewport metrics when VisualViewport is unavailable', () => {
    const metrics = readSiremVisualViewport(
      fakeWindow({ innerWidth: 1024, innerHeight: 768 }),
    );
    expect(metrics).toEqual({
      left: 0,
      top: 0,
      width: 1024,
      height: 768,
      layoutWidth: 1024,
      layoutHeight: 768,
      scale: 1,
      keyboardOpen: false,
    });
  });

  it('detects the mobile keyboard and pan offsets from visualViewport', () => {
    const metrics = readSiremVisualViewport(
      fakeWindow({
        innerWidth: 360,
        innerHeight: 800,
        visualViewport: {
          width: 360,
          height: 420,
          offsetLeft: 0,
          offsetTop: 90,
          scale: 1,
        },
      }),
    );
    expect(metrics.width).toBe(360);
    expect(metrics.height).toBe(420);
    expect(metrics.top).toBe(90);
    expect(metrics.keyboardOpen).toBe(true);
  });

  it('subscribes to window and visualViewport changes and cleans up', () => {
    const visual = Object.assign(new EventTarget(), {
      width: 360,
      height: 420,
      offsetLeft: 0,
      offsetTop: 0,
      scale: 1,
    });
    const target = Object.assign(new EventTarget(), {
      visualViewport: visual,
      innerWidth: 360,
      innerHeight: 800,
    });
    let calls = 0;
    const stop = observeSiremViewport(() => calls++, target as unknown as Window);

    target.dispatchEvent(new Event('resize'));
    target.dispatchEvent(new Event('orientationchange'));
    visual.dispatchEvent(new Event('resize'));
    visual.dispatchEvent(new Event('scroll'));
    expect(calls).toBe(4);

    stop();
    target.dispatchEvent(new Event('resize'));
    visual.dispatchEvent(new Event('resize'));
    visual.dispatchEvent(new Event('scroll'));
    expect(calls).toBe(4);
  });
});
