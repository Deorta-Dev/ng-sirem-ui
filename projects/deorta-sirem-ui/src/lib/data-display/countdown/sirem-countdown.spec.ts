import { TestBed } from '@angular/core/testing';
import { SiremCountdown } from './sirem-countdown';

describe('SiremCountdown', () => {
  it('should count down from duration and expose formatted time and progress', () => {
    const fixture = TestBed.createComponent(SiremCountdown);
    fixture.componentRef.setInput('duration', 125);
    fixture.detectChanges();
    const c = fixture.componentInstance;

    expect(c.totalMs()).toBe(125_000);
    expect(c.formatted()).toMatch(/^02:0[45]$/);
    expect(c.progress()).toBeGreaterThan(0.95);
    expect(fixture.nativeElement.querySelector('.sirem-countdown__bar')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.sirem-countdown__bar-fill')).toBeTruthy();
  });

  it('should support the time-based target mode with priority over duration', () => {
    const target = new Date(Date.now() + 3_660_000);
    const fixture = TestBed.createComponent(SiremCountdown);
    fixture.componentRef.setInput('duration', 5);
    fixture.componentRef.setInput('target', target);
    fixture.componentRef.setInput('indicator', 'circular');
    fixture.detectChanges();
    const c = fixture.componentInstance;

    expect(c.totalMs()).toBeGreaterThan(3_600_000);
    expect(c.formatted()).toMatch(/^01:0\d:\d\d$/);
    expect(fixture.nativeElement.querySelector('.sirem-countdown__ring-value')).toBeTruthy();
    expect(c.ringOffset()).toBeLessThan(2);
  });

  it('should support no indicator, custom tones and the critical state', () => {
    const fixture = TestBed.createComponent(SiremCountdown);
    fixture.componentRef.setInput('duration', 60);
    fixture.componentRef.setInput('indicator', 'none');
    fixture.componentRef.setInput('tone', 'accent');
    fixture.componentRef.setInput('criticalThreshold', 1.5);
    fixture.componentRef.setInput('label', 'Oferta');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const c = fixture.componentInstance;

    expect(el.querySelector('.sirem-countdown__bar')).toBeNull();
    expect(el.querySelector('.sirem-countdown__label')?.textContent).toContain('Oferta');
    expect(c.critical()).toBe(true);
    expect((el.querySelector('.sirem-countdown') as HTMLElement).className).toContain(
      'sirem-countdown--critical',
    );
  });

  it('should pause, resume and reset with playing state', () => {
    const fixture = TestBed.createComponent(SiremCountdown);
    fixture.componentRef.setInput('duration', 90);
    fixture.detectChanges();
    const c = fixture.componentInstance;

    expect(c.playing()).toBe(true);
    c.pause();
    expect(c.playing()).toBe(false);
    const pausedAt = c.remainingMs();
    c.start();
    expect(c.playing()).toBe(true);
    c.reset();
    expect(c.remainingMs()).toBe(90_000);
    expect(c.remainingMs()).toBeGreaterThanOrEqual(pausedAt);
  });
});
