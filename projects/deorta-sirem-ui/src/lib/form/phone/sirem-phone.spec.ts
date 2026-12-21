import { TestBed } from '@angular/core/testing';
import { provideSiremI18n, SiremI18nService } from '../../i18n/sirem-i18n.service';
import { SiremPhone } from './sirem-phone';

describe('SiremPhone', () => {
  it('should default to dial code +57 (Colombia) and expose the selected country', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    expect(c.dialCode()).toBe('57');
    expect(c.selectedCountry().iso).toBe('CO');
    expect(fixture.nativeElement.querySelector('.sirem-phone__dial')?.textContent).toContain('+57');
  });

  it('should configure defaultDialCode and defaultCountry (including shared dial codes)', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.componentRef.setInput('defaultDialCode', '+44');
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedCountry().iso).toBe('GB');
    expect(fixture.componentInstance.dialCode()).toBe('44');

    fixture.componentRef.setInput('defaultDialCode', 1);
    fixture.componentRef.setInput('defaultCountry', 'CA');
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedCountry().iso).toBe('CA');
    expect(fixture.componentInstance.dialCode()).toBe('1');
  });

  it('should sanitize national input and emit the full international value', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    const input = fixture.nativeElement.querySelector('.sirem-phone__input') as HTMLInputElement;
    input.value = '300 111-2233';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(c.national()).toBe('3001112233');
    expect(input.value).toBe('3001112233');
    expect(c.value()).toBe('+573001112233');
  });

  it('should infer the country from an external international value', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    fixture.componentRef.setInput('value', '+44 7911 123456');
    fixture.detectChanges();
    fixture.detectChanges();

    const c = fixture.componentInstance;
    expect(c.selectedCountry().iso).toBe('GB');
    expect(c.dialCode()).toBe('44');
    expect(c.national()).toBe('7911123456');
  });

  it('should filter countries by name, ISO code and dial code (accent-insensitive)', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;

    c.search.set('colombia');
    expect(c.filteredCountries().some((country) => country.iso === 'CO')).toBe(true);

    c.search.set('republica');
    expect(c.filteredCountries().some((country) => country.iso === 'DO')).toBe(true);

    c.search.set('+57');
    expect(c.filteredCountries()[0].iso).toBe('CO');

    c.search.set('co');
    expect(c.filteredCountries().some((country) => country.iso === 'CO')).toBe(true);
  });

  it('should select a country from the searchable dropdown and update the value', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;

    const input = fixture.nativeElement.querySelector('.sirem-phone__input') as HTMLInputElement;
    input.value = '7911123456';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(c.value()).toBe('+577911123456');

    (fixture.nativeElement.querySelector('.sirem-phone__country') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(c.open()).toBe(true);
    expect(document.querySelector('.sirem-phone__panel')).toBeTruthy();

    c.search.set('reino unido');
    fixture.detectChanges();
    expect(c.filteredCountries().length).toBe(1);
    const option = document.querySelector('.sirem-phone__option') as HTMLButtonElement;
    option.click();
    fixture.detectChanges();

    expect(c.open()).toBe(false);
    expect(c.country()).toBe('GB');
    expect(c.selectedCountry().iso).toBe('GB');
    expect(c.value()).toBe('+447911123456');
    fixture.destroy();
  });

  it('should mount the country menu in the shared overlay layer, outside the component host', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.sirem-phone__country') as HTMLButtonElement).click();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.sirem-phone__panel')).toBeNull();

    const layer = document.querySelector('.sirem-overlay-layer');
    const panel = layer?.querySelector('.sirem-phone__panel') as HTMLElement | null;
    expect(layer).toBeTruthy();
    expect(panel).toBeTruthy();
    expect(panel?.parentElement).toBe(layer);
    expect(panel?.classList.contains('sirem-overlay-panel')).toBe(true);
    expect(document.body.contains(panel)).toBe(true);

    fixture.destroy();
  });

  it('should allow overriding country names through i18n dictionaries', () => {
    try {
      localStorage.removeItem('sirem-phone-test-lang');
    } catch {}
    TestBed.configureTestingModule({
      providers: [
        provideSiremI18n({
          defaultLang: 'es',
          autoDetect: false,
          storageKey: 'sirem-phone-test-lang',
          dictionaries: {
            es: { 'country.CO': 'Colombia Personalizada' },
            en: { 'country.CO': 'Custom Colombia' },
          },
        }),
      ],
    });
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    const i18n = TestBed.inject(SiremI18nService);

    const coEs = c.resolvedCountries().find((country) => country.iso === 'CO');
    expect(coEs?.name).toBe('Colombia Personalizada');
    expect(c.resolvedCountries().find((country) => country.iso === 'DE')?.name).toBe(
      'Alemania',
    );

    i18n.setLang('en');
    fixture.detectChanges();
    const coEn = c.resolvedCountries().find((country) => country.iso === 'CO');
    expect(coEn?.name).toBe('Custom Colombia');
    expect(c.resolvedCountries().find((country) => country.iso === 'DE')?.name).toBe(
      'Germany',
    );
  });

  it('should handle clearing the national number and readonly/disabled controls', () => {
    const fixture = TestBed.createComponent(SiremPhone);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    const input = fixture.nativeElement.querySelector('.sirem-phone__input') as HTMLInputElement;

    input.value = '3001112233';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(c.value()).toBe(null);
    expect(c.national()).toBe('');

    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    const countryBtn = fixture.nativeElement.querySelector(
      '.sirem-phone__country',
    ) as HTMLButtonElement;
    expect(input.disabled).toBe(true);
    expect(countryBtn.disabled).toBe(true);
  });
});
