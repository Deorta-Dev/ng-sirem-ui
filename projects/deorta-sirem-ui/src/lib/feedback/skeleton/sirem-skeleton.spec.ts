import { TestBed } from '@angular/core/testing';
import { SiremSkeleton } from './sirem-skeleton';

describe('SiremSkeleton', () => {
  it('should render text lines with the default loading semantics', () => {
    const fixture = TestBed.createComponent(SiremSkeleton);
    fixture.componentRef.setInput('lines', 4);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.sirem-skeleton__shape--line').length).toBe(4);
    const root = el.querySelector('.sirem-skeleton') as HTMLElement;
    expect(root.getAttribute('role')).toBe('status');
    expect(root.getAttribute('aria-busy')).toBe('true');
    expect(root.className).toContain('sirem-skeleton--shimmer');
  });

  it('should support title, rect, circle and card variants', () => {
    const fixture = TestBed.createComponent(SiremSkeleton);

    fixture.componentRef.setInput('variant', 'title');
    fixture.detectChanges();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.sirem-skeleton__lines--title'),
    ).toBeTruthy();

    fixture.componentRef.setInput('variant', 'rect');
    fixture.componentRef.setInput('width', '12rem');
    fixture.componentRef.setInput('height', '4rem');
    fixture.detectChanges();
    const rect = (fixture.nativeElement as HTMLElement).querySelector(
      '.sirem-skeleton__shape--rect',
    ) as HTMLElement;
    expect(rect.style.width).toBe('12rem');
    expect(rect.style.height).toBe('4rem');

    fixture.componentRef.setInput('variant', 'circle');
    fixture.detectChanges();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.sirem-skeleton__shape--circle'),
    ).toBeTruthy();

    fixture.componentRef.setInput('variant', 'card');
    fixture.componentRef.setInput('animation', 'pulse');
    fixture.componentRef.setInput('lines', 2);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.sirem-skeleton__card')).toBeTruthy();
    expect(el.querySelector('.sirem-skeleton__avatar')).toBeTruthy();
    expect(el.querySelectorAll('.sirem-skeleton__shape--line').length).toBe(2);
    expect((el.querySelector('.sirem-skeleton') as HTMLElement).className).toContain(
      'sirem-skeleton--pulse',
    );
  });

  it('should allow hiding the avatar and marking the skeleton as decorative', () => {
    const fixture = TestBed.createComponent(SiremSkeleton);
    fixture.componentRef.setInput('variant', 'card');
    fixture.componentRef.setInput('avatar', false);
    fixture.componentRef.setInput('decorative', true);
    fixture.componentRef.setInput('animation', 'none');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const root = el.querySelector('.sirem-skeleton') as HTMLElement;

    expect(el.querySelector('.sirem-skeleton__avatar')).toBeNull();
    expect(root.getAttribute('role')).toBeNull();
    expect(root.getAttribute('aria-hidden')).toBe('true');
    expect(root.className).toContain('sirem-skeleton--none');
  });
});
