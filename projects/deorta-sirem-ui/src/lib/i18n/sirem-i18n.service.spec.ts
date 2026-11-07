import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { SiremI18nService, provideSiremI18n } from './sirem-i18n.service';

describe('SiremI18nService', () => {
  beforeEach(() => {
    try {
      localStorage.clear();
    } catch {
      // noop
    }
  });

  afterEach(() => {
    try {
      localStorage.clear();
    } catch {
      // noop
    }
  });

  it('debe inicializarse con el idioma por defecto configurado cuando autoDetect es false', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSiremI18n({
          defaultLang: 'es',
          autoDetect: false,
        }),
      ],
    });

    const service = TestBed.inject(SiremI18nService);
    expect(service.lang()).toBe('es');
    expect(service.t('common.save')).toBe('Guardar');
  });

  it('debe cambiar de idioma y persistirlo en localStorage', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSiremI18n({
          defaultLang: 'es',
          autoDetect: false,
        }),
      ],
    });

    const service = TestBed.inject(SiremI18nService);
    service.setLang('en');

    expect(service.lang()).toBe('en');
    expect(service.t('common.save')).toBe('Save');
    expect(localStorage.getItem('sirem-lang')).toBe('en');

    service.setLang('es');
    expect(service.lang()).toBe('es');
    expect(service.t('common.save')).toBe('Guardar');
    expect(localStorage.getItem('sirem-lang')).toBe('es');
  });

  it('debe interpolar parámetros correctamente', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSiremI18n({
          defaultLang: 'es',
          autoDetect: false,
        }),
      ],
    });

    const service = TestBed.inject(SiremI18nService);
    expect(service.t('searchPalette.noResults', { query: 'pacientes' })).toBe(
      'Sin resultados para “pacientes”.',
    );

    service.setLang('en');
    expect(service.t('searchPalette.noResults', { query: 'patients' })).toBe(
      'No results for “patients”.',
    );
  });

  it('debe permitir registrar y sobreescribir diccionarios personalizados', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSiremI18n({
          defaultLang: 'en',
          autoDetect: false,
          dictionaries: {
            fr: {
              'common.save': 'Enregistrer',
              'common.cancel': 'Annuler',
            },
            en: {
              'common.save': 'Save Changes',
            },
          },
        }),
      ],
    });

    const service = TestBed.inject(SiremI18nService);
    expect(service.lang()).toBe('en');
    expect(service.t('common.save')).toBe('Save Changes');

    service.setLang('fr');
    expect(service.lang()).toBe('fr');
    expect(service.t('common.save')).toBe('Enregistrer');
    expect(service.t('common.cancel')).toBe('Annuler');
  });
});
