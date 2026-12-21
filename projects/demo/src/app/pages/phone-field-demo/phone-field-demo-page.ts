import { Component, signal } from '@angular/core';
import { SiremPhone } from '@deorta-dev/ng-sirem-ui';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';

@Component({
  selector: 'app-phone-field-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremPhone],
  template: `
    <app-demo-page-layout
      title="Phone"
      category="Formularios"
      subtitle="sirem-phone-field — teléfono internacional con 245 países e indicativos, búsqueda por país o indicativo, i18n y valor E.164."
    >
      <app-demo-variant-card
        title="Teléfono internacional"
        description="Por defecto Colombia (+57). El valor es el teléfono internacional completo en formato +indicativo+número."
        [htmlCode]="h1"
        [tsCode]="t1"
      >
        <div class="flex w-full max-w-sm flex-col gap-2">
          <sirem-phone-field
            label="Teléfono"
            placeholder="300 111 2233"
            hint="Haz clic en el indicativo para cambiar de país."
            [(value)]="telefono"
            [(country)]="pais"
          />
          <p class="text-xs text-slate-500">
            País: <b>{{ pais() || 'CO (por defecto)' }}</b> · Valor: <b>{{ telefono() || '—' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Indicativo predeterminado configurable"
        description='defaultDialCode acepta "44", "+44" o 44. defaultCountry desempata países que comparten indicativo (p. ej. CA con el +1).'
        [htmlCode]="h2"
        [tsCode]="t2"
      >
        <div class="flex w-full max-w-sm flex-col gap-4">
          <sirem-phone-field
            label="Reino Unido por defecto"
            defaultDialCode="+44"
            placeholder="7911 123456"
            [(value)]="telefonoUk"
          />
          <sirem-phone-field
            label="Canadá por defecto (+1 compartido)"
            [defaultDialCode]="1"
            defaultCountry="CA"
            placeholder="416 555 0132"
            [(value)]="telefonoCa"
          />
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Búsqueda por país o indicativo"
        description="El selector permite buscar por nombre (con o sin tildes), código ISO o indicativo (+57, 57, colombia, CO…). Si llega un value externo con +, el país se infiere automáticamente."
        [htmlCode]="h3"
        [tsCode]="t3"
      >
        <div class="flex w-full max-w-sm flex-col gap-2">
          <sirem-phone-field
            label="Teléfono con valor precargado (+44)"
            placeholder="7911 123456"
            hint="Abre el selector y prueba a buscar por país o indicativo."
            [(value)]="telefonoInferido"
          />
          <p class="text-xs text-slate-500">
            Valor: <b>{{ telefonoInferido() || '—' }}</b>
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Nombres de países por i18n"
        description="Los nombres se localizan según el idioma activo (cambia ES / EN arriba) y cualquier país puede sobrescribirse con la clave country.<ISO>."
        [htmlCode]="h4"
        [tsCode]="t4"
      >
        <div class="flex w-full max-w-sm flex-col gap-3">
          <sirem-phone-field label="Teléfono" placeholder="300 111 2233" [(value)]="telefonoI18n" />
          <p class="text-xs text-slate-500">
            Prueba a buscar <b>Alemania</b> / <b>Germany</b> o <b>+49</b> dentro del selector.
          </p>
        </div>
      </app-demo-variant-card>

      <app-demo-variant-card
        title="Estados y validación"
        description="required, error, hint, disabled y readonly con el mismo lenguaje visual del resto de campos."
        [htmlCode]="h5"
        [tsCode]="t1"
      >
        <div class="flex w-full max-w-sm flex-col gap-4">
          <sirem-phone-field
            label="Requerido con error"
            [required]="true"
            error="El teléfono es obligatorio."
            placeholder="300 111 2233"
            [(value)]="telefonoError"
          />
          <sirem-phone-field
            label="Solo lectura"
            [readonly]="true"
            [value]="'+573001112233'"
          />
          <sirem-phone-field
            label="Deshabilitado"
            [disabled]="true"
            defaultDialCode="+49"
            [value]="'+49301234567'"
          />
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class PhoneFieldDemoPage {
  readonly telefono = signal<string | null>(null);
  readonly pais = signal<string | null>(null);
  readonly telefonoUk = signal<string | null>(null);
  readonly telefonoCa = signal<string | null>(null);
  readonly telefonoInferido = signal<string | null>('+447911123456');
  readonly telefonoI18n = signal<string | null>(null);
  readonly telefonoError = signal<string | null>(null);

  readonly h1 = `<sirem-phone-field
  label="Teléfono"
  placeholder="300 111 2233"
  hint="Haz clic en el indicativo para cambiar de país."
  [(value)]="telefono"
  [(country)]="pais"
/>`;
  readonly t1 = `import { signal } from '@angular/core';
import { SiremPhone } from '@deorta-dev/ng-sirem-ui';

readonly telefono = signal<string | null>(null);
readonly pais = signal<string | null>(null);
// value emite el teléfono internacional completo, p. ej. '+573001112233'`;
  readonly h2 = `<sirem-phone-field
  label="Reino Unido por defecto"
  defaultDialCode="+44"
  placeholder="7911 123456"
  [(value)]="telefonoUk"
/>
<sirem-phone-field
  label="Canadá por defecto (+1 compartido)"
  [defaultDialCode]="1"
  defaultCountry="CA"
  placeholder="416 555 0132"
  [(value)]="telefonoCa"
/>`;
  readonly t2 = `readonly telefonoUk = signal<string | null>(null);
readonly telefonoCa = signal<string | null>(null);`;
  readonly h3 = `<sirem-phone-field
  label="Teléfono con valor precargado (+44)"
  placeholder="7911 123456"
  hint="Abre el selector y busca por país o indicativo."
  [(value)]="telefonoInferido"
/>`;
  readonly t3 = `readonly telefonoInferido = signal<string | null>('+447911123456');
// Al cargar un value internacional con '+', el país se infiere automáticamente.`;
  readonly h4 = `<sirem-phone-field label="Teléfono" placeholder="300 111 2233" [(value)]="telefono" />`;
  readonly t4 = `import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';

providers: [
  provideSiremI18n({
    dictionaries: {
      es: { 'country.CO': 'Colombia (Bogotá)' },
      en: { 'country.CO': 'Colombia (Bogota)' },
    },
  }),
];`;
  readonly h5 = `<sirem-phone-field
  label="Requerido con error"
  [required]="true"
  error="El teléfono es obligatorio."
  [(value)]="telefono"
/>
<sirem-phone-field label="Solo lectura" [readonly]="true" [value]="'+573001112233'" />
<sirem-phone-field label="Deshabilitado" [disabled]="true" defaultDialCode="+49" />`;
}
