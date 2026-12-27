import { Component, signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';
import { DemoVariantCard } from '../../shared/demo-variant-card/demo-variant-card';
import { DemoPageLayout } from '../../shared/demo-page-layout/demo-page-layout';

@Component({
  selector: 'app-input-demo-page',
  standalone: true,
  imports: [DemoPageLayout, DemoVariantCard, SiremInput],
  template: `
    <app-demo-page-layout title="Input" category="Formularios" subtitle="sirem-input-field — texto, iconos, opciones (estrictas o libres) y selección múltiple.">
      <app-demo-variant-card title="Texto simple" description="Label + placeholder." [htmlCode]="h1" [tsCode]="t1">
        <sirem-input-field label="Nombres" placeholder="Ej. María Torres" [(value)]="nombre" />
      </app-demo-variant-card>
      <app-demo-variant-card
        title="Contraseña (mostrar / ocultar)"
        description='type="password" habilita el botón de ojo dentro del campo para alternar entre valor oculto y visible.'
        [htmlCode]="hPassword"
        [tsCode]="tPassword"
      >
        <sirem-input-field
          label="Contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres"
          hint="Pulsa el ojo para mostrar u ocultar el valor."
          [(value)]="password"
        />
      </app-demo-variant-card>
      <app-demo-variant-card title="Con iconos y ayuda" description="prefix/suffix + hint y error." [htmlCode]="h2" [tsCode]="t1">
        <sirem-input-field label="Correo" type="email" prefixIcon="fi fi-rr-envelope" hint="Te enviaremos la fórmula." [(value)]="correo" />
        <sirem-input-field label="Documento" error="Campo requerido." [(value)]="doc" />
      </app-demo-variant-card>
      <app-demo-variant-card title="Opciones libres (autocompletado)" description="Filtra la lista pero admite texto libre; el indicador ✎ lo señala." [htmlCode]="h3" [tsCode]="t2">
        <sirem-input-field label="Diagnóstico" [options]="dx" placeholder="Buscar o escribir…" hint="Pulsa Enter para usar un valor que no esté en la lista." [(value)]="dxSel" />
      </app-demo-variant-card>
      <app-demo-variant-card title="Opciones estrictas (select)" description="Solo valores de la lista, con búsqueda: alternativa a sirem-select-field." [htmlCode]="h7" [tsCode]="t2">
        <sirem-input-field label="EPS" [options]="eps" [strictOptions]="true" placeholder="Seleccionar…" hint="Equivale a sirem-select-field, con filtrado al escribir." [(value)]="epsSel" />
      </app-demo-variant-card>
      <app-demo-variant-card title="Selección múltiple" description="multiple: varias opciones en chips; estricta (solo lista) o libre (añade nuevos)." [htmlCode]="h8" [tsCode]="t4">
        <sirem-input-field label="Diagnósticos (libre)" [options]="dx" multiple placeholder="Añadir diagnóstico…" [(value)]="dxMulti" />
        <sirem-input-field label="EPS cubiertas (estricto)" [options]="eps" [strictOptions]="true" multiple placeholder="Añadir EPS…" [(value)]="epsMulti" />
      </app-demo-variant-card>
      <app-demo-variant-card title="Autocompletado con valor" description="El ✕ borra el texto y la selección." [htmlCode]="h5" [tsCode]="t2">
        <sirem-input-field label="Diagnóstico" [options]="dx" [(value)]="dxCon" />
        <span class="text-sm text-slate-600 w-full">Valor: {{ dxCon() || '—' }}</span>
      </app-demo-variant-card>
      <app-demo-variant-card
        title="Muchas opciones (menú adaptativo y scroll lock)"
        description="Lista de 35 opciones para comprobar el cálculo dinámico del tamaño: se sitúa arriba o abajo según el espacio disponible sin colocarse nunca encima del input, y oculta el scroll global manteniéndote en el mismo lugar de la página."
        [htmlCode]="hMuchas"
        [tsCode]="tMuchas"
      >
        <sirem-input-field
          label="País de residencia"
          [options]="paises"
          [strictOptions]="true"
          placeholder="Seleccionar país…"
          hint="Abre el desplegable para comprobar que el scroll global se oculta sin saltos y que el menú no invade el campo."
          [(value)]="paisSel"
        />
        <span class="text-sm text-slate-600 w-full">Seleccionado: {{ paisSel() || '—' }}</span>
      </app-demo-variant-card>
      <app-demo-variant-card title="Estados" description="Campos requeridos y deshabilitados." [htmlCode]="h4" [tsCode]="t1">
        <sirem-input-field label="Requerido" [required]="true" placeholder="Obligatorio" [(value)]="req" />
        <sirem-input-field label="Deshabilitado" [disabled]="true" placeholder="No editable" [(value)]="dis" />
      </app-demo-variant-card>
      <app-demo-variant-card title="Remota con envoltura" description="optionsResponsePath=result.objects + items { nombre, valor } sin mapper." [htmlCode]="h6" [tsCode]="t3">
        <sirem-input-field label="EPS (remota)" optionsEndpoint="/api-demo/eps"
          optionsResponsePath="result.objects" [strictOptions]="true" [(value)]="epsRemota" />
        <span class="text-sm text-slate-600 w-full">Valor: {{ epsRemota() || '-' }}</span>
      </app-demo-variant-card>
      <app-demo-variant-card
        title="Remota paginada con scroll infinito y búsqueda"
        description="optionsPaginated carga la siguiente página ($page/$size) al llegar al final del listado; optionsSearchParam='search' consulta el backend con antirrebote y reinicia la paginación."
        [htmlCode]="hPaged"
        [tsCode]="tPaged"
      >
        <div class="flex w-full max-w-sm flex-col gap-2">
          <sirem-input-field
            label="País (remoto paginado)"
            placeholder="Buscar país…"
            optionsEndpoint="/api-demo/paises-choice"
            optionsResponsePath="result.objects"
            [optionsPaginated]="true"
            [optionsPageSize]="8"
            optionsSearchParam="search"
            [strictOptions]="true"
            [(value)]="paisPaginado"
          />
          <span class="text-sm text-slate-600 dark:text-zinc-400">
            Valor: {{ paisPaginado() || '—' }}
          </span>
        </div>
      </app-demo-variant-card>
      <app-demo-variant-card
        title="Labels de valores actuales (single y múltiple)"
        description="optionsValuesParam (por defecto 'value') consulta los labels de los valores actuales que no están en las opciones cargadas, con valor único o múltiples query params repetidos."
        [htmlCode]="hLabels"
        [tsCode]="tLabels"
      >
        <div class="flex w-full max-w-md flex-col gap-3">
          <sirem-input-field
            label="País (valor único JP)"
            optionsEndpoint="/api-demo/paises-choice"
            optionsResponsePath="result.objects"
            [strictOptions]="true"
            [(value)]="paisLabelSingle"
          />
          <sirem-input-field
            label="Países (múltiple)"
            optionsEndpoint="/api-demo/paises-choice"
            optionsResponsePath="result.objects"
            [strictOptions]="true"
            multiple
            [(value)]="paisesLabelMulti"
          />
        </div>
      </app-demo-variant-card>
    </app-demo-page-layout>
  `,
})
export class InputDemoPage {
  readonly nombre = signal('');
  readonly password = signal('');
  readonly correo = signal('');
  readonly doc = signal('');
  readonly dxSel = signal('');
  readonly dxCon = signal<string | number | (string | number)[] | null>('H52.1');
  readonly epsSel = signal('');
  readonly dxMulti = signal<(string | number)[]>(['H52.1', 'H52.0']);
  readonly epsMulti = signal<(string | number)[]>(['sura']);
  readonly paisSel = signal('');
  readonly req = signal('');
  readonly dis = signal('');
  readonly dx = [{ value: 'H52.1', label: 'H52.1 Miopía' }, { value: 'H52.0', label: 'H52.0 Hipermetropía' }];
  readonly eps = [{ value: 'sura', label: 'Sura' }, { value: 'sanitas', label: 'Sanitas' }];
  readonly paises = [
    { value: 'AR', label: 'Argentina' },
    { value: 'BO', label: 'Bolivia' },
    { value: 'BR', label: 'Brasil' },
    { value: 'CA', label: 'Canadá' },
    { value: 'CL', label: 'Chile' },
    { value: 'CO', label: 'Colombia' },
    { value: 'CR', label: 'Costa Rica' },
    { value: 'CU', label: 'Cuba' },
    { value: 'EC', label: 'Ecuador' },
    { value: 'SV', label: 'El Salvador' },
    { value: 'ES', label: 'España' },
    { value: 'US', label: 'Estados Unidos' },
    { value: 'GT', label: 'Guatemala' },
    { value: 'HN', label: 'Honduras' },
    { value: 'MX', label: 'México' },
    { value: 'NI', label: 'Nicaragua' },
    { value: 'PA', label: 'Panamá' },
    { value: 'PY', label: 'Paraguay' },
    { value: 'PE', label: 'Perú' },
    { value: 'PR', label: 'Puerto Rico' },
    { value: 'DO', label: 'República Dominicana' },
    { value: 'UY', label: 'Uruguay' },
    { value: 'VE', label: 'Venezuela' },
    { value: 'DE', label: 'Alemania' },
    { value: 'FR', label: 'Francia' },
    { value: 'IT', label: 'Italia' },
    { value: 'PT', label: 'Portugal' },
    { value: 'GB', label: 'Reino Unido' },
    { value: 'CH', label: 'Suiza' },
    { value: 'JP', label: 'Japón' },
    { value: 'KR', label: 'Corea del Sur' },
    { value: 'AU', label: 'Australia' },
    { value: 'NZ', label: 'Nueva Zelanda' },
    { value: 'ZA', label: 'Sudáfrica' },
    { value: 'EG', label: 'Egipto' },
  ];
  readonly h1 = '<sirem-input-field label="Nombres" placeholder="Ej. María Torres" [(value)]="nombre" />';
  readonly hPassword = '<sirem-input-field label="Contraseña" type="password"\n  placeholder="Mínimo 8 caracteres"\n  hint="Pulsa el ojo para mostrar u ocultar el valor."\n  [(value)]="password" />';
  readonly tPassword = `import { signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

readonly password = signal('');`;
  readonly h2 = '<sirem-input-field label="Correo" type="email"\n  prefixIcon="fi fi-rr-envelope" hint="Te enviaremos la fórmula."\n  [(value)]="correo" />\n<sirem-input-field label="Documento" error="Campo requerido." [(value)]="doc" />';
  readonly h3 = '<sirem-input-field label="Diagnóstico" [options]="dx"\n  placeholder="Buscar o escribir…" hint="Pulsa Enter para usar un valor que no esté en la lista."\n  [(value)]="dxSel" />';
  readonly h7 = '<sirem-input-field label="EPS" [options]="eps" [strictOptions]="true"\n  placeholder="Seleccionar…" hint="Equivale a sirem-select-field, con filtrado al escribir."\n  [(value)]="epsSel" />';
  readonly h8 = '<sirem-input-field label="Diagnósticos (libre)" [options]="dx" multiple\n  placeholder="Añadir diagnóstico…" [(value)]="dxMulti" />\n<sirem-input-field label="EPS cubiertas (estricto)" [options]="eps"\n  [strictOptions]="true" multiple placeholder="Añadir EPS…" [(value)]="epsMulti" />';
  readonly h4 = '<sirem-input-field label="Requerido" [required]="true"\n  placeholder="Obligatorio" [(value)]="req" />\n<sirem-input-field label="Deshabilitado" [disabled]="true"\n  placeholder="No editable" [(value)]="dis" />';
  readonly h5 = '<sirem-input-field label="Diagnóstico" [options]="dx" [(value)]="dxCon" />\n<span class="text-sm text-slate-600 w-full">Valor: {{ dxCon() || \'—\' }}</span>';
  readonly t1 = `import { signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

readonly nombre = signal('');
readonly correo = signal('');
readonly doc = signal('');
readonly req = signal('');
readonly dis = signal('');`;
  readonly t2 = `import { signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

readonly dxSel = signal('');
readonly dxCon = signal<string | number | (string | number)[] | null>('H52.1');
readonly epsSel = signal('');
readonly dx = [
  { value: 'H52.1', label: 'H52.1 Miopía' },
  { value: 'H52.0', label: 'H52.0 Hipermetropía' },
];
  readonly eps = [
    { value: 'sura', label: 'Sura' },
    { value: 'sanitas', label: 'Sanitas' },
  ];`;
  readonly epsRemota = signal('');
  readonly paisPaginado = signal<string | number | (string | number)[] | null>(null);
  readonly paisLabelSingle = signal<string | number | (string | number)[] | null>('JP');
  readonly paisesLabelMulti = signal<string | number | (string | number)[] | null>([
    'CO',
    'JP',
    'AR',
  ]);
  readonly h6 = '<sirem-input-field label="EPS (remota)" optionsEndpoint="/api-demo/eps"\n  optionsResponsePath="result.objects" [strictOptions]="true" [(value)]="epsRemota" />\n<span class="text-sm text-slate-600 w-full">Valor: {{ epsRemota() || \'—\' }}</span>';
  readonly t3 = `import { signal } from '@angular/core';
import { HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

// Simula GET /api-demo/eps → { result: { objects: [{ nombre, valor }] } }
export const mockEpsInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method === 'GET' && req.url === '/api-demo/eps') {
    return of(new HttpResponse({ status: 200, body: {
      result: { objects: [
        { nombre: 'Sura EPS', valor: 'sura' },
        { nombre: 'Sanitas EPS', valor: 'sanitas' },
        { nombre: 'Nueva EPS', valor: 'nueva-eps' },
      ] },
    } })).pipe(delay(600));
  }
  return next(req);
};

// En el app.config.ts:
// provideHttpClient(withInterceptors([mockEpsInterceptor]))

readonly epsRemota = signal('');`;
  readonly t4 = `import { signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

// multiple → el value es un array con las opciones seleccionadas (chips)
readonly dxMulti = signal<(string | number)[]>(['H52.1', 'H52.0']);
readonly epsMulti = signal<(string | number)[]>(['sura']);`;
  readonly hPaged = `<sirem-input-field
  label="País (remoto paginado)"
  optionsEndpoint="/api-demo/paises-choice"
  optionsResponsePath="result.objects"
  [optionsPaginated]="true"
  [optionsPageSize]="8"
  optionsSearchParam="search"
  [strictOptions]="true"
  [(value)]="paisPaginado"
/>`;
  readonly tPaged = `readonly paisPaginado = signal<string | number | (string | number)[] | null>(null);
// paginación: optionsPageParam='$page', optionsSizeParam='$size', optionsPageSize=8, optionsPageStart=1
// búsqueda remota: optionsSearchParam='search' (debounce 300 ms, reinicia la página)
// sin optionsSearchParam el filtrado es local sobre las páginas cargadas`;
  readonly hLabels = `<sirem-input-field
  label="País (valor único JP)"
  optionsEndpoint="/api-demo/paises-choice"
  optionsResponsePath="result.objects"
  [strictOptions]="true"
  [(value)]="paisLabelSingle"
/>
<sirem-input-field
  label="Países (múltiple)"
  optionsEndpoint="/api-demo/paises-choice"
  optionsResponsePath="result.objects"
  [strictOptions]="true"
  multiple
  [(value)]="paisesLabelMulti"
/>`;
  readonly tLabels = `readonly paisLabelSingle = signal<string | number | (string | number)[] | null>('JP');
readonly paisesLabelMulti = signal<string | number | (string | number)[] | null>(['CO', 'JP', 'AR']);
// optionsValuesParam='value' por defecto: consulta labels con ?value=JP
// múltiple: consulta con ?value=CO&value=JP&value=AR
// optionsValuesEndpoint / optionsValuesResponsePath permiten otro endpoint o ruta
// null en optionsValuesParam desactiva la consulta de labels`;
  readonly hMuchas = `<sirem-input-field
  label="País de residencia"
  [options]="paises"
  [strictOptions]="true"
  placeholder="Seleccionar país…"
  [(value)]="paisSel"
/>`;
  readonly tMuchas = `import { signal } from '@angular/core';
import { SiremInput } from '@deorta-dev/ng-sirem-ui';

readonly paisSel = signal('');
readonly paises = [
  { value: 'AR', label: 'Argentina' },
  { value: 'BR', label: 'Brasil' },
  { value: 'CL', label: 'Chile' },
  { value: 'CO', label: 'Colombia' },
  { value: 'ES', label: 'España' },
  { value: 'MX', label: 'México' },
  // ... 35 opciones para validar que el menú se ajusta sin superponerse
];`;
}
