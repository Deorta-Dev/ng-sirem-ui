import { TestBed } from '@angular/core/testing';
import { SiremSpinner } from './sirem-spinner';

describe('SiremSpinner', () => {
  it('should render the ring variant by default with loading semantics', () => {
    const fixture = TestBed.createComponent(SiremSpinner);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const root = el.querySelector('.sirem-spinner') as HTMLElement;

    expect(el.querySelector('.sirem-spinner__ring')).toBeTruthy();
    expect(root.getAttribute('role')).toBe('status');
    expect(root.getAttribute('aria-label')).toBe('Cargando…');
    expect(root.className).toContain('sirem-spinner--ring');
  });

  it('should render dots, bars and pulse variants with size and tone modifiers', () => {
    const fixture = TestBed.createComponent(SiremSpinner);
    fixture.componentRef.setInput('variant', 'dots');
    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('tone', 'accent');
    fixture.detectChanges();
    let el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.sirem-spinner__dot').length).toBe(3);
    expect((el.querySelector('.sirem-spinner') as HTMLElement).className).toContain(
      'sirem-spinner--lg',
    );
    expect((el.querySelector('.sirem-spinner') as HTMLElement).className).toContain(
      'sirem-spinner--accent',
    );

    fixture.componentRef.setInput('variant', 'bars');
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.sirem-spinner__bar').length).toBe(4);

    fixture.componentRef.setInput('variant', 'pulse');
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-spinner__pulse')).toBeTruthy();
  });

  it('should show an optional visible label and suppress the fallback aria label', () => {
    const fixture = TestBed.createComponent(SiremSpinner);
    fixture.componentRef.setInput('label', 'Guardando cambios…');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const root = el.querySelector('.sirem-spinner') as HTMLElement;
    expect(root.getAttribute('aria-label')).toBeNull();
    expect(root.textContent).toContain('Guardando cambios…');
  });
});
