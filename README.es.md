# @deorta-dev/ng-sirem-ui

**Librería Angular de componentes SIREM** · 🇬🇧 [English version](./README.md)

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Apoyar%20el%20proyecto-F16061?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/deortadev)

Librería de componentes **Angular 21 standalone** con **Tailwind CSS v4**, iconos Flaticon UIcons, iconos duotone (Phosphor) y registro de iconos Streamline Ultimate Duotone. Incluye modo claro/oscuro por tokens y un catálogo de demo con una página en vivo por componente (`npm start`).

🌐 **Demo en vivo:** https://deorta-dev.github.io/ng-sirem-ui/

## Novedades 0.5.0

- **Phone field (`sirem-phone-field`):** campo de teléfono internacional con 245 países e indicativos, búsqueda por nombre/ISO/indicativo, i18n y valor E.164.
- **Search palette (`sirem-search-palette`):** botón de acción multipropósito opcional y deshabilitable (`actionButton` / `actionPressed`) y adaptación al viewport móvil con teclado.
- **Overlays y teclado móvil:** `sirem-overlay-*` y los paneles de inputs/menús siguen `visualViewport`, se reubican y hacen scroll dentro del área visible.
- **Segmented (`sirem-segmented`):** scroll horizontal cuando las opciones no caben, con rueda/trackpad/gesto táctil y `stretch` adaptativo.
- **Countdown (`sirem-countdown`):** cuenta regresiva por duración o fecha objetivo con indicador lineal, circular o solo dígitos y estado crítico.
- **Skeleton y Spinner:** `sirem-skeleton` (`text`, `title`, `rect`, `circle`, `card`; shimmer/pulse) y `sirem-spinner` (`ring`, `dots`, `bars`, `pulse`).
- **Timeline (`sirem-timeline`):** nuevas variantes `alternating`, `horizontal`, `compact` y `cards`, con iconos y badges.
- Incluye las novedades de `0.4.0`: badges accionables, mensajes y cierre configurable en la paleta.

Detalle completo en [CHANGELOG.md](./CHANGELOG.md).

## Instalación

### Consumir en otro proyecto

La librería no empaqueta CSS: el consumidor define los tokens SIREM. Snippet mínimo en el `styles.css` de la app:

```bash
npm i @deorta-dev/ng-sirem-ui @flaticon/flaticon-uicons echarts
```

```css
/* app consumidora: styles.css */
@import 'tailwindcss';
@import '@flaticon/flaticon-uicons/css/regular/all.css';
@import '@flaticon/flaticon-uicons/css/bold/all.css';
@import '@flaticon/flaticon-uicons/css/solid/all.css';
@import '@flaticon/flaticon-uicons/css/brands/all.css';
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';
```

```ts
// app.config.ts — solo si usas optionsEndpoint (opciones remotas)
import { provideHttpClient } from '@angular/common/http';
providers: [provideHttpClient()];
```

### Tokens semánticos

Los estilos de la librería usan **solo** tokens `--sirem-*`. La forma más corta de tenerlos todos (con su variante oscura) es importar el fichero de tema:

```css
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';
```

### Modo oscuro

Se activa con `document.documentElement.dataset.theme = 'dark'` (`light` por defecto). Cada `--sirem-*` tiene override en `:root[data-theme='dark']`; los radios no dependen del tema.

### Internacionalización y personalización de textos

SIREM UI detecta automáticamente el idioma configurado en el navegador del usuario (`navigator.language`) y lo establece por defecto, guardando las selecciones en `localStorage`. Todos los componentes con textos internos se adaptan reactivamente.

### 1. Configuración global y nuevos idiomas (`app.config.ts`)

```ts
import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';

providers: [
  provideSiremI18n({
    defaultLang: 'es',       // Fallback inicial si no se detecta idioma
    autoDetect: true,        // Detectar automáticamente el idioma del navegador
    storageKey: 'sirem-lang', // Clave donde se guarda en localStorage
    dictionaries: {
      // Sobreescribir textos o registrar nuevos idiomas (pt, fr, etc.):
      pt: {
        'common.save': 'Salvar',
        'common.cancel': 'Cancelar',
        'common.search': 'Pesquisar…',
        'common.noResults': 'Nenhum resultado',
      },
    },
  }),
];
```

### 2. Personalización a nivel de componente

Cada componente permite sobreescribir sus textos mediante inputs (máxima prioridad):

- `<sirem-search-field [placeholder]="'Buscar por nombre o cédula…'" />`
- `<sirem-empty-state [title]="'No se encontraron pacientes'" />`
- `<sirem-confirm-dialog [confirmLabel]="'Sí, eliminar'" [cancelLabel]="'Volver'" />`
- `<sirem-dynamic-form [submitLabel]="'Crear cita'" [cancelLabel]="'Descartar'" />`
- `<sirem-data-table [emptyText]="'No hay movimientos para este periodo'" ... />`

### 3. Conmutar idioma en la interfaz y traducir con Pipe

- **Selector de idioma listo para usar:** `<sirem-lang-toggle />` (conmuta entre ES / EN y guarda en el navegador).
- **Servicio programático:** Inyecta `SiremI18nService` y llama a `i18n.setLang('en')` o `i18n.registerDictionary('de', { ... })`.
- **Pipe de traducción:** `{{ 'common.save' | siremTranslate }}` o `{{ 'searchPalette.noResults' | siremTranslate:{ query: q } }}`.

## ☕ Apoyar el proyecto y patrocinar características

SIREM UI es software libre e independiente. Si te ahorra tiempo de desarrollo, lo usas en tus aplicaciones o quieres impulsar nuevas características:

- ☕ **Invitar a un café**: Apoya el mantenimiento continuo y la actualización de dependencias en [Ko-fi](https://ko-fi.com/deortadev).
- ⚡ **Priorizar un Issue o Bug**: Indica el enlace de tu issue en la nota de donación para revisión prioritaria.
- 🎨 **Patrocinar un Componente**: ¿Necesitas un componente o variante específica para tu empresa? Financia su desarrollo en Ko-fi para incluirlo con prioridad en el próximo release con créditos y mención oficial.
- 🚀 **Proponer componente prioritario**: [Abrir issue de componente patrocinado](https://github.com/Deorta-Dev/ng-sirem-ui/issues/new?template=feature_sponsored.yml).

[👉 Donar / Patrocinar en Ko-fi (ko-fi.com/deortadev)](https://ko-fi.com/deortadev)

## Referencia de la API

Todas las propiedades documentadas de cada artefacto: tipo, valor por defecto, para qué sirve, valores admitidos y qué devuelve cada salida. Debajo aparecen los esquemas, tipos e interfaces que usa cada uno.

### Contenido

- **Componentes**
    - [`SiremAdminLayout`](#siremadminlayout)
    - [`SiremAgenda`](#siremagenda)
    - [`SiremAgendaBody`](#siremagendabody)
    - [`SiremAgendaModeSwitcher`](#siremagendamodeswitcher)
    - [`SiremAgendaNav`](#siremagendanav)
    - [`SiremAvatar`](#siremavatar)
    - [`SiremBadge`](#sirembadge)
    - [`SiremBreadcrumbs`](#sirembreadcrumbs)
    - [`SiremButton`](#sirembutton)
    - [`SiremCalendar`](#siremcalendar)
    - [`SiremCard`](#siremcard)
    - [`SiremCardList`](#siremcardlist)
    - [`SiremChart`](#siremchart)
    - [`SiremCheckbox`](#siremcheckbox)
    - [`SiremCodeEditor`](#siremcodeeditor)
    - [`SiremCollapsible`](#siremcollapsible)
    - [`SiremCollapsibleGroup`](#siremcollapsiblegroup)
    - [`SiremConfirmDialog`](#siremconfirmdialog)
    - [`SiremCountdown`](#siremcountdown)
    - [`SiremDataTable`](#siremdatatable)
    - [`SiremDate`](#siremdate)
    - [`SiremDateChip`](#siremdatechip)
    - [`SiremDatepicker`](#siremdatepicker)
    - [`SiremDrawer`](#siremdrawer)
    - [`SiremDuotoneIcon`](#siremduotoneicon)
    - [`SiremDynamicForm`](#siremdynamicform)
    - [`SiremEmptyState`](#sirememptystate)
    - [`SiremFiIcon`](#siremfiicon)
    - [`SiremFieldGroup`](#siremfieldgroup)
    - [`SiremImageUpload`](#siremimageupload)
    - [`SiremInput`](#sireminput)
    - [`SiremInvoiceEditor`](#sireminvoiceeditor)
    - [`SiremLangToggle`](#siremlangtoggle)
    - [`SiremList`](#siremlist)
    - [`SiremModal`](#siremmodal)
    - [`SiremMultiSelect`](#siremmultiselect)
    - [`SiremNavbar`](#siremnavbar)
    - [`SiremOverlayViewport`](#siremoverlayviewport)
    - [`SiremPageHeader`](#sirempageheader)
    - [`SiremPhone`](#siremphone)
    - [`SiremPopupCard`](#sirempopupcard)
    - [`SiremRadioGroup`](#siremradiogroup)
    - [`SiremResize`](#siremresize)
    - [`SiremRichText`](#siremrichtext)
    - [`SiremSearchField`](#siremsearchfield)
    - [`SiremSearchPalette`](#siremsearchpalette)
    - [`SiremSegmented`](#siremsegmented)
    - [`SiremSelect`](#siremselect)
    - [`SiremSheet`](#siremsheet)
    - [`SiremSidebar`](#siremsidebar)
    - [`SiremSkeleton`](#siremskeleton)
    - [`SiremSortable`](#siremsortable)
    - [`SiremSparkline`](#siremsparkline)
    - [`SiremSpinner`](#siremspinner)
    - [`SiremStatCard`](#siremstatcard)
    - [`SiremStreamlineIcon`](#siremstreamlineicon)
    - [`SiremSwitch`](#siremswitch)
    - [`SiremTextarea`](#siremtextarea)
    - [`SiremTimeline`](#siremtimeline)
    - [`SiremTopbar`](#siremtopbar)
    - [`SiremUserMenu`](#siremusermenu)
- **Directivas**
    - [`SiremAutofocusDirective`](#siremautofocusdirective)
    - [`SiremClickOutsideDirective`](#siremclickoutsidedirective)
    - [`SiremMaskDirective`](#siremmaskdirective)
    - [`SiremNumbersOnlyDirective`](#siremnumbersonlydirective)
    - [`SiremOverlayTrigger`](#siremoverlaytrigger)
    - [`SiremSticky`](#siremsticky)
    - [`SiremTooltipDirective`](#siremtooltipdirective)
- **Pipes**
    - [`SiremAgePipe`](#siremagepipe)
    - [`SiremMoneyPipe`](#siremmoneypipe)
    - [`SiremPhonePipe`](#siremphonepipe)
    - [`SiremTranslatePipe`](#siremtranslatepipe)

## Componentes

Componentes standalone con selector `sirem-*`.

### `SiremAdminLayout`

Selector: `sirem-admin-layout`

Contenedor maestro de la app autenticada (equivale a `lo-admin-layout`)…

#### Entradas

- **`fullscreen`** · `boolean` · _por defecto `false`_
    Oculta el chrome (sidebar, topbar, navbar) para llenar la ventana; doble vía.
- **`mainPadding`** · `'none' | 'sm' | 'md'` · _por defecto `'md'`_
    Relleno del área de contenido: `md` (defecto), `sm` o `none` para contenido a sangre (la fachada gestiona su propio padding).
    - **Valores:**
      - `none` — Sin relleno: el contenido va a sangre.
      - `sm` — Relleno corto.
      - `md` — Relleno base. Es el valor por defecto.
- **`mainInsetLeft`** · `string | null`
    Desplazamiento izquierdo del main cuando el sidebar está fuera del flujo (`pinned`/fijo, p. ej. `15.75rem` = margen + ancho del rail flotante o `4.75rem` colapsado). Así el header y el contenido empiezan donde termina el navbar. Solo aplica en desktop; en móvil el sidebar es un drawer off-canvas y el main no se desplaza.

### `SiremAgenda`

Selector: `sirem-agenda` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/agenda)

Agenda multi-vista tipo Google Calendar (`sirem-agenda`). Compuesta por tres submódulos independientes y reutilizables: - `sirem-agenda-nav`: Barra de navegación temporal y franja de días con scroll infinito…

#### Entradas

- **`events`** · `SiremAgendaEvent[]` · _por defecto `[]`_
    Eventos de la agenda.
- **`mode`** · `SiremAgendaMode` · _por defecto `'week'`_
    Vista activa (doble vía).
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.
- **`date`** · `Date` · _por defecto `new Date()`_
    Día enfocado (doble vía); gobierna la semana y el mes visibles.
- **`modes`** · `SiremAgendaMode[]` · _por defecto `['day', 'week', 'month', 'list']`_
    Vistas que se ofrecen; el orden es el del selector.
- **`locale`** · `string` · _por defecto `'es-ES'`_
    Idioma de los rótulos.
- **`weekStartsOn`** · `0 | 1` · _por defecto `1`_
    Primer día de la semana (`1` = lunes).
- **`startHour`** · `number` · _por defecto `7`_
    Primera hora visible de la rejilla.
- **`endHour`** · `number` · _por defecto `21`_
    Hora final de la rejilla (exclusiva).
- **`hourHeight`** · `number` · _por defecto `64`_
    Alto en px de cada celda de hora (1 h de rejilla).
- **`cellHeight`** · `number | string | null`
    Altura de las celdas (en px o unidad CSS, ej. 96, '6rem', '120px'). Aplica al mes y a la rejilla horaria.
- **`maxPerDay`** · `number` · _por defecto `2`_
    Eventos visibles por día en el mes antes de «+N más».
- **`listDays`** · `number` · _por defecto `30`_
    Días que abarca la vista de lista.
- **`now`** · `Date | null`
    Reloj fijo (pruebas y capturas); `null` usa la hora real.
- **`responsive`** · `boolean` · _por defecto `true`_
    Adapta vistas y densidad al ancho del contenedor.
- **`sticky`** · `SiremAgendaSticky` · _por defecto `'none'`_
    Qué cabeceras se pegan al hacer scroll de la página.
    - **Valores:**
      - `none` — Sin nada fijo al hacer scroll.
      - `toolbar` — La barra de herramientas queda fija.
      - `days` — La fila de días queda fija.
      - `both` — Barra y días quedan fijos.
- **`stickyOffset`** · `string` · _por defecto `'0px'`_
    Separación al borde superior, en cualquier unidad CSS (`'4rem'`).
- **`stickyGap`** · `number` · _por defecto `0`_
    Separación extra en px entre las dos cabeceras pegadas.
- **`toolbarBackground`** · `string` · _por defecto `''`_
    Fondo de la barra en reposo (cualquier color CSS).
- **`toolbarBackgroundStuck`** · `string` · _por defecto `''`_
    Fondo de la barra pegada; si falta, usa `toolbarBackground`.
- **`toolbarBlur`** · `number | null`
    Desenfoque del fondo de la barra en reposo, en px (`null` = ninguno).
- **`toolbarBlurStuck`** · `number | null`
    Desenfoque de la barra pegada; `null` hereda `toolbarBlur`.
- **`toolbarStickyHeight`** · `number` · _por defecto `0`_
    Alto de la barra mientras está pegada, en px (`0` = alto natural).
- **`toolbarShadow`** · `string` · _por defecto `''`_
    Sombra CSS (`box-shadow`) de la barra en reposo.
- **`toolbarShadowStuck`** · `string` · _por defecto `''`_
    Sombra CSS de la barra cuando está pegada; si falta usa `toolbarShadow`.
- **`toolbarRadius`** · `string` · _por defecto `''`_
    Radio (`border-radius`) de la barra en reposo (cualquier longitud CSS).
- **`toolbarRadiusStuck`** · `string` · _por defecto `''`_
    Radio de la barra cuando está pegada; si falta usa `toolbarRadius`.
- **`daysBackground`** · `string` · _por defecto `''`_
    Fondo de la fila de días en reposo (cualquier color CSS).
- **`daysBackgroundStuck`** · `string` · _por defecto `''`_
    Fondo de la fila de días pegada; si falta, usa `daysBackground`.
- **`daysBlur`** · `number | null`
    Desenfoque del fondo de la fila de días en reposo, en px.
- **`daysBlurStuck`** · `number | null`
    Desenfoque de la fila de días pegada; `null` hereda `daysBlur`.
- **`daysStickyHeight`** · `number` · _por defecto `0`_
    Alto de la fila de días mientras está pegada, en px (`0` = natural).
- **`daysShadow`** · `string` · _por defecto `''`_
    Sombra CSS (`box-shadow`) de la fila de días en reposo.
- **`daysShadowStuck`** · `string` · _por defecto `''`_
    Sombra CSS de la fila de días pegada; si falta usa `daysShadow`.
- **`daysRadius`** · `string` · _por defecto `''`_
    Radio (`border-radius`) de la fila de días en reposo (longitud CSS).
- **`daysRadiusStuck`** · `string` · _por defecto `''`_
    Radio de la fila de días pegada; si falta usa `daysRadius`.
- **`infiniteScroll`** · `boolean` · _por defecto `true`_
    Activa la carga perezosa y scroll infinito.
- **`padding`** · `number | string | null`
    Padding interior respecto al borde externo (número en px o longitud CSS, ej. `20`, `'1.5rem'`). `null` usa el valor por defecto (1rem; 0.75rem en modo compacto; 0 en `variant="plain"`).
- **`gridPaddingX`** · `number | string | null`
    Padding horizontal interno de la rejilla de contenido (número en px o longitud CSS, ej. `10`, `'0.625rem'`). `null` usa 0.
- **`gridPaddingY`** · `number | string | null`
    Padding vertical interno de la rejilla de contenido (número en px o longitud CSS, ej. `10`, `'0.625rem'`). `null` usa 0.
- **`variant`** · `SiremAgendaVariant` · _por defecto `'card'`_
    Variante visual: `card` (defecto) dibuja el marco de tarjeta (fondo, borde, radio, sombra y padding); `plain` deja el contenedor transparente y sin marco para incrustar la agenda en una tarjeta o panel propio.

#### Salidas

- **`eventPressed`** · `SiremAgendaEvent`
    Evento pulsado (original, sin normalizar).
    - **Devuelve:**
      - `id?` · `string | number` — Identificador estable; si falta se usa la posición en el array.
      - `title` · `string` — Título visible.
      - `start` · `Date | string` — Inicio (`Date` o texto ISO).
      - `end?` · `Date | string` — Fin (`Date` o texto ISO). Sin fin dura 30 minutos.
      - `allDay?` · `boolean` — Ocupa el día completo y va a la franja superior.
      - `tone?` · `SiremAgendaTone` — Color semántico; por defecto `brand`.
      - `location?` · `string` — Lugar o sala, en segunda línea.
      - `meta?` · `string` — Etiqueta corta a la derecha (profesional, estado…).
- **`slotPressed`** · `SiremAgendaSlot`
    Hueco de la rejilla pulsado.
    - **Devuelve:**
      - `date` · `Date` — Día del hueco.
      - `hour` · `number` — Hora (0–23).
      - `minute` · `number` — Minuto (0–59).
- **`dayPressed`** · `Date`
    Día elegido por el usuario.
    - **Devuelve:** Día pulsado, a medianoche local.
- **`reachEnd`** · `{ date?: Date }`
    Se emite cuando el scroll llega al límite final.
- **`reachStart`** · `{ date?: Date }`
    Se emite cuando el scroll llega al límite inicial.
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Solicitud de carga perezosa unificada.
    - **Devuelve:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`

#### Tipos y esquemas

- **`SiremAgendaEvent`** · _interfaz_
    Evento de la agenda.
    - **Campos:**
        - `id?` · `string | number` — Identificador estable; si falta se usa la posición en el array.
        - `title` · `string` — Título visible.
        - `start` · `Date | string` — Inicio (`Date` o texto ISO).
        - `end?` · `Date | string` — Fin (`Date` o texto ISO). Sin fin dura 30 minutos.
        - `allDay?` · `boolean` — Ocupa el día completo y va a la franja superior.
        - `tone?` · `SiremAgendaTone` — Color semántico; por defecto `brand`.
        - `location?` · `string` — Lugar o sala, en segunda línea.
        - `meta?` · `string` — Etiqueta corta a la derecha (profesional, estado…).
- **`SiremAgendaMode`** · _unión_
    Vistas de la agenda.
    - **Definición:** `'day' | 'week' | 'month' | 'list'`
    - `day` — Un día, con las horas en columnas.
    - `week` — La semana completa, con los 7 días.
    - `month` — Rejilla del mes.
    - `list` — Lista cronológica sin rejilla.
- **`SiremAgendaSticky`** · _unión_
    Cabeceras que se quedan pegadas (`position: sticky`) al hacer scroll. - `toolbar`: la barra de navegación (título + selector de vista). - `days`: la fila de días/semana o el encabezado de grupo de la lista. - `both`: las dos, apiladas (la segunda bajo la primera).
    - **Definición:** `'none' | 'toolbar' | 'days' | 'both'`
    - `none` — Sin nada fijo al hacer scroll.
    - `toolbar` — La barra de herramientas queda fija.
    - `days` — La fila de días queda fija.
    - `both` — Barra y días quedan fijos.
- **`SiremAgendaVariant`** · _unión_
    Variante visual del contenedor de la agenda.
    - **Definición:** `'card' | 'plain'`
    - `card`
    - `plain`
- **`SiremAgendaTone`** · _unión_
    Semántica de color de un evento.
    - **Definición:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`
- **`SiremAgendaSlot`** · _interfaz_
    Hueco pulsado en la rejilla horaria.
    - **Campos:**
        - `date` · `Date` — Día del hueco.
        - `hour` · `number` — Hora (0–23).
        - `minute` · `number` — Minuto (0–59).
- **`SiremAgendaLazyLoadEvent`** · _interfaz_
    Evento de carga perezosa de fechas / rango.
    - **Campos:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`

### `SiremAgendaBody`

Selector: `sirem-agenda-body`

Cuerpo principal multi-vista de la agenda (`sirem-agenda-body`)…

#### Entradas

- **`mode`** · `SiremAgendaMode` · _por defecto `'week'`_
    Vista activa (`day`, `week`, `month`, `list`).
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.
- **`date`** · `Date` · _por defecto `new Date()`_
    Fecha central enfocada.
- **`events`** · `SiremAgendaEvent[]` · _por defecto `[]`_
    Eventos a posicionar en la agenda.
- **`locale`** · `string` · _por defecto `'es-ES'`_
    Idioma de rótulos.
- **`weekStartsOn`** · `0 | 1` · _por defecto `1`_
    Primer día de la semana (`1` = lunes).
- **`startHour`** · `number` · _por defecto `7`_
    Primera hora visible de la rejilla horaria.
- **`endHour`** · `number` · _por defecto `21`_
    Hora final de la rejilla (exclusiva).
- **`hourHeight`** · `number` · _por defecto `64`_
    Alto en px de cada hora en la rejilla.
- **`cellHeight`** · `number | string | null`
    Altura de las celdas (en px o unidad CSS, ej. 96, '6rem', '120px'). Aplica a las celdas del mes y a la rejilla horaria.
- **`maxPerDay`** · `number` · _por defecto `2`_
    Máximo de eventos visibles por día en el mes.
- **`listDays`** · `number` · _por defecto `30`_
    Días iniciales para la vista de lista.
- **`now`** · `Date | null`
    Reloj fijo opcional (para tests).
- **`compact`** · `boolean` · _por defecto `false`_
    Modo compacto para anchos estrechos.
- **`showRail`** · `boolean` · _por defecto `false`_
    Muestra el riel de chips en la vista de día cuando no se use un nav externo.
- **`scrollable`** · `boolean` · _por defecto `false`_
    Envoltura desplazable con scroll interno.
- **`maxHeight`** · `string | null`
    Alto máximo cuando `scrollable` es true.
- **`infiniteScroll`** · `boolean` · _por defecto `true`_
    Habilita la detección de scroll infinito para carga perezosa.
- **`threshold`** · `number` · _por defecto `100`_
    Umbral en px para disparar la carga perezosa.
- **`autoExtendList`** · `boolean` · _por defecto `true`_
    Auto-amplía los días visibles de la lista al llegar al final.
- **`stickyDays`** · `boolean` · _por defecto `false`_
    Sin documentacion.
- **`daysTop`** · `string` · _por defecto `'0px'`_
    Sin documentacion.
- **`daysSurface`** · `string | null`
    Sin documentacion.
- **`daysFilter`** · `string | null`
    Sin documentacion.
- **`daysStickyHeight`** · `number` · _por defecto `0`_
    Sin documentacion.

#### Salidas

- **`eventPressed`** · `SiremAgendaEvent`
    Evento pulsado.
    - **Devuelve:**
      - `id?` · `string | number` — Identificador estable; si falta se usa la posición en el array.
      - `title` · `string` — Título visible.
      - `start` · `Date | string` — Inicio (`Date` o texto ISO).
      - `end?` · `Date | string` — Fin (`Date` o texto ISO). Sin fin dura 30 minutos.
      - `allDay?` · `boolean` — Ocupa el día completo y va a la franja superior.
      - `tone?` · `SiremAgendaTone` — Color semántico; por defecto `brand`.
      - `location?` · `string` — Lugar o sala, en segunda línea.
      - `meta?` · `string` — Etiqueta corta a la derecha (profesional, estado…).
- **`slotPressed`** · `SiremAgendaSlot`
    Hueco horario pulsado.
    - **Devuelve:**
      - `date` · `Date` — Día del hueco.
      - `hour` · `number` — Hora (0–23).
      - `minute` · `number` — Minuto (0–59).
- **`dayPressed`** · `Date`
    Día seleccionado al pulsar una celda o chip.
- **`modeChange`** · `SiremAgendaMode`
    Se emite cuando se necesita cambiar de modo (ej. al abrir un día desde el mes).
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.
- **`reachEnd`** · `{ date: Date }`
    Se emite al llegar cerca del final del scroll.
- **`reachStart`** · `{ date: Date }`
    Se emite al llegar cerca del inicio del scroll.
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Solicitud de carga perezosa de datos.
    - **Devuelve:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`
- **`scrollNearBottom`** · `void`
    Notificación de scroll próximo al fondo.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`scrollNearTop`** · `void`
    Notificación de scroll próximo al tope.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremAgendaMode`** · _unión_
    Vistas de la agenda.
    - **Definición:** `'day' | 'week' | 'month' | 'list'`
    - `day` — Un día, con las horas en columnas.
    - `week` — La semana completa, con los 7 días.
    - `month` — Rejilla del mes.
    - `list` — Lista cronológica sin rejilla.
- **`SiremAgendaEvent`** · _interfaz_
    Evento de la agenda.
    - **Campos:**
        - `id?` · `string | number` — Identificador estable; si falta se usa la posición en el array.
        - `title` · `string` — Título visible.
        - `start` · `Date | string` — Inicio (`Date` o texto ISO).
        - `end?` · `Date | string` — Fin (`Date` o texto ISO). Sin fin dura 30 minutos.
        - `allDay?` · `boolean` — Ocupa el día completo y va a la franja superior.
        - `tone?` · `SiremAgendaTone` — Color semántico; por defecto `brand`.
        - `location?` · `string` — Lugar o sala, en segunda línea.
        - `meta?` · `string` — Etiqueta corta a la derecha (profesional, estado…).
- **`SiremAgendaTone`** · _unión_
    Semántica de color de un evento.
    - **Definición:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`
- **`SiremAgendaSlot`** · _interfaz_
    Hueco pulsado en la rejilla horaria.
    - **Campos:**
        - `date` · `Date` — Día del hueco.
        - `hour` · `number` — Hora (0–23).
        - `minute` · `number` — Minuto (0–59).
- **`SiremAgendaLazyLoadEvent`** · _interfaz_
    Evento de carga perezosa de fechas / rango.
    - **Campos:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`

### `SiremAgendaModeSwitcher`

Selector: `sirem-agenda-mode-switcher`

Selector de vistas de la agenda (`sirem-agenda-mode-switcher`). Permite conmutar el modo de visualización entre día, semana, mes y lista para sincronizar tanto el cuerpo de la agenda como el navegador de fechas. Uso:

#### Entradas

- **`mode`** · `SiremAgendaMode` · _por defecto `'week'`_
    Vista activa en doble vía (`day`, `week`, `month`, `list`).
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.
- **`modes`** · `SiremAgendaMode[]` · _por defecto `['day', 'week', 'month', 'list']`_
    Vistas disponibles en el selector.
- **`compact`** · `boolean` · _por defecto `false`_
    Tamaño compacto para anchos reducidos.
- **`size`** · `'sm' | 'md'` · _por defecto `'md'`_
    Tamaño del control segmented (`sm` o `md`).
- **`ariaLabel`** · `string` · _por defecto `'Vista de agenda'`_
    Etiqueta de accesibilidad del grupo.

#### Salidas

- **`modeChange`** · `SiremAgendaMode`
    Se emite cuando cambia la vista.
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.

#### Tipos y esquemas

- **`SiremAgendaMode`** · _unión_
    Vistas de la agenda.
    - **Definición:** `'day' | 'week' | 'month' | 'list'`
    - `day` — Un día, con las horas en columnas.
    - `week` — La semana completa, con los 7 días.
    - `month` — Rejilla del mes.
    - `list` — Lista cronológica sin rejilla.

### `SiremAgendaNav`

Selector: `sirem-agenda-nav`

Navegador de días y fechas para la agenda (`sirem-agenda-nav`)…

#### Entradas

- **`date`** · `Date` · _por defecto `new Date()`_
    Día seleccionado en doble vía.
- **`mode`** · `SiremAgendaMode` · _por defecto `'week'`_
    Vista activa asociada (día, semana, mes, lista).
    - **Valores:**
      - `day` — Un día, con las horas en columnas.
      - `week` — La semana completa, con los 7 días.
      - `month` — Rejilla del mes.
      - `list` — Lista cronológica sin rejilla.
- **`events`** · `SiremAgendaEvent[]` · _por defecto `[]`_
    Eventos para mostrar indicadores de puntos en los chips.
- **`title`** · `string | null`
    Título personalizado (si se omite, se formatea automáticamente).
- **`subtitle`** · `string | null`
    Subtítulo descriptivo opcional.
- **`locale`** · `string` · _por defecto `'es-ES'`_
    Idioma de formateo de fechas.
- **`weekStartsOn`** · `0 | 1` · _por defecto `1`_
    Primer día de la semana (`1` = lunes).
- **`showChips`** · `boolean` · _por defecto `true`_
    Muestra la fila desplazable de date-chips.
- **`infiniteScroll`** · `boolean` · _por defecto `true`_
    Habilita la carga perezosa infinita al llegar a los extremos del scroll.
- **`threshold`** · `number` · _por defecto `80`_
    Distancia en px desde el borde para activar la carga perezosa.
- **`pageSize`** · `number` · _por defecto `14`_
    Cantidad de días añadidos en cada carga perezosa.

#### Salidas

- **`dayPressed`** · `Date`
    Se emite al pulsar un día concreto.
- **`prevPressed`** · `void`
    Se emite al pulsar el botón anterior.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`nextPressed`** · `void`
    Se emite al pulsar el botón siguiente.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`todayPressed`** · `void`
    Se emite al pulsar el botón hoy.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`reachStart`** · `SiremAgendaDateRange`
    Se emite cuando el scroll llega cerca del límite izquierdo.
    - **Devuelve:**
      - `start` · `Date`
      - `end` · `Date`
- **`reachEnd`** · `SiremAgendaDateRange`
    Se emite cuando el scroll llega cerca del límite derecho.
    - **Devuelve:**
      - `start` · `Date`
      - `end` · `Date`
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Solicitud de carga perezosa hacia atrás o hacia adelante.
    - **Devuelve:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`
- **`rangeChange`** · `SiremAgendaDateRange`
    Se emite cuando cambia el rango visible o cargado.
    - **Devuelve:**
      - `start` · `Date`
      - `end` · `Date`

#### Tipos y esquemas

- **`SiremAgendaMode`** · _unión_
    Vistas de la agenda.
    - **Definición:** `'day' | 'week' | 'month' | 'list'`
    - `day` — Un día, con las horas en columnas.
    - `week` — La semana completa, con los 7 días.
    - `month` — Rejilla del mes.
    - `list` — Lista cronológica sin rejilla.
- **`SiremAgendaEvent`** · _interfaz_
    Evento de la agenda.
    - **Campos:**
        - `id?` · `string | number` — Identificador estable; si falta se usa la posición en el array.
        - `title` · `string` — Título visible.
        - `start` · `Date | string` — Inicio (`Date` o texto ISO).
        - `end?` · `Date | string` — Fin (`Date` o texto ISO). Sin fin dura 30 minutos.
        - `allDay?` · `boolean` — Ocupa el día completo y va a la franja superior.
        - `tone?` · `SiremAgendaTone` — Color semántico; por defecto `brand`.
        - `location?` · `string` — Lugar o sala, en segunda línea.
        - `meta?` · `string` — Etiqueta corta a la derecha (profesional, estado…).
- **`SiremAgendaDateRange`** · _interfaz_
    Rango de fechas visible o cargado.
    - **Campos:**
        - `start` · `Date`
        - `end` · `Date`
- **`SiremAgendaLazyLoadEvent`** · _interfaz_
    Evento de carga perezosa de fechas / rango.
    - **Campos:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`
- **`SiremAgendaTone`** · _unión_
    Semántica de color de un evento.
    - **Definición:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`

### `SiremAvatar`

Selector: `sirem-avatar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/avatar)

Avatar con imagen o iniciales + punto de presencia/estado. (Listas de pacientes, terceros, usuarios.)

#### Entradas

- **`name`** · `string` · _por defecto `''`_
    Nombre de la persona; origen de las iniciales.
- **`src`** · `string | null`
    URL de la foto. Si falta o falla la carga, se muestran las iniciales.
- **`size`** · `SiremAvatarSize` · _por defecto `'md'`_
    Tamaño: `xs`, `sm`, `md` o `lg`.
    - **Valores:**
      - `xs` — Muy pequeño, 1.5 rem. Para listas densas.
      - `sm` — Pequeño, 2 rem. Para filas de tabla.
      - `md` — Base, 2.5 rem. Es el valor por defecto.
      - `lg` — Grande, 3.5 rem. Para fichas de perfil.
- **`presence`** · `SiremPresenceTone`
    Punto de estado (`success`, `warning`, `danger`, `neutral`); `null` lo oculta.
    - **Valores:**
      - `success` — En línea o disponible.
      - `warning` — Ocupado o con aviso.
      - `danger` — Ausente o no disponible.
      - `neutral` — Sin semántica (estado desconocido).
      - `null` — Sin punto de estado. Es el valor por defecto.
- **`label`** · `string | null`
    Nombre accesible cuando las iniciales no bastan.

#### Tipos y esquemas

- **`SiremAvatarSize`** · _unión_
    Tamaño del avatar.
    - **Definición:** `'xs' | 'sm' | 'md' | 'lg'`
    - `xs` — Muy pequeño, 1.5 rem. Para listas densas.
    - `sm` — Pequeño, 2 rem. Para filas de tabla.
    - `md` — Base, 2.5 rem. Es el valor por defecto.
    - `lg` — Grande, 3.5 rem. Para fichas de perfil.
- **`SiremPresenceTone`** · _unión_
    Color del punto de presencia (estado del usuario).
    - **Definición:** `'success' | 'warning' | 'danger' | 'neutral' | null`
    - `success` — En línea o disponible.
    - `warning` — Ocupado o con aviso.
    - `danger` — Ausente o no disponible.
    - `neutral` — Sin semántica (estado desconocido).
    - `null` — Sin punto de estado. Es el valor por defecto.

### `SiremBadge`

Selector: `sirem-badge` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/badge)

Pastilla de estado (última visita, estado CUFE/DIAN, estado de cita, sincronización Xubio…). Con o sin punto.

#### Entradas

- **`tone`** · `SiremBadgeTone` · _por defecto `'neutral'`_
    Semántica de color: `neutral`, `info`, `accent`, `success`, `warning` o `danger`.
    - **Valores:**
      - `neutral` — Sin semántica de color. Para etiquetas informativas.
      - `info` — Informativo, con tinte azul de marca.
      - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
      - `success` — Correcto o confirmado.
      - `warning` — Pendiente o con atención.
      - `danger` — Error, vencido o bloqueado.
- **`dot`** · `boolean` · _por defecto `false`_
    Añade un punto de color a la izquierda del texto.
- **`label`** · `string | null`
    Nombre accesible cuando el propio texto del badge no basta.

#### Tipos y esquemas

- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.

### `SiremBreadcrumbs`

Selector: `sirem-breadcrumbs` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/breadcrumbs)

Ubicación jerárquica (p. ej. Inicio › Clínica › Pacientes).

#### Entradas

- **`items`** · `SiremCrumb[]` · _obligatorio_
    Migas a mostrar; la última se pinta como página actual.

#### Tipos y esquemas

- **`SiremCrumb`** · _interfaz_
    Nivel del breadcrumb. `link` ausente = nivel actual (no clicable).
    - **Campos:**
        - `label` · `string`
        - `link?` · `string | any[]`

### `SiremButton`

Selector: `sirem-button` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/button)

Botón base del design system SIREM (estética Bento: píldoras de esquinas completamente redondeadas, sombras difusas y semántica de color; escala compacta: el tamaño md mide h-10 (40px) como los campos)…

#### Entradas

- **`variant`** · `SiremButtonVariant` · _por defecto `'primary'`_
    Estilo visual: `primary`, `secondary`, `success`, `warning`, `ghost` o `danger`.
    - **Valores:**
      - `primary` — Acción principal. Fondo de marca con el texto de contraste del tema.
      - `accent` — Acento de marca (lima). Acción destacada sin ser la principal.
      - `secondary` — Acción secundaria. Fondo de superficie con borde.
      - `success` — Confirmación o resultado correcto.
      - `warning` — Aviso o estado que requiere atención.
      - `ghost` — Sin fondo ni borde; solo al pasar el cursor cobra fondo.
      - `danger` — Acción destructiva o error.
- **`size`** · `SiremButtonSize` · _por defecto `'md'`_
    Tamaño: `sm` (2 rem), `md` (2.5 rem, igual que los campos) o `lg` (3 rem).
    - **Valores:**
      - `sm` — Compacto, 2rem de alto. Para barras, cabeceras y tablas.
      - `md` — Base, 2.5rem. Igual de alto que los campos del formulario.
      - `lg` — Amplio, 3rem. Para acciones destacadas.
- **`disabled`** · `boolean` · _por defecto `false`_
    Bloquea el botón: no emite `pressed` ni ejecuta `action`.
- **`action`** · `SiremButtonAction | null`
    Acción a ejecutar al hacer clic (puede devolver Observable/Promise).
- **`iconOnly`** · `boolean` · _por defecto `false`_
    Solo icono (botón cuadrado sin etiqueta). Requiere `aria-label`.
- **`loading`** · `boolean` · _por defecto `false`_
    Estado de progreso; lo gestiona `action` o se controla desde fuera.
- **`bordered`** · `boolean` · _por defecto `true`_
    Dibuja el borde (defecto). `false` lo suprime sin cambiar el resto.

#### Salidas

- **`pressed`** · `void`
    Se emite al pulsar, antes de resolver `action`.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`finished`** · `unknown`
    Último valor emitido al completar `action` con éxito.
    - **Devuelve:** Valor que devuelve `action` al completarse.
- **`failed`** · `unknown`
    Error emitido si `action` falla.
    - **Devuelve:** Error con el que falla `action`.

#### Tipos y esquemas

- **`SiremButtonVariant`** · _unión_
    Estilo visual del botón (semántica de color).
    - **Definición:** `'primary' | 'accent' | 'secondary' | 'success' | 'warning' | 'ghost' | 'danger'`
    - `primary` — Acción principal. Fondo de marca con el texto de contraste del tema.
    - `accent` — Acento de marca (lima). Acción destacada sin ser la principal.
    - `secondary` — Acción secundaria. Fondo de superficie con borde.
    - `success` — Confirmación o resultado correcto.
    - `warning` — Aviso o estado que requiere atención.
    - `ghost` — Sin fondo ni borde; solo al pasar el cursor cobra fondo.
    - `danger` — Acción destructiva o error.
- **`SiremButtonSize`** · _unión_
    Tamaño del botón; `md` iguala la altura de los campos.
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm` — Compacto, 2rem de alto. Para barras, cabeceras y tablas.
    - `md` — Base, 2.5rem. Igual de alto que los campos del formulario.
    - `lg` — Amplio, 3rem. Para acciones destacadas.
- **`SiremButtonAction`** · _alias_
    Acción async del botón: se ejecuta al hacer clic y el botón muestra el estado de progreso hasta que termina.
    - **Definición:** `() => Observable<unknown> | Promise<unknown> | void`

### `SiremCalendar`

Selector: `sirem-calendar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/calendar)

Calendario mensual único de agenda (`ScheduleListComponent`) con tres tamaños: - `small`: compacto para popups (p. ej. `sirem-date-field`) y vistas densas. - `medium`: vista normal con puntos de estado por día…

#### Entradas

- **`events`** · `SiremCalendarEvent[]` · _por defecto `[]`_
    Eventos a pintar (fecha ISO, etiqueta y color).
- **`legend`** · `unknown`
    Leyenda estado → color (p. ej. Confirmada, Pendiente, Cancelada).
- **`size`** · `SiremCalendarSize` · _por defecto `'medium'`_
    Tamaño: small (popups), medium (normal), large (tipo Google Calendar).
    - **Valores:**
      - `small` — Compacto, para popups y tarjetas.
      - `medium` — Base, como un calendario de escritorio.
      - `large` — Grande, tipo Google Calendar.
- **`variant`** · `SiremCalendarVariant` · _por defecto `'card'`_
    Variante visual: `card` (defecto, con marco y cabecera) o `plain` (sin marco ni fondo, días en círculo, para una tarjeta de color).
    - **Valores:**
      - `card` — Con marco, fondo y cabecera. Es el valor por defecto.
      - `plain` — Sin marco ni fondo y con los días en círculo.
- **`stripedDays`** · `string[]` · _por defecto `[]`_
    Días no disponibles (`yyyy-MM-dd`): se pintan con el patrón rayado (`--sirem-hatch`), como la referencia de dashboard Bento.
- **`selected`** · `string | null`
    Día seleccionado en ISO.

#### Salidas

- **`dayPressed`** · `string`
    Se emite con la fecha ISO del día pulsado.
    - **Devuelve:** Fecha ISO `yyyy-MM-dd` del día pulsado.

#### Tipos y esquemas

- **`SiremCalendarEvent`** · _interfaz_
    Evento de agenda. `color` acepta cualquier color CSS (p. ej. `#26272b`).
    - **Campos:**
        - `date` · `string` — Día en ISO `yyyy-MM-dd`.
        - `label` · `string`
        - `color?` · `string`
- **`SiremCalendarSize`** · _unión_
    Día en ISO `yyyy-MM-dd`.
    - **Definición:** `'small' | 'medium' | 'large'`
    - `small` — Compacto, para popups y tarjetas.
    - `medium` — Base, como un calendario de escritorio.
    - `large` — Grande, tipo Google Calendar.
- **`SiremCalendarVariant`** · _unión_
    Variante visual del calendario.
    - **Definición:** `'card' | 'plain'`
    - `card` — Con marco, fondo y cabecera. Es el valor por defecto.
    - `plain` — Sin marco ni fondo y con los días en círculo.

### `SiremCard`

Selector: `sirem-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/card)

Tarjeta contenedora genérica (fichas de paciente, tarjetas de inventario, paneles de configuración…). Encabezado opcional + contenido proyectado.

#### Entradas

- **`title`** · `string` · _por defecto `''`_
    Título del encabezado. Sin `title` ni `subtitle` el encabezado no se pinta.
- **`subtitle`** · `string` · _por defecto `''`_
    Línea secundaria bajo el título.
- **`surface`** · `SiremSurface` · _por defecto `'solid'`_
    Superficie sólida (defecto) o translúcida tipo dashboard.
    - **Valores:**
      - `solid` — Superficie opaca.
      - `glass` — Superficie translúcida con desenfoque.
- **`tone`** · `'default' | 'brand' | 'sage' | 'accent' | 'muted'` · _por defecto `'default'`_
    Tono de la tarjeta: - `brand`: color de marca con texto claro (banners destacados). - `sage`: tinte salvia, para bloques secundarios del dashboard. - `accent`: tinte lima suave, para el bloque protagonista. - `muted`: gris de panel, para datos neutros.
    - **Valores:**
      - `default` — Superficie normal. Es el valor por defecto.
      - `brand` — Color de marca con texto de contraste.
      - `sage` — Tinte salvia, para bloques secundarios.
      - `accent` — Tinte lima suave, para el bloque protagonista.
      - `muted` — Gris de panel, para datos neutros.
- **`padding`** · `SiremCardPadding` · _por defecto `'md'`_
    Atajo de relleno para `body` y `footer`. Usa `none` para contenido que toca los bordes (tablas, imágenes, mapas).
    - **Valores:**
      - `none` — Sin relleno. Para tablas, imágenes o mapas que tocan el borde.
      - `sm` — Relleno corto, 0.75rem / 1rem. Para cabeceras y pies.
      - `md` — Relleno base, 1rem / 1.25rem. Es el valor por defecto.
      - `lg` — Relleno amplio, 1.5rem / 2rem. Para poco contenido y mucho aire.
- **`headerPadding`** · `SiremCardPadding` · _por defecto `'sm'`_
    Relleno del encabezado. Defecto `sm`.
    - **Valores:**
      - `none` — Sin relleno. Para tablas, imágenes o mapas que tocan el borde.
      - `sm` — Relleno corto, 0.75rem / 1rem. Para cabeceras y pies.
      - `md` — Relleno base, 1rem / 1.25rem. Es el valor por defecto.
      - `lg` — Relleno amplio, 1.5rem / 2rem. Para poco contenido y mucho aire.
- **`bodyPadding`** · `SiremCardPadding | null`
    Relleno del cuerpo; si es `null` hereda `padding`.
- **`footerPadding`** · `SiremCardPadding | null`
    Relleno del pie; si es `null` hereda `padding`.
- **`showHeader`** · `boolean` · _por defecto `true`_
    Muestra el encabezado si hay título o subtítulo.
- **`showFooter`** · `boolean` · _por defecto `true`_
    Muestra el pie. Si no se proyecta nada en `slot="footer"`, el pie se oculta por CSS (`:empty`), de modo que no añade relleno fantasma.

#### Tipos y esquemas

- **`SiremCardPadding`** · _unión_
    Escala de relleno de cada zona de la tarjeta.
    - **Definición:** `'none' | 'sm' | 'md' | 'lg'`
    - `none` — Sin relleno. Para tablas, imágenes o mapas que tocan el borde.
    - `sm` — Relleno corto, 0.75rem / 1rem. Para cabeceras y pies.
    - `md` — Relleno base, 1rem / 1.25rem. Es el valor por defecto.
    - `lg` — Relleno amplio, 1.5rem / 2rem. Para poco contenido y mucho aire.

### `SiremCardList`

Selector: `sirem-card-list` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/card-list)

Lista de tarjetas: alternativa visual a la tabla para registros con varios datos (pacientes, facturas, equipos…). Uso:

#### Entradas

- **`items`** · `Record<string, unknown>[]` · _obligatorio_
    Filas a mostrar; cada objeto se pinta como una tarjeta.
- **`titleKey`** · `string` · _por defecto `'title'`_
    Clave del título de cada tarjeta.
- **`subtitleKey`** · `string | null`
    Clave cuyo valor se pinta como subtítulo de la tarjeta.
- **`badgeKey`** · `string | null`
    Clave cuyo valor se pinta como badge en la esquina.
- **`badgeTones`** · `Record<string, SiremBadgeTone>`
    Color del badge según su valor (p. ej. `{ Activo: 'success' }`).
- **`avatarKey`** · `string | null`
    Clave con el nombre (o `{ name, src }`) para el avatar.
- **`fields`** · `SiremCardListField[]` · _por defecto `[]`_
    Filas extra clave → valor.
- **`minWidth`** · `string` · _por defecto `'17rem'`_
    Ancho mínimo de cada tarjeta (define las columnas).
- **`rowClickable`** · `boolean` · _por defecto `true`_
    Hace las tarjetas clicables (cursor, foco y emisión de `itemPressed`).
- **`selectable`** · `boolean` · _por defecto `false`_
    Añade una casilla por tarjeta para selección múltiple.
- **`selection`** · `number[]` · _por defecto `[]`_
    Índices seleccionados.
- **`emptyText`** · `string` · _por defecto `'Sin registros.'`_
    Texto que se muestra cuando `items` está vacío.

#### Salidas

- **`itemPressed`** · `Record<string, unknown>`
    Se emite con la fila pulsada (con `rowClickable`).
    - **Devuelve:** Objeto de la fila pulsada, tal cual (sus claves).

#### Tipos y esquemas

- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.
- **`SiremCardListField`** · _interfaz_
    Campo extra de la tarjeta (filas clave → valor).
    - **Campos:**
        - `key` · `string`
        - `label?` · `string`
        - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-phone`).

### `SiremChart`

Selector: `sirem-chart` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/chart)

Gráfica estadística con Apache ECharts (barras simples, series múltiples, dona…). Recibe la opción ECharts tal cual, por lo que sirve para casos simples y compuestos sin cambiar de componente…

#### Entradas

- **`option`** · `EChartsCoreOption`
    Opción ECharts completa (título, ejes, series…).
- **`height`** · `number | string` · _por defecto `320`_
    Alto: número en px (320 por defecto) o longitud CSS (`'100%'`).
- **`loading`** · `boolean` · _por defecto `false`_
    Capa de carga sobre la gráfica.
- **`dark`** · `boolean` · _por defecto `false`_
    Tema oscuro integrado de ECharts.
- **`renderer`** · `'canvas' | 'svg'` · _por defecto `'svg'`_
    Renderizador: svg (nítido, apto tests) o canvas (miles de puntos).
    - **Valores:**
      - `svg` — Nítido a cualquier zoom y legible en tests. Es el valor por defecto.
      - `canvas` — Mejor con miles de puntos, a costa de nitidez.

#### Salidas

- **`ready`** · `ECharts`
    Emite la instancia de ECharts cuando la gráfica ya está inicializada.
    - **Devuelve:** Instancia de ECharts (`setOption`, `resize`, `dispose`…).

### `SiremCheckbox`

Selector: `sirem-checkbox-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/checkbox)

Casilla de verificación con etiqueta y descripción opcional.

#### Entradas

- **`checked`** · `boolean` · _por defecto `false`_
    Estado marcado, con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Texto de la casilla.
- **`description`** · `string` · _por defecto `''`_
    Línea secundaria bajo la etiqueta.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita la casilla: no se puede marcar ni enfocar.

### `SiremCodeEditor`

Selector: `sirem-code-editor` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/code-editor)

Editor de código avanzado con CodeMirror 6. Características principales: - Edición reactiva en doble vía sin pérdida de foco ni reconstrucciones destructivas…

#### Entradas

- **`code`** · `string` · _por defecto `''`_
    Código fuente (doble vía).
- **`language`** · `SiremCodeLanguage` · _por defecto `'typescript'`_
    Lenguaje resaltado: `html`, `typescript`, `javascript`, `json` o `css`.
    - **Valores:**
      - `html` — Marcado HTML (útil para ejemplos de componentes).
      - `typescript` — TypeScript. Es el valor por defecto.
      - `javascript` — JavaScript.
      - `json` — JSON, con plegado de claves.
      - `css` — Hojas de estilo.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el editor.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el editor.
- **`dark`** · `boolean` · _por defecto `false`_
    Tema oscuro One Dark; en claro usa el tema base de CodeMirror.
- **`readonly`** · `boolean` · _por defecto `false`_
    Solo lectura: se puede seleccionar y copiar, pero no editar.
- **`height`** · `number` · _por defecto `240`_
    Alto del editor en px (en modo estándar).
- **`showBar`** · `boolean` · _por defecto `true`_
    Muestra u oculta la barra superior (`sirem-codeed__bar`).
- **`rounded`** · `boolean` · _por defecto `true`_
    Aplica esquinas redondeadas al editor y sus barras (defecto: true).
- **`bordered`** · `boolean` · _por defecto `true`_
    Aplica bordes exteriores al contenedor y barras del editor (defecto: true).
- **`showLanguage`** · `boolean` · _por defecto `true`_
    Muestra la etiqueta con el nombre del lenguaje en la barra.
- **`actions`** · `SiremCodeEditorAction[]` · _por defecto `[]`_
    Botones y acciones adicionales para la barra superior.
- **`enableSuggestions`** · `boolean` · _por defecto `true`_
    Habilita el overlay de autocompletado y sugerencias inteligentes.
- **`variables`** · `SiremCodeVariable[] | Record<string, unknown>` · _por defecto `[]`_
    Variables y propiedades para el autocompletado y sugerencias. Admite un array de `SiremCodeVariable` o un objeto JS/JSON plano.
- **`suggestionsHoverDelayMs`** · `number` · _por defecto `2000`_
    Tiempo de espera en milisegundos para mostrar el overlay explicativo al posar el cursor sobre una sugerencia (defecto: 2000 ms).
- **`fullMode`** · `boolean` · _por defecto `false`_
    Activa el modo Full / Workbench estilo IDE con sidebars y barra de estado.
- **`hasSidebarStart`** · `boolean` · _por defecto `true`_
    Indica si se habilita el panel lateral izquierdo en modo Full.
- **`sidebarStartCollapsible`** · `boolean` · _por defecto `true`_
    Si el panel lateral izquierdo puede colapsarse.
- **`sidebarStartCollapsed`** · `boolean` · _por defecto `false`_
    Estado de colapso del panel lateral izquierdo.
- **`sidebarStartWidth`** · `number` · _por defecto `260`_
    Ancho en píxeles del panel lateral izquierdo.
- **`sidebarStartTitle`** · `string` · _por defecto `'Variables / Esquemas'`_
    Título del panel lateral izquierdo.
- **`hasSidebarEnd`** · `boolean` · _por defecto `true`_
    Indica si se habilita el panel lateral derecho en modo Full.
- **`sidebarEndCollapsible`** · `boolean` · _por defecto `true`_
    Si el panel lateral derecho puede colapsarse.
- **`sidebarEndCollapsed`** · `boolean` · _por defecto `false`_
    Estado de colapso del panel lateral derecho.
- **`sidebarEndWidth`** · `number` · _por defecto `280`_
    Ancho en píxeles del panel lateral derecho.
- **`sidebarEndTitle`** · `string` · _por defecto `'Propiedades / Detalle'`_
    Título del panel lateral derecho.
- **`hasPanelBottom`** · `boolean` · _por defecto `true`_
    Indica si se habilita el panel inferior en modo Full.
- **`panelBottomCollapsible`** · `boolean` · _por defecto `true`_
    Si el panel inferior puede colapsarse.
- **`panelBottomCollapsed`** · `boolean` · _por defecto `true`_
    Estado de colapso del panel inferior.
- **`panelBottomHeight`** · `number` · _por defecto `160`_
    Alto en píxeles del panel inferior.
- **`panelBottomTitle`** · `string` · _por defecto `'Consola / Salida'`_
    Título del panel inferior.
- **`showStatusBar`** · `boolean` · _por defecto `true`_
    Muestra la barra de estado inferior en modo Full.
- **`floatingRightActions`** · `SiremCodeEditorAction[]` · _por defecto `[]`_
    Acciones flotantes en la parte derecha del editor.
- **`floatingBottomActions`** · `SiremCodeEditorAction[]` · _por defecto `[]`_
    Acciones flotantes en la parte inferior del editor.
- **`floatingTopActions`** · `SiremCodeEditorAction[]` · _por defecto `[]`_
    Acciones flotantes en la parte superior del editor.
- **`showFloatingRight`** · `boolean` · _por defecto `false`_
    Habilita el panel flotante derecho (o se activa si hay acciones en él).
- **`showFloatingBottom`** · `boolean` · _por defecto `false`_
    Habilita el panel flotante inferior (o se activa si hay acciones en él).
- **`showFloatingTop`** · `boolean` · _por defecto `false`_
    Habilita el panel flotante superior (o se activa si hay acciones en él).
- **`floatingRightOffset`** · `number | null`
    Desplazamiento o padding personalizado para el panel flotante derecho en px.
- **`floatingBottomOffset`** · `number | null`
    Desplazamiento o padding personalizado para el panel flotante inferior en px.
- **`floatingTopOffset`** · `number | null`
    Desplazamiento o padding personalizado para el panel flotante superior en px.
- **`contextMenuItems`** · `SiremCodeEditorContextAction[]` · _por defecto `[]`_
    Ítems personalizados para el menú contextual de clic derecho.

#### Salidas

- **`actionClick`** · `SiremCodeEditorAction`
    Emite al presionar una acción configurada en la barra.
    - **Devuelve:**
      - `id` · `string` — Identificador único de la acción.
      - `label?` · `string` — Texto visible en el botón.
      - `icon?` · `string` — Nombre o clase de icono Flaticon UIcons (ej. `fi-rr-copy`, `fi-rr-trash`).
      - `title?` · `string` — Texto descriptivo para el atributo `title` nativo.
      - `ariaLabel?` · `string` — Etiqueta accesible para lectores de pantalla (`aria-label`).
      - `disabled?` · `boolean` — Deshabilita la acción.
      - `handler?` · `(editor: SiremCodeEditor) => void;` — Manejador ejecutado al pulsar el botón. Recibe la instancia del editor.

#### Tipos y esquemas

- **`SiremCodeLanguage`** · _unión_
    Lenguaje con el que se resalta el código.
    - **Definición:** `'html' | 'typescript' | 'javascript' | 'json' | 'css'`
    - `html` — Marcado HTML (útil para ejemplos de componentes).
    - `typescript` — TypeScript. Es el valor por defecto.
    - `javascript` — JavaScript.
    - `json` — JSON, con plegado de claves.
    - `css` — Hojas de estilo.
- **`SiremCodeEditorAction`** · _interfaz_
    Acción o botón configurable en la barra superior del editor.
    - **Campos:**
        - `id` · `string` — Identificador único de la acción.
        - `label?` · `string` — Texto visible en el botón.
        - `icon?` · `string` — Nombre o clase de icono Flaticon UIcons (ej. `fi-rr-copy`, `fi-rr-trash`).
        - `title?` · `string` — Texto descriptivo para el atributo `title` nativo.
        - `ariaLabel?` · `string` — Etiqueta accesible para lectores de pantalla (`aria-label`).
        - `disabled?` · `boolean` — Deshabilita la acción.
        - `handler?` · `(editor: SiremCodeEditor) => void;` — Manejador ejecutado al pulsar el botón. Recibe la instancia del editor.
- **`SiremCodeVariable`** · _interfaz_
    Variable disponible para el autocompletado y sugerencias del editor.
    - **Campos:**
        - `name` · `string` — Nombre de la variable (ej. `paciente`, `usuario`, `pedido`).
        - `type?` · `string` — Tipo legible (ej. `Paciente`, `string`, `number`, `object`).
        - `detail?` · `string` — Detalle o firma corta mostrada a la derecha en la sugerencia.
        - `description?` · `string` — Descripción o documentación explicada en el overlay de ayuda.
        - `example?` · `string` — Ejemplo de código o valor típico.
        - `properties?` · `SiremCodeVariableProperty[]` — Propiedades hijas de la variable.
- **`SiremCodeEditorContextAction`** · _interfaz_
    Acción para el menú contextual del editor de código.
    - **Campos:**
        - `id` · `string` — Identificador único del ítem.
        - `label` · `string` — Etiqueta visible en el menú.
        - `icon?` · `string` — Icono Flaticon UIcons opcional (ej. `fi-rr-copy`).
        - `shortcut?` · `string` — Atajo de teclado visual (ej. `Ctrl+C`).
        - `separator?` · `boolean` — Muestra una línea divisoria sobre este ítem.
        - `disabled?` · `boolean` — Deshabilita la opción.
        - `handler?` · `(editor: SiremCodeEditor) => void;` — Manejador ejecutado al pulsar la opción.
- **`SiremCodeVariableProperty`** · _interfaz_
    Propiedad de una variable para autocompletado multinivel.
    - **Campos:**
        - `name` · `string` — Nombre de la propiedad (ej. `nombre`, `edad`, `direccion`).
        - `type?` · `string` — Tipo legible (ej. `string`, `number`, `boolean`, `object`, `function`).
        - `detail?` · `string` — Detalle o firma corta mostrada a la derecha en la sugerencia.
        - `description?` · `string` — Descripción o documentación explicada en el overlay de ayuda.
        - `example?` · `string` — Ejemplo de código o valor típico.
        - `properties?` · `SiremCodeVariableProperty[]` — Propiedades anidadas cuando el valor es un objeto.

### `SiremCollapsible`

Selector: `sirem-collapsible` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/collapsible)

Sección plegable con cabecera pulsable y contenido proyectado. - `variant="card"` (defecto) dibuja el marco Bento: borde, radio y sombra. `variant="plain"` deja solo la cabecera y el contenido, sin marco…

#### Entradas

- **`title`** · `string` · _obligatorio_
    Texto de la cabecera.
- **`subtitle`** · `string | null`
    Línea secundaria bajo el título.
- **`icon`** · `string | null`
    Clase CSS de icono (p. ej. `fi fi-rr-user`).
- **`open`** · `boolean` · _por defecto `false`_
    Estado abierto (doble vía).
- **`variant`** · `SiremCollapsibleVariant` · _por defecto `'card'`_
    Con marco de tarjeta (`card`) o sin él (`plain`).
    - **Valores:**
      - `card` — Con marco, fondo de tarjeta y cabecera dividida.
      - `plain` — Sin marco: solo la cabecera y el cuerpo.
- **`background`** · `boolean` · _por defecto `true`_
    Superficie propia; `false` deja el cuerpo transparente.
- **`disabled`** · `boolean` · _por defecto `false`_
    Bloquea abrir y cerrar la sección.

#### Salidas

- **`opened`** · `void`
    Se emite al abrirse.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`closed`** · `void`
    Se emite al cerrarse.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremCollapsibleVariant`** · _unión_
    Marco visual de la sección plegable.
    - **Definición:** `'card' | 'plain'`
    - `card` — Con marco, fondo de tarjeta y cabecera dividida.
    - `plain` — Sin marco: solo la cabecera y el cuerpo.

### `SiremCollapsibleGroup`

Selector: `sirem-collapsible-group` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/collapsible)

Agrupador de secciones `sirem-collapsible`. - Con `[accordion]="true"` (defecto) solo queda **una sección abierta**: al abrir una, el grupo cierra las demás…

#### Entradas

- **`accordion`** · `boolean` · _por defecto `true`_
    Solo una sección abierta a la vez (comportamiento de acordeón).

### `SiremConfirmDialog`

Selector: `sirem-confirm-dialog` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/confirm-dialog)

Diálogo de confirmación sí/no (equivale a `BoolModalFormDynamicComponent`): eliminar paciente, anular factura, confirmar envío masivo… Uso:

#### Entradas

- **`open`** · `boolean` · _por defecto `false`_
    Controla la visibilidad del diálogo, con enlace de dos vías.
- **`title`** · `string` · _por defecto `'Confirmar acción'`_
    Título del diálogo.
- **`message`** · `string` · _por defecto `'¿Deseas continuar?'`_
    Pregunta principal.
- **`detail`** · `string` · _por defecto `''`_
    Aclaración o consecuencia bajo el mensaje; vacío la oculta.
- **`confirmLabel`** · `string`
    Texto del botón de confirmación. Si se omite, usa la traducción de `common.confirm`.
- **`cancelLabel`** · `string`
    Texto del botón de cancelación. Si se omite, usa la traducción de `common.cancel`.
- **`variant`** · `'primary' | 'danger'` · _por defecto `'primary'`_
    Estilo del botón principal: `primary` o `danger`.
    - **Valores:**
      - `primary` — Acción principal. Es el valor por defecto.
      - `danger` — Acción destructiva, en rojo.

#### Salidas

- **`confirmed`** · `void`
    Se emite al confirmar; el diálogo se cierra.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`cancelled`** · `void`
    Se emite al cancelar o cerrar sin confirmar.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

### `SiremCountdown`

Selector: `sirem-countdown` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/countdown)

Contador regresivo con dos modos y varios indicadores de tiempo restante. - **Por duración**: `[duration]="300"` (segundos) inicia la cuenta desde ese tiempo. Es el modo por defecto (300 s = 05:00)…

#### Entradas

- **`duration`** · `number` · _por defecto `300`_
    Duración inicial en segundos para el modo cuenta regresiva normal. Se ignora si `target` es una fecha/hora válida.
- **`target`** · `Date | string | number | null`
    Fecha/hora objetivo para la cuenta regresiva por tiempo (`Date`, timestamp en milisegundos o texto parseable por `Date`). Si es válida, tiene prioridad sobre `duration`.
- **`indicator`** · `SiremCountdownIndicator` · _por defecto `'linear'`_
    Indicador visual del tiempo restante: sin indicador, barra lineal o anillo circular.
- **`size`** · `SiremCountdownSize` · _por defecto `'md'`_
    Tamaño del contador (`sm`, `md` o `lg`).
- **`tone`** · `SiremCountdownTone` · _por defecto `'default'`_
    Tono de color del indicador y los dígitos.
- **`format`** · `SiremCountdownFormat` · _por defecto `'auto'`_
    Formato de los dígitos: automático (hh:mm:ss si hay horas), mm:ss o hh:mm:ss.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta opcional visible (p. ej. «La oferta termina en»).
- **`criticalThreshold`** · `number` · _por defecto `0.2`_
    Proporción restante (0–1) a partir de la cual se marca el estado crítico («se está acabando»). `0` desactiva el aviso automático.

#### Salidas

- **`finished`** · `void`
    Se emite una sola vez cuando la cuenta llega a cero.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremCountdownIndicator`** · _unión_
    Indicador visual de avance del contador.
    - **Definición:** `'none' | 'linear' | 'circular'`
    - `none`
    - `linear`
    - `circular`
- **`SiremCountdownSize`** · _unión_
    Tamaño del contador.
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm`
    - `md`
    - `lg`
- **`SiremCountdownTone`** · _unión_
    Tono de color del indicador y los dígitos.
    - **Definición:** `'default' | 'accent' | 'success' | 'warning' | 'danger'`
    - `default`
    - `accent`
    - `success`
    - `warning`
    - `danger`
- **`SiremCountdownFormat`** · _unión_
    Formato de los dígitos del tiempo restante.
    - **Definición:** `'auto' | 'mm:ss' | 'hh:mm:ss'`
    - `auto`
    - `mm:ss`
    - `hh:mm:ss`

### `SiremDataTable`

Selector: `sirem-data-table` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/data-table)

Tabla estandarizada de listados (pacientes, terceros, facturas, productos, amortizaciones…). Ordenable, con selección opcional, scroll horizontal en móvil y celdas tipadas (avatar, badge, moneda…). Uso:

#### Entradas

- **`columns`** · `SiremTableColumn[]` · _obligatorio_
    Definición de las columnas (clave, título, tipo, alineación…).
- **`rows`** · `Record<string, unknown>[]` · _obligatorio_
    Filas a mostrar; los valores se leen por la clave de cada columna.
- **`trackKey`** · `string` · _por defecto `'id'`_
    Clave que identifica cada fila (seguimiento y selección).
- **`selectable`** · `boolean` · _por defecto `false`_
    Añade una columna de casillas para selección múltiple.
- **`sortable`** · `boolean` · _por defecto `true`_
    Permite ordenar al pulsar la cabecera de una columna.
- **`rowClickable`** · `boolean` · _por defecto `true`_
    Resalta las filas y emite `rowClicked` al pulsarlas.
- **`emptyText`** · `string`
    Texto que se muestra cuando `rows` está vacío. Si se omite, usa la traducción de `common.noResults`.
- **`currencyCode`** · `string` · _por defecto `'COP'`_
    Divisa de las columnas de tipo `currency` (`COP`, `EUR`…).
- **`selection`** · `unknown[]` · _por defecto `[]`_
    Claves (`trackKey`) de las filas seleccionadas.

#### Salidas

- **`rowClicked`** · `Record<string, unknown>`
    Se emite con la fila pulsada (con `rowClickable`).
    - **Devuelve:** Objeto de la fila pulsada, tal cual (sus claves).

#### Tipos y esquemas

- **`SiremTableColumn`** · _interfaz_
    Cómo se pinta el valor de una columna de la tabla.
    - **Campos:**
        - `key` · `string`
        - `label` · `string`
        - `kind?` · `SiremColumnKind`
        - `align?` · `'left' | 'center' | 'right'`
        - `badgeTones?` · `Record<string, SiremBadgeTone>` — Mapa valor → tono (para kind 'badge').
        - `subKey?` · `string` — Clave opcional para una segunda línea tenue bajo el valor (text/number/date/currency).
- **`SiremColumnKind`** · _unión_
    Cómo se pinta el valor de una columna de la tabla.
    - **Definición:** `'text' | 'number' | 'badge' | 'avatar' | 'date' | 'currency'`
    - `text` — Texto tal cual. Es el valor por defecto.
    - `number` — Numérico, con separador de miles.
    - `badge` — Etiqueta con el tono de la columna.
    - `avatar` — Nombre con avatar.
    - `date` — Fecha formateada.
    - `currency` — Importe en la divisa indicada por la columna.
- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.

### `SiremDate`

Selector: `sirem-date-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/date)

Campo de fecha con calendario emergente en overlay (valor ISO `yyyy-MM-dd`)…

#### Entradas

- **`value`** · `string | null`
    Fecha en ISO `yyyy-MM-dd`.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`mask`** · `SiremMaskPattern | null` · _por defecto `'00/00/0000'`_
    Máscara de entrada para la fecha manual (por defecto '00/00/0000').
- **`placeholder`** · `string` · _por defecto `'dd/mm/aaaa'`_
    Texto de ayuda cuando no hay fecha (`dd/mm/aaaa`).
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`min`** · `string | null`
    Fecha mínima seleccionable, en ISO `yyyy-MM-dd`.
- **`max`** · `string | null`
    Fecha máxima seleccionable, en ISO `yyyy-MM-dd`.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.

#### Tipos y esquemas

- **`SiremMaskPattern`** · _alias_
    Patrón de máscara: texto con tokens, RegExp o configuración avanzada.
    - **Definición:** `string | RegExp | SiremMaskConfig`
- **`SiremMaskConfig`** · _interfaz_
    Configuración avanzada de la máscara para inputs.
    - **Campos:**
        - `pattern` · `string | RegExp` — Patrón de máscara con tokens (ej. '00/00/0000', '(000) 000-0000') o RegExp.
        - `tokens?` · `Record<string, RegExp>` — Mapa personalizado de tokens comodín a RegExp.
        - `unmask?` · `boolean` — Si es true, el valor sin caracteres fijos se sincroniza.

### `SiremDateChip`

Selector: `sirem-date-chip` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/date-chip)

Chip de fecha grande (referencia Bento): inicial del día de la semana arriba y el número destacado debajo. Se usa en fila, como selector rápido de días…

#### Entradas

- **`day`** · `string | number` · _obligatorio_
    Número del día (texto o número; admite sufijos como `12+`).
- **`weekday`** · `string | null`
    Inicial/abreviatura de la semana (`L`, `Ma`, `Mié`…).
- **`active`** · `boolean` · _por defecto `false`_
    Día seleccionado.
- **`dot`** · `boolean` · _por defecto `false`_
    Punto de estado (día con eventos o recordatorio).
- **`size`** · `SiremDateChipSize` · _por defecto `'md'`_
    Tamaño: `md` (defecto) o `lg`.
    - **Valores:**
      - `md` — Base. Es el valor por defecto.
      - `lg` — Destacado: más alto y con el día en cuerpo grande.
- **`ariaLabel`** · `string | null`
    Nombre accesible cuando `day` y `weekday` no bastan.

#### Salidas

- **`pressed`** · `void`
    Se emite al pulsar el chip.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremDateChipSize`** · _unión_
    Tamaño del chip de fecha.
    - **Definición:** `'md' | 'lg'`
    - `md` — Base. Es el valor por defecto.
    - `lg` — Destacado: más alto y con el día en cuerpo grande.

### `SiremDatepicker`

Selector: `sirem-datepicker-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/datepicker)

Selector de fecha (citas, nacimiento, vencimientos…). Valor ISO `yyyy-MM-dd`.

#### Entradas

- **`value`** · `string | null`
    Fecha elegida en ISO `yyyy-MM-dd`, con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`min`** · `string | null`
    Fecha mínima seleccionable, en ISO `yyyy-MM-dd`.
- **`max`** · `string | null`
    Fecha máxima seleccionable, en ISO `yyyy-MM-dd`.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.

### `SiremDrawer`

Selector: `sirem-drawer` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/drawer)

Panel lateral deslizante (navegación de la agenda, detalle de paciente, filtros avanzados…). En móvil ocupa casi todo el ancho.

#### Entradas

- **`open`** · `boolean` · _por defecto `false`_
    Estado abierto, con enlace de dos vías.
- **`title`** · `string` · _por defecto `''`_
    Título de la cabecera.
- **`side`** · `'left' | 'right'` · _por defecto `'right'`_
    Lado del que entra el panel: `left` o `right`.
    - **Valores:**
      - `left` — Entra desde el borde izquierdo.
      - `right` — Entra desde el borde derecho. Es el valor por defecto.
- **`closeLabel`** · `string`
    Etiqueta accesible del botón cerrar. Si se omite, usa la traducción de `overlay.closePanel`.

#### Salidas

- **`closed`** · `void`
    Se emite al cerrarse.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

### `SiremDuotoneIcon`

Selector: `sirem-duotone-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/duotone-icon)

Icono duotone genérico (SVG inline de dos capas). Patrón duotone (igual en Streamline Ultimate Duotone y Phosphor Duotone): - Capa 1 con `opacity="0.2"` (relleno tenue). - Capa 2 sólida (trazo/forma principal)…

#### Entradas

- **`svg`** · `string` · _obligatorio_
    SVG completo del icono (debe usar fill="currentColor" + capa opacity="0.2").
- **`size`** · `number` · _por defecto `24`_
    Lado del icono en px.
- **`label`** · `string | null`
    Nombre accesible; sin él el icono es decorativo (`aria-hidden`).

### `SiremDynamicForm`

Selector: `sirem-dynamic-form` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/dynamic-form)

Formulario dinámico dirigido por configuración (equivale a `lo-form-dynamic`, compatible con el JSON del form-builder de Lion)…

#### Entradas

- **`fields`** · `SiremFormNode[]` · _obligatorio_
    Árbol de nodos del formulario (campos, grupos, tablas y HTML).
- **`values`** · `Record<string, unknown>`
    Valores por clave, con enlace de dos vías.
- **`autosave`** · `boolean` · _por defecto `false`_
    Emite valores con ~400 ms de antirrebote (historias autoguardables).
- **`showActions`** · `boolean` · _por defecto `true`_
    Muestra el pie con los botones de enviar y cancelar.
- **`submitLabel`** · `string`
    Texto del botón de envío. Si se omite, usa la traducción de `form.submit`.
- **`cancelLabel`** · `string`
    Texto del botón de cancelación. Si se omite, usa la traducción de `form.cancel`.

#### Salidas

- **`submitted`** · `Record<string, unknown>`
    Emite los valores al pulsar enviar (solo si el formulario es válido).
    - **Devuelve:** `values` del formulario, ya validado.
- **`cancelled`** · `void`
    Se emite al pulsar cancelar.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`valueChanged`** · `Record<string, unknown>`
    Emite los valores en cada cambio (con antirrebote si `autosave`).
    - **Devuelve:** `values` actuales del formulario.

#### Tipos y esquemas

- **`SiremFormNode`** · _alias_
    Filas de celdas: encabezados `html` o campos (claves planas, admiten puntos).
    - **Definición:** `SiremFieldConfig | SiremGroupConfig | SiremTableConfig | SiremHtmlConfig`
- **`SiremFieldConfig`** · _interfaz_
    Tipo de control del formulario dinámico.
    - **Campos:**
        - `key` · `string`
        - `type` · `SiremFieldType`
        - `label?` · `string`
        - `placeholder?` · `string`
        - `hint?` · `string`
        - `span?` · `number` — Legado: columnas 1-12 (usar `column` en su lugar).
        - `column?` · `string[]` — Ancho estilo Lion: `["md-4"]`, `["md-6","lg-4"]`, `["md-12"]`…
        - `required?` · `boolean`
        - `isRequired?` · `boolean` — Alias Lion de `required`.
        - `disabled?` · `boolean`
        - `options?` · `SiremSelectOption[]` — Opciones estáticas (con `type: "text"` → autocompletado).
        - `strictOptions?` · `boolean` — Solo admite valores de la lista → se comporta como select.
        - `isStrict?` · `boolean` — Alias de `strictOptions`.
        - `multiple?` · `boolean` — Multi-selección con chips (`value` es un array).
        - `isMultiple?` · `boolean` — Alias de `multiple`.
        - `optionsEndpoint?` · `string` — URL GET que devuelve `{ objects: [...] }`.
        - `endpointOptions?` · `string` — Alias de `optionsEndpoint`.
        - `optionsParams?` · `Record<string, unknown>` — Query params del endpoint.
        - `optionsEndpointParams?` · `Record<string, unknown>` — Alias Lion: `optionsEndpointParams`.
        - `optionsMapper?` · `SiremOptionsMapper` — Convierte cada elemento remoto en `{ value, label }`.
        - `optionsResponsePath?` · `string | null` — Ruta por puntos hasta el array de opciones en la respuesta remota.
        - `optionsValuesParam?` · `string | null` — Query param para obtener labels de los valores actuales (defecto `'value'`).
        - `optionsValuesEndpoint?` · `string | null` — Endpoint opcional para labels de valores actuales.
        - `optionsValuesResponsePath?` · `string | null` — Ruta opcional de respuesta para labels de valores actuales.
        - `optionsPaginated?` · `boolean` — Activa la carga paginada al llegar al final de las opciones.
        - `optionsPageParam?` · `string` — Query param de página (defecto `$page`).
        - `optionsSizeParam?` · `string` — Query param de tamaño de página (defecto `$size`).
        - `optionsPageSize?` · `number` — Tamaño de página cuando `optionsPaginated` está activo.
        - `optionsPageStart?` · `number` — Primera página (1 por defecto).
        - `optionsSearchParam?` · `string | null` — Query param de búsqueda remota (p. ej. `'search'`).
        - `prefixIcon?` · `string` — Icono inicial (clase `fi fi-rr-user`).
        - `suffixIcon?` · `string` — Icono final (clase `fi fi-rr-eye`).
        - `rows?` · `number`
        - `min?` · `number | string`
        - `max?` · `number | string`
- **`SiremGroupConfig`** · _interfaz_
    HTML de la celda/encabezado (se sanitiza al renderizar).
    - **Campos:**
        - `type` · `'group'`
        - `key?` · `string`
        - `label?` · `string`
        - `description?` · `string`
        - `column?` · `string[]`
        - `children` · `SiremFormNode[]`
- **`SiremTableConfig`** · _interfaz_
    HTML de la celda/encabezado (se sanitiza al renderizar).
    - **Campos:**
        - `type` · `'table'`
        - `key` · `string`
        - `column?` · `string[]`
        - `tableChildren` · `SiremTableCell[][]` — Filas de celdas: encabezados `html` o campos (claves planas, admiten puntos).
- **`SiremHtmlConfig`** · _interfaz_
    Icono final (clase `fi fi-rr-eye`).
    - **Campos:**
        - `type` · `'html'`
        - `label` · `string` — HTML de la celda/encabezado (se sanitiza al renderizar).
- **`SiremFieldType`** · _unión_
    Tipo de control del formulario dinámico.
    - **Definición:** `'text' | 'number' | 'email' | 'password' | 'tel' | 'textarea' | 'select' | 'date' | 'switch' | 'checkbox' | 'radio' | 'image' | 'search'`
    - `text` — Texto libre. Es el valor por defecto.
    - `number` — Numérico.
    - `email` — Correo electrónico.
    - `password` — Contraseña.
    - `tel` — Teléfono.
    - `textarea` — Texto largo en varias líneas.
    - `select` — Lista estricta: solo admite un valor de `options`.
    - `date` — Fecha.
    - `switch` — Interruptor booleano.
    - `checkbox` — Casilla booleana.
    - `radio` — Opción única.
    - `image` — Subida de imagen.
    - `search` — Buscador con filtrado.
- **`SiremSelectOption`** · _interfaz_
    Opción de un desplegable: valor interno y texto visible.
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`
- **`SiremOptionsMapper`** · _alias_
    Convierte cada elemento de `objects` en una opción del listado.
    - **Definición:** `(item: unknown) => SiremSelectOption`
- **`SiremTableCell`** · _alias_
    Filas de celdas: encabezados `html` o campos (claves planas, admiten puntos).
    - **Definición:** `SiremFieldConfig | SiremHtmlConfig`

### `SiremEmptyState`

Selector: `sirem-empty-state` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/empty-state)

Estado vacío de listados (sin pacientes, sin resultados de filtro…).

#### Entradas

- **`title`** · `string`
    Titular del estado vacío. Si se omite, usa la traducción de `common.noResults`.
- **`description`** · `string` · _por defecto `''`_
    Texto de apoyo bajo el titular; puede quedar vacío.

### `SiremFiIcon`

Selector: `sirem-fi-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/fi-icon)

Wrapper de Flaticon UIcons (icon font)…

#### Entradas

- **`name`** · `string` · _obligatorio_
    Sufijo del icono sin el prefijo `fi-`. Ej: `rr-user`, `sr-book`, `brands-facebook`.
- **`size`** · `number` · _por defecto `20`_
    Tamaño en px (font-size del icon font).
- **`label`** · `string | null`
    Si se informa, el icono es decorativo→accesible (role="img").

### `SiremFieldGroup`

Selector: `sirem-field-group` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/field-group)

Grupo de campos con título (equivale a `lib-group-field-dynamic`): agrupa campos relacionados dentro de un formulario y los distribuye en la cuadrícula de 12 columnas mediante el `span` de cada campo (ver `sirem-dynamic-…

#### Entradas

- **`title`** · `string` · _por defecto `''`_
    Título del grupo de campos.
- **`description`** · `string` · _por defecto `''`_
    Texto de apoyo bajo el título.

### `SiremImageUpload`

Selector: `sirem-image-upload-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/image-upload)

Carga de imagen con vista previa (foto del paciente, logo, QR…). El valor es la imagen como data-URL lista para previsualizar/enviar.

#### Entradas

- **`value`** · `string | null`
    Imagen elegida (data URL o ruta), con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`placeholder`** · `string` · _por defecto `'Toca para subir una imagen'`_
    Texto del estado vacío de la zona de carga.
- **`hint`** · `string` · _por defecto `'PNG o JPG'`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`accept`** · `string` · _por defecto `'image/*'`_
    Tipos admitidos por el selector de archivos (`image/*`, `.png`…).
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.

### `SiremInput`

Selector: `sirem-input-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/input)

Campo de texto con autocompletado integrado (doble vía con `[(value)]`). - Sin `options`: input normal…

#### Entradas

- **`value`** · `string | number | (string | number)[] | null`
    Valor del campo (texto, número o array en multiselección), con enlace de dos vías.
- **`mask`** · `SiremMaskPattern | null`
    Máscara configurable para el campo (patrón string con tokens, RegExp o SiremMaskConfig).
- **`type`** · `SiremInputType` · _por defecto `'text'`_
    Tipo de control nativo: `text`, `number`, `email`, `password`, `tel` o `url`.
    - **Valores:**
      - `text` — Texto libre. Es el valor por defecto.
      - `number` — Numérico: usa `min`/`max` y el teclado numérico.
      - `email` — Correo: teclado y validación del navegador.
      - `password` — Contraseña: el texto se oculta.
      - `tel` — Teléfono: teclado numérico.
      - `url` — Dirección web con validación básica.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`placeholder`** · `string` · _por defecto `''`_
    Texto de ayuda que aparece mientras el campo está vacío.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.
- **`readonly`** · `boolean` · _por defecto `false`_
    Solo lectura: se puede enfocar y copiar, pero no editar.
- **`min`** · `number | null`
    Valor mínimo con `type="number"`.
- **`max`** · `number | null`
    Valor máximo con `type="number"`.
- **`options`** · `SiremSelectOption[]` · _por defecto `[]`_
    Opciones estáticas del autocompletado.
- **`optionsEndpoint`** · `string | null`
    URL GET que devuelve `{ objects: [...] }` (o un array directo).
- **`endpointOptions`** · `string | null`
    Alias de `optionsEndpoint`.
- **`optionsParams`** · `Record<string, unknown>`
    Query params del endpoint.
- **`optionsEndpointParams`** · `Record<string, unknown> | null`
    Alias de `optionsParams` (formato Lion: `optionsEndpointParams`).
- **`optionsResponsePath`** · `string | null`
    Ruta por puntos hasta el array dentro de la respuesta (p. ej. `"items"`, `"result.objects"`, `"data.items"`). Sin definir acepta un array directo o `{ objects: [...] }`.
- **`optionsMapper`** · `SiremOptionsMapper | null`
    Convierte cada elemento remoto en `{ value, label }`.
- **`optionsValuesParam`** · `string | null` · _por defecto `'value'`_
    Query param para consultar labels de los valores seleccionados actuales (único o múltiple). Por defecto `'value'`; `null` desactiva la consulta.
- **`optionsValuesEndpoint`** · `string | null`
    URL opcional para obtener los labels de los valores actuales. Si se omite se usa el mismo `optionsEndpoint`.
- **`optionsValuesResponsePath`** · `string | null`
    Ruta de respuesta para los labels de valores actuales; si se omite usa `optionsResponsePath` (acepta array o mapa `{ value: label }`).
- **`optionsPaginated`** · `boolean` · _por defecto `false`_
    Activa la carga de más páginas al llegar al final del listado.
- **`optionsPageParam`** · `string` · _por defecto `'$page'`_
    Query param de página (defecto `$page`).
- **`optionsSizeParam`** · `string` · _por defecto `'$size'`_
    Query param de tamaño de página (defecto `$size`).
- **`optionsPageSize`** · `number` · _por defecto `20`_
    Tamaño de página solicitado cuando `optionsPaginated` está activo.
- **`optionsPageStart`** · `number` · _por defecto `1`_
    Número de la primera página (1 por defecto; usa 0 para APIs base 0).
- **`optionsSearchParam`** · `string | null`
    Query param de búsqueda remota (p. ej. `'search'`). Si se define, al escribir se consulta de nuevo el endpoint con antirrebote y se reinicia la paginación. Si se omite, el filtrado es local.
- **`strictOptions`** · `boolean` · _por defecto `false`_
    Solo admite valores de la lista → se comporta como select.
- **`isStrict`** · `boolean` · _por defecto `false`_
    Alias de `strictOptions`.
- **`multiple`** · `boolean` · _por defecto `false`_
    Multi-selección con chips (`value` es un array).
- **`isMultiple`** · `boolean` · _por defecto `false`_
    Alias de `multiple`.
- **`prefixIcon`** · `string` · _por defecto `''`_
    Icono inicial (clase `fi fi-rr-user`). Reserva espacio a la izquierda.
- **`suffixIcon`** · `string` · _por defecto `''`_
    Icono final (clase `fi fi-rr-eye`). Reserva espacio a la derecha.

#### Tipos y esquemas

- **`SiremMaskPattern`** · _alias_
    Patrón de máscara: texto con tokens, RegExp o configuración avanzada.
    - **Definición:** `string | RegExp | SiremMaskConfig`
- **`SiremInputType`** · _unión_
    Tipo nativo del campo (atributo `type` del input HTML).
    - **Definición:** `'text' | 'number' | 'email' | 'password' | 'tel' | 'url'`
    - `text` — Texto libre. Es el valor por defecto.
    - `number` — Numérico: usa `min`/`max` y el teclado numérico.
    - `email` — Correo: teclado y validación del navegador.
    - `password` — Contraseña: el texto se oculta.
    - `tel` — Teléfono: teclado numérico.
    - `url` — Dirección web con validación básica.
- **`SiremSelectOption`** · _interfaz_
    Opción de un desplegable: valor interno y texto visible.
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`
- **`SiremOptionsMapper`** · _alias_
    Convierte cada elemento de `objects` en una opción del listado.
    - **Definición:** `(item: unknown) => SiremSelectOption`
- **`SiremMaskConfig`** · _interfaz_
    Configuración avanzada de la máscara para inputs.
    - **Campos:**
        - `pattern` · `string | RegExp` — Patrón de máscara con tokens (ej. '00/00/0000', '(000) 000-0000') o RegExp.
        - `tokens?` · `Record<string, RegExp>` — Mapa personalizado de tokens comodín a RegExp.
        - `unmask?` · `boolean` — Si es true, el valor sin caracteres fijos se sincroniza.

### `SiremInvoiceEditor`

Selector: `sirem-invoice-editor` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/invoice-editor)

Editor de factura de venta: cabecera (cliente, N°, fechas, notas), conceptos editables con IVA y descuento por línea y resumen de totales.

#### Entradas

- **`saveLabel`** · `string`
    Texto del botón Guardar. Si se omite, usa la traducción de `invoice.save`.
- **`cancelLabel`** · `string`
    Texto del botón Cancelar. Si se omite, usa la traducción de `invoice.cancel`.
- **`draft`** · `SiremInvoiceDraft` · _por defecto `siremEmptyInvoice()`_
    Estado editable de la factura (doble vía con `[(draft)]`).
- **`customers`** · `SiremInvoiceCustomer[]` · _por defecto `[]`_
    Clientes disponibles en el select de cabecera.
- **`nextNumber`** · `string` · _por defecto `''`_
    Correlativo sugerido cuando no hay número.
- **`taxRates`** · `number[]` · _por defecto `[0, 5, 19]`_
    Tarifas de IVA ofrecidas por línea.
- **`currency`** · `string` · _por defecto `'COP'`_
    Código ISO del formato monetario (`siremMoney`).
- **`status`** · `SiremInvoiceStatus` · _por defecto `'draft'`_
    Estado fiscal mostrado en la pastilla.
    - **Valores:**
      - `draft` — Borrador: aún editable.
      - `issued` — Emitida: deja de ser editable.
      - `void` — Anulada.
- **`loading`** · `boolean` · _por defecto `false`_
    Bloquea el botón Guardar mientras persiste.

#### Salidas

- **`saved`** · `SiremInvoiceDraft`
    Factura válida lista para persistir.
    - **Devuelve:**
      - `number` · `string` — Número de la factura.
      - `customerId` · `string | number | null` — Cliente elegido (`value` de `customers`).
      - `issueDate` · `string` — Fecha de emisión `yyyy-mm-dd`.
      - `dueDate` · `string` — Fecha de vencimiento `yyyy-mm-dd`.
      - `notes` · `string` — Notas libres del pie.
      - `lines` · `SiremInvoiceLine[]` — Líneas de la factura.
- **`cancelled`** · `void`
    Se descartan los cambios (el draft vuelve a vacío).
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremInvoiceDraft`** · _interfaz_
    Cabecera + conceptos de la factura (lo que edita y emite el componente).
    - **Campos:**
        - `number` · `string` — Número de la factura.
        - `customerId` · `string | number | null` — Cliente elegido (`value` de `customers`).
        - `issueDate` · `string` — Fecha de emisión `yyyy-mm-dd`.
        - `dueDate` · `string` — Fecha de vencimiento `yyyy-mm-dd`.
        - `notes` · `string` — Notas libres del pie.
        - `lines` · `SiremInvoiceLine[]` — Líneas de la factura.
- **`SiremInvoiceCustomer`** · _interfaz_
    Cliente / tercero que se factura. `value` es el id de tu dominio.
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`
        - `taxId?` · `string` — NIT / CC / razón social secundaria.
- **`SiremInvoiceStatus`** · _unión_
    Estado fiscal del documento.
    - **Definición:** `'draft' | 'issued' | 'void'`
    - `draft` — Borrador: aún editable.
    - `issued` — Emitida: deja de ser editable.
    - `void` — Anulada.
- **`SiremInvoiceLine`** · _interfaz_
    Concepto (línea) de la factura.
    - **Campos:**
        - `id` · `string` — Identificador de la línea.
        - `description` · `string` — Concepto facturado.
        - `quantity` · `number` — Cantidad.
        - `unitPrice` · `number` — Precio unitario antes de impuestos.
        - `discount` · `number` — Descuento por línea en porcentaje (0–100).
        - `taxRate` · `number` — Tarifa de IVA en porcentaje (0, 5, 19…).

### `SiremLangToggle`

Selector: `sirem-lang-toggle`

Selector compacto de idioma para cabeceras y barras de herramientas. Conmuta entre los idiomas disponibles (por defecto 'es' y 'en') o despliega las opciones según la configuración del servicio. Uso:

#### Entradas

- **`compact`** · `boolean` · _por defecto `false`_
    Sin documentacion.

### `SiremList`

Selector: `sirem-list` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/list)

Lista simple de filas (título + subtítulo + icono/avatar + badge). Alternativa ligera a la tabla para móviles y paneles. Uso:

#### Entradas

- **`items`** · `SiremListItem[]` · _obligatorio_
    Elementos a mostrar (título, subtítulo, icono, avatar…).
- **`dividers`** · `boolean` · _por defecto `true`_
    Separadores entre filas.
- **`emptyText`** · `string` · _por defecto `'Sin elementos.'`_
    Texto que se muestra cuando `items` está vacío.

#### Salidas

- **`itemPressed`** · `SiremListItem`
    Se emite con el elemento pulsado.
    - **Devuelve:**
      - `title` · `string` — Texto principal de la fila.
      - `subtitle?` · `string` — Línea secundaria bajo el título.
      - `meta?` · `string` — Texto a la derecha (hora, valor…).
      - `icon?` · `string` — Clase CSS del icono líder (p. ej. `fi fi-rr-user`).
      - `svg?` · `string` — SVG inline líder (duotone / streamline). Prioridad sobre `icon`.
      - `avatarName?` · `string` — Muestra avatar con estas iniciales en lugar de icono.
      - `avatarSrc?` · `string | null` — URL del avatar, usado junto a `avatarName`.
      - `badge?` · `string` — Texto del badge de la derecha.
      - `badgeTone?` · `SiremBadgeTone` — Color del badge (`neutral` si se omite).
      - `chevron?` · `boolean` — Muestra chevron › a la derecha.
      - `disabled?` · `boolean` — Atenúa la fila y bloquea la pulsación.
      - `value?` · `any` — Dato libre que se devuelve en `itemPressed`.

#### Tipos y esquemas

- **`SiremListItem`** · _interfaz_
    Fila de la lista.
    - **Campos:**
        - `title` · `string` — Texto principal de la fila.
        - `subtitle?` · `string` — Línea secundaria bajo el título.
        - `meta?` · `string` — Texto a la derecha (hora, valor…).
        - `icon?` · `string` — Clase CSS del icono líder (p. ej. `fi fi-rr-user`).
        - `svg?` · `string` — SVG inline líder (duotone / streamline). Prioridad sobre `icon`.
        - `avatarName?` · `string` — Muestra avatar con estas iniciales en lugar de icono.
        - `avatarSrc?` · `string | null` — URL del avatar, usado junto a `avatarName`.
        - `badge?` · `string` — Texto del badge de la derecha.
        - `badgeTone?` · `SiremBadgeTone` — Color del badge (`neutral` si se omite).
        - `chevron?` · `boolean` — Muestra chevron › a la derecha.
        - `disabled?` · `boolean` — Atenúa la fila y bloquea la pulsación.
        - `value?` · `any` — Dato libre que se devuelve en `itemPressed`.
- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.

### `SiremModal`

Selector: `sirem-modal` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/modal)

Diálogo modal genérico (CRUD sin recargar página: equivale a `ElementModalFormDynamicComponent`)…

#### Entradas

- **`open`** · `boolean` · _por defecto `false`_
    Estado abierto, con enlace de dos vías.
- **`title`** · `string` · _por defecto `''`_
    Título del diálogo y nombre accesible del panel.
- **`size`** · `SiremModalSize` · _por defecto `'md'`_
    Ancho máximo: `sm`, `md` (defecto), `lg` o `xl`.
    - **Valores:**
      - `sm` — 28 rem de ancho máximo. Confirmaciones.
      - `md` — 36 rem. Formularios cortos. Es el valor por defecto.
      - `lg` — 48 rem. Contenido amplio o tablas.
      - `xl` — 64 rem. Vistas muy densas.
- **`closeLabel`** · `string`
    Etiqueta accesible del botón cerrar. Si se omite, usa la traducción de `overlay.closeDialog`.
- **`persistent`** · `boolean` · _por defecto `false`_
    Si es true, el backdrop y Escape no lo cierran.
- **`backdropClose`** · `boolean` · _por defecto `true`_
    Cerrar al pulsar fuera del panel (el fondo). Independiente de `persistent`: con `false` el fondo no cierra pero Escape sigue funcionando, salvo que también sea `persistent`.
- **`actions`** · `SiremModalAction[]` · _por defecto `[]`_
    Botones del footer (admiten N acciones con variante, icono y loading).
- **`actionsAlign`** · `SiremModalActionsAlign` · _por defecto `'end'`_
    Alineación de los botones declarativos.
    - **Valores:**
      - `start` — Botones a la izquierda.
      - `center` — Botones centrados.
      - `end` — Botones a la derecha. Es el valor por defecto.
      - `stretch` — Botones repartidos a lo ancho del pie.

#### Salidas

- **`closed`** · `void`
    Se emite al cerrarse.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`actionPressed`** · `SiremModalAction`
    Se emite con el botón pulsado del footer declarativo.
    - **Devuelve:**
      - `label` · `string` — Texto del botón.
      - `variant?` · `SiremButtonVariant` — Variante visual (defecto `secondary`).
      - `size?` · `SiremButtonSize` — Tamaño (defecto `sm`).
      - `icon?` · `string` — Clase CSS del icono en `slot="icon"` (p. ej. `fi fi-rr-check`).
      - `disabled?` · `boolean` — Deshabilita el botón.
      - `loading?` · `boolean` — Muestra el estado de carga del botón.
      - `value?` · `any` — Dato libre que se devuelve en `actionPressed`.

#### Tipos y esquemas

- **`SiremModalSize`** · _unión_
    Ancho máximo del diálogo.
    - **Definición:** `'sm' | 'md' | 'lg' | 'xl'`
    - `sm` — 28 rem de ancho máximo. Confirmaciones.
    - `md` — 36 rem. Formularios cortos. Es el valor por defecto.
    - `lg` — 48 rem. Contenido amplio o tablas.
    - `xl` — 64 rem. Vistas muy densas.
- **`SiremModalAction`** · _interfaz_
    Botón del footer declarativo del modal.
    - **Campos:**
        - `label` · `string` — Texto del botón.
        - `variant?` · `SiremButtonVariant` — Variante visual (defecto `secondary`).
        - `size?` · `SiremButtonSize` — Tamaño (defecto `sm`).
        - `icon?` · `string` — Clase CSS del icono en `slot="icon"` (p. ej. `fi fi-rr-check`).
        - `disabled?` · `boolean` — Deshabilita el botón.
        - `loading?` · `boolean` — Muestra el estado de carga del botón.
        - `value?` · `any` — Dato libre que se devuelve en `actionPressed`.
- **`SiremModalActionsAlign`** · _unión_
    Alineación de los botones declarativos del pie del modal.
    - **Definición:** `'start' | 'center' | 'end' | 'stretch'`
    - `start` — Botones a la izquierda.
    - `center` — Botones centrados.
    - `end` — Botones a la derecha. Es el valor por defecto.
    - `stretch` — Botones repartidos a lo ancho del pie.
- **`SiremButtonVariant`** · _unión_
    Estilo visual del botón (semántica de color).
    - **Definición:** `'primary' | 'accent' | 'secondary' | 'success' | 'warning' | 'ghost' | 'danger'`
    - `primary` — Acción principal. Fondo de marca con el texto de contraste del tema.
    - `accent` — Acento de marca (lima). Acción destacada sin ser la principal.
    - `secondary` — Acción secundaria. Fondo de superficie con borde.
    - `success` — Confirmación o resultado correcto.
    - `warning` — Aviso o estado que requiere atención.
    - `ghost` — Sin fondo ni borde; solo al pasar el cursor cobra fondo.
    - `danger` — Acción destructiva o error.
- **`SiremButtonSize`** · _unión_
    Tamaño del botón; `md` iguala la altura de los campos.
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm` — Compacto, 2rem de alto. Para barras, cabeceras y tablas.
    - `md` — Base, 2.5rem. Igual de alto que los campos del formulario.
    - `lg` — Amplio, 3rem. Para acciones destacadas.

### `SiremMultiSelect`

Selector: `sirem-multi-select` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/multi-select)

Selector de opciones múltiples con buscador, grupos e iconos. Ideal para características, permisos y roles. Uso:

#### Entradas

- **`options`** · `SiremMultiSelectOption[]` · _obligatorio_
    Opciones seleccionables (valor, texto e icono opcional).
- **`value`** · `(string | number)[]` · _por defecto `[]`_
    Valores seleccionados (doble vía).
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`searchPlaceholder`** · `string`
    Texto de ejemplo del buscador interno.
- **`emptyText`** · `string`
    Mensaje cuando ninguna opción coincide con el filtro.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.
- **`selectAll`** · `boolean` · _por defecto `true`_
    Muestra el botón elegir/quitar todas.
- **`maxHeight`** · `number` · _por defecto `280`_
    Alto máximo de la lista con scroll.
- **`ungroupedTitle`** · `string` · _por defecto `''`_
    Título para el grupo sin grupo.

#### Tipos y esquemas

- **`SiremMultiSelectOption`** · _interfaz_
    Opción elegible (permiso, rol, característica…).
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`
        - `hint?` · `string`
        - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-eye`).
        - `svg?` · `string` — SVG inline (duotone / streamline). Prioridad sobre `icon`.
        - `group?` · `string` — Grupo al que pertenece (para agrupar y buscar).
        - `disabled?` · `boolean`

### `SiremNavbar`

Selector: `sirem-navbar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/navbar)

Barra de navegación con cuatro disposiciones: - `vertical`: lista apilada en panel (módulos, ajustes). - `horizontal`: fila superior con submenús desplegables. - `minibar`: riel solo-iconos con submenús flotantes…

#### Entradas

- **`items`** · `SiremNavItem[]` · _obligatorio_
    Árbol de navegación (iconos, hijos, permisos, separadores…).
- **`layout`** · `SiremNavbarLayout` · _por defecto `'vertical'`_
    Disposición: `vertical`, `horizontal`, `minibar` o `floating`.
    - **Valores:**
      - `vertical` — Rail lateral con los ítems en columna.
      - `horizontal` — Barra superior con los ítems en fila.
      - `minibar` — Rail estrecho: solo iconos, con tooltip.
      - `floating` — Pieza flotante separada de los bordes.
- **`permissions`** · `Set<string> | string[] | null`
    Permisos del usuario; oculta ítems con `permission` ausente.
- **`stickyAppearance`** · `'auto' | SiremStickyAppearance` · _por defecto `'auto'`_
    Aspecto **mientras la directiva `siremSticky` la mantiene fija**. `auto` (defecto) mantiene el de `appearance`; `elevated`, `glass` o `flat` cambian la piel al pegarse.
- **`appearance`** · `SiremStickyAppearance` · _por defecto `'default'`_
    Aspecto normal: `default`, `elevated`, `glass` o `flat`.
    - **Valores:**
      - `default` — El aspecto propio del componente.
      - `elevated` — Superficie con sombra: se despega del contenido.
      - `glass` — Superficie translúcida con desenfoque (efecto cristal).
      - `flat` — Sin fondo, borde ni sombra: se funde con la página.
- **`blur`** · `boolean` · _por defecto `false`_
    Fondo translúcido con desenfoque (ideal con `siremSticky`).
- **`submenu`** · `SiremSubmenuConfig`
    Gesto y colocación de los submenús, por franja de ancho de pantalla. - `[submenu]="{ trigger: 'hover' }"` → el mismo gesto en todas las franjas. - `[submenu]="{ breakpoint: 1024, desktop: { trigger: 'hover' }, mobile: { trigger: 'click' } }"` → hover por encima de 1024 px y click por debajo. Sin configurar: `hover` en escritorio, `click` en móvil y `breakpoint` 768.

#### Salidas

- **`itemPressed`** · `SiremNavItem`
    Se emite al pulsar un ítem.
    - **Devuelve:**
      - `label` · `string` — Texto del ítem.
      - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-users`).
      - `svg?` · `string` — SVG inline (duotone/streamline). Tiene prioridad sobre `icon`.
      - `route?` · `string | any[]` — Ruta de Angular a la que navega.
      - `href?` · `string` — Enlace externo (`href`); alternativa a `route` para URLs fuera de la app.
      - `img?` · `string` — Imagen redonda como icono (p. ej. logo); prioridad sobre `svg`/`icon`.
      - `badge?` · `string | number` — Texto o número del badge de la derecha.
      - `permission?` · `string` — Permiso requerido; se oculta si no está en `permissions`.
      - `tooltip?` · `string` — Texto del tooltip flotante al pasar el ratón con el sidebar colapsado (solo iconos). Por defecto usa `label`.
      - `children?` · `SiremNavItem[]` — Subítems; con hijos el ítem se vuelve desplegable.

#### Tipos y esquemas

- **`SiremNavItem`** · _interfaz_
    Ítem de navegación jerárquica del sidebar / navbar.
    - **Campos:**
        - `label` · `string` — Texto del ítem.
        - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-users`).
        - `svg?` · `string` — SVG inline (duotone/streamline). Tiene prioridad sobre `icon`.
        - `route?` · `string | any[]` — Ruta de Angular a la que navega.
        - `href?` · `string` — Enlace externo (`href`); alternativa a `route` para URLs fuera de la app.
        - `img?` · `string` — Imagen redonda como icono (p. ej. logo); prioridad sobre `svg`/`icon`.
        - `badge?` · `string | number` — Texto o número del badge de la derecha.
        - `permission?` · `string` — Permiso requerido; se oculta si no está en `permissions`.
        - `tooltip?` · `string` — Texto del tooltip flotante al pasar el ratón con el sidebar colapsado (solo iconos). Por defecto usa `label`.
        - `children?` · `SiremNavItem[]` — Subítems; con hijos el ítem se vuelve desplegable.
- **`SiremNavbarLayout`** · _unión_
    Disposición de la barra de navegación.
    - **Definición:** `'vertical' | 'horizontal' | 'minibar' | 'floating'`
    - `vertical` — Rail lateral con los ítems en columna.
    - `horizontal` — Barra superior con los ítems en fila.
    - `minibar` — Rail estrecho: solo iconos, con tooltip.
    - `floating` — Pieza flotante separada de los bordes.
- **`SiremStickyAppearance`** · _unión_
    Aspecto que puede adoptar una barra (topbar, navbar o page-header): - `default`: el aspecto propio del componente. - `elevated`: superficie + sombra, despegada del contenido. - `glass`: superficie translúcida con desenfoque (cristal). - `flat`: sin fondo, borde ni sombra; se funde con la página. Se usa en `appearance` (aspecto normal) y `stickyAppearance` (al quedar fija), de modo que una barra puede cambiar de piel al pegarse.
    - **Definición:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — El aspecto propio del componente.
    - `elevated` — Superficie con sombra: se despega del contenido.
    - `glass` — Superficie translúcida con desenfoque (efecto cristal).
    - `flat` — Sin fondo, borde ni sombra: se funde con la página.
- **`SiremSubmenuConfig`** · _interfaz_
    Configuración de los submenús de un componente de navegación. Cada ajuste se resuelve con esta prioridad: banda activa (`mobile`/`desktop`) → valor común → defecto.
    - **Campos:**
        - `breakpoint?` · `number` — Ancho en px que separa las bandas: `≤ breakpoint` es móvil. Defecto `768`.
        - `mobile?` · `SiremSubmenuBand` — Ajustes solo en pantallas estrechas (≤ `breakpoint`).
        - `desktop?` · `SiremSubmenuBand` — Ajustes solo en pantallas anchas (> `breakpoint`).
- **`SiremSubmenuBand`** · _interfaz_
    Ajustes del overlay de submenú para una franja de ancho concreto.
    - **Campos:**
        - `trigger?` · `SiremOverlayTriggerType` — Evento que abre el panel: `hover`, `click`, `dblclick`, `contextmenu`, `longpress` o `manual`.
        - `placement?` · `SiremOverlayPlacement` — Lado del ítem por el que sale el panel y su alineación (`bottom-start`, `right-start`…).
        - `offset?` · `number` — Separación en px entre el ítem y el panel.
        - `hoverDelayMs?` · `number` — Espera con el puntero encima antes de abrir (`hover`).
        - `hoverHideDelayMs?` · `number` — Espera tras salir del panel antes de cerrar (`hover`); da tiempo a llegar a él.
- **`SiremOverlayTriggerType`** · _unión_
    Evento que abre el overlay.
    - **Definición:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — Un clic. Es el valor por defecto y el mas habitual.
    - `dblclick` — Doble clic. Evita abrir el menu a la primera pulsacion.
    - `contextmenu` — Clic derecho. El panel sale bajo el puntero y el menu del navegador no aparece.
    - `longpress` — Mantener pulsado el tiempo de `siremOverlayLongPressMs`.
    - `hover` — El puntero entra y permanece `siremOverlayHoverDelayMs` sobre el elemento.
    - `manual` — Ignora los eventos del raton; solo responde a `[(open)]` desde codigo.
- **`SiremOverlayPlacement`** · _alias_
    Combinación de lado y alineación admitida.
    - **Definición:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _unión_
    Lado del disparador por el que sale el panel.
    - **Definición:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremOverlayViewport`

Selector: `sirem-overlay-viewport` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/overlay)

Configurador opcional de la capa de overlays. **No hace falta montarlo**: `[siremOverlay]` crea la capa por sí sola la primera vez que se usa, con estilos y `z-index` por defecto…

#### Entradas

- **`zIndex`** · `number` · _por defecto `1200`_
    z-index de la capa de overlays.

### `SiremPageHeader`

Selector: `sirem-page-header` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/page-header)

Cabecera estandarizada de listados (`lo-resource-set-list`): título + subtítulo descriptivo + acciones proyectadas.

#### Entradas

- **`title`** · `string` · _obligatorio_
    Título de la página.
- **`subtitle`** · `string` · _por defecto `''`_
    Línea de contexto bajo el título.
- **`appearance`** · `SiremStickyAppearance` · _por defecto `'default'`_
    Aspecto normal: `default` (transparente), `elevated`, `glass` o `flat`.
    - **Valores:**
      - `default` — El aspecto propio del componente.
      - `elevated` — Superficie con sombra: se despega del contenido.
      - `glass` — Superficie translúcida con desenfoque (efecto cristal).
      - `flat` — Sin fondo, borde ni sombra: se funde con la página.
- **`stickyAppearance`** · `'auto' | SiremStickyAppearance` · _por defecto `'elevated'`_
    Aspecto **mientras la directiva `siremSticky` la mantiene fija**. `auto` hereda `appearance`; por defecto `elevated`, para que el contenido no se vea detrás del título.

#### Tipos y esquemas

- **`SiremStickyAppearance`** · _unión_
    Aspecto que puede adoptar una barra (topbar, navbar o page-header): - `default`: el aspecto propio del componente. - `elevated`: superficie + sombra, despegada del contenido. - `glass`: superficie translúcida con desenfoque (cristal). - `flat`: sin fondo, borde ni sombra; se funde con la página. Se usa en `appearance` (aspecto normal) y `stickyAppearance` (al quedar fija), de modo que una barra puede cambiar de piel al pegarse.
    - **Definición:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — El aspecto propio del componente.
    - `elevated` — Superficie con sombra: se despega del contenido.
    - `glass` — Superficie translúcida con desenfoque (efecto cristal).
    - `flat` — Sin fondo, borde ni sombra: se funde con la página.

### `SiremPhone`

Selector: `sirem-phone-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/phone-field)

Campo de teléfono internacional con selector de país e indicativo. - Incluye los 245 países y territorios con su indicativo telefónico…

#### Entradas

- **`value`** · `string | null`
    Teléfono internacional en formato `+<indicativo><número>` (doble vía).
- **`country`** · `string | null`
    Código ISO del país seleccionado (doble vía). Si es `null` usa el predeterminado.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`placeholder`** · `string` · _por defecto `''`_
    Texto de ejemplo del número nacional.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.
- **`readonly`** · `boolean` · _por defecto `false`_
    Solo lectura: se puede enfocar y copiar, pero no editar ni cambiar de país.
- **`defaultDialCode`** · `string | number` · _por defecto `'57'`_
    Indicativo predeterminado (acepta `57`, `'+57'` o `57`). Se usa mientras `country` no tenga un país seleccionado explícitamente.
- **`defaultCountry`** · `string | null`
    País predeterminado (ISO 3166-1 alpha-2, p. ej. `CA`) para desempatar países que comparten indicativo. Tiene prioridad sobre `defaultDialCode`.
- **`searchPlaceholder`** · `string`
    Placeholder del buscador de países. Si se omite, usa i18n `form.phoneSearchCountry`.

### `SiremPopupCard`

Selector: `sirem-popup-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/popup-card)

Tarjeta flotante ligera para ventanas emergentes de mapa (telemetría GPS: velocidad, batería, última posición…)…

#### Entradas

- **`title`** · `string` · _por defecto `'Dispositivo'`_
    Identificador del dispositivo (p. ej. placa o IMEI corto).
- **`rows`** · `SiremPopupRow[]` · _por defecto `[]`_
    Filas `etiqueta → valor`, con tono de badge opcional.
- **`closable`** · `boolean` · _por defecto `true`_
    Muestra el botón de cerrar de la cabecera.

#### Salidas

- **`closed`** · `void`
    Se emite al pulsar cerrar.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremPopupRow`** · _interfaz_
    Fila de telemetría clave → valor (velocidad, batería…).
    - **Campos:**
        - `label` · `string`
        - `value` · `string`
        - `tone?` · `SiremBadgeTone`
- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.

### `SiremRadioGroup`

Selector: `sirem-radio-group-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/radio-group)

Grupo de opciones excluyentes (tipo de persona, régimen…).

#### Entradas

- **`value`** · `string | number | null`
    Opción seleccionada, con enlace de dos vías.
- **`options`** · `SiremSelectOption[]` · _por defecto `[]`_
    Opciones del grupo (valor y texto).
- **`label`** · `string` · _por defecto `''`_
    Título del grupo; se asocia al `fieldset` como leyenda.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el grupo.
- **`groupName`** · `string` · _por defecto `'sirem-radio'`_
    Nombre compartido por los radios para agruparlos en el DOM.
- **`orientation`** · `'horizontal' | 'vertical'` · _por defecto `'horizontal'`_
    `horizontal` (fila) o `vertical` (columna).
    - **Valores:**
      - `horizontal` — Opciones en fila. Es el valor por defecto.
      - `vertical` — Opciones en columna.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita todas las opciones.

#### Tipos y esquemas

- **`SiremSelectOption`** · _interfaz_
    Opción de un desplegable: valor interno y texto visible.
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`

### `SiremResize`

Selector: `sirem-resize` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/resize)

Contenedor redimensionable por puntero o teclado, con variantes propias y una variante `custom` totalmente personalizable.

#### Entradas

- **`sizeMode`** · `SiremResizeSizeMode` · _por defecto `'px'`_
    Modo de medida: `px` (píxeles con `width`/`height`) o `grid` (celdas con `columnSpan`/`rowSpan`).
    - **Valores:**
      - `px` — Redimensiona en píxeles usando `width`/`height` y los límites en px. Es el valor por defecto.
      - `grid` — Redimensiona en celdas de grid usando `columnSpan`/`rowSpan`; el host recibe `grid-column: span N` y `grid-row: span M`.
- **`axis`** · `SiremResizeAxis` · _por defecto `'both'`_
    Eje permitido: `both`, `x` (solo ancho/columnas) o `y` (solo alto/filas).
    - **Valores:**
      - `both` — Permite cambiar ancho/columnas y alto/filas. Es el valor por defecto.
      - `x` — Solo horizontal: ancho en modo px o columnas en modo grid.
      - `y` — Solo vertical: alto en modo px o filas en modo grid.
- **`width`** · `number | null`
    Ancho en px; `null` deja que lo determine el contenido/CSS. Admite `[(width)]`. Aplica en `sizeMode="px"`.
- **`height`** · `number | null`
    Alto en px; `null` deja que lo determine el contenido/CSS. Admite `[(height)]`. Aplica en `sizeMode="px"`.
- **`columnSpan`** · `number | null`
    Columnas de grid que ocupa; aplica en `sizeMode="grid"` y estiliza el host con `grid-column: span N`.
- **`rowSpan`** · `number | null`
    Filas de grid que ocupa; aplica en `sizeMode="grid"` y estiliza el host con `grid-row: span M`.
- **`variant`** · `SiremResizeVariant` · _por defecto `'card'`_
    Estilo visual del contenedor: `plain`, `outlined`, `card`, `soft`, `ghost` o `custom`.
    - **Valores:**
      - `plain` — Sin fondo ni borde; solo relleno interior.
      - `outlined` — Superficie con borde marcado, sin sombra.
      - `card` — Tarjeta con superficie, borde suave y sombra. Es el valor por defecto.
      - `soft` — Fondo gris suave sin borde.
      - `ghost` — Contenedor casi imperceptible: sin fondo, borde ni relleno; las asas se suavizan y aparece un contorno discontinuo al pasar el cursor o enfocar.
      - `custom` — Sin estilos propios: el consumidor define `containerClass`/`containerStyle`.
- **`activation`** · `SiremResizeActivation` · _por defecto `'selected'`_
    Cuándo mostrar los controles: `always`, `hover`, `selected` (solo seleccionado) o `click` (alias de `selected`).
    - **Valores:**
      - `always` — Los controles están siempre visibles.
      - `hover` — Los controles aparecen al pasar el cursor o enfocar.
      - `selected` — Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto.
      - `click` — Alias heredado de `selected`.
- **`active`** · `boolean` · _por defecto `false`_
    Estado activo (doble vía). En `activation="selected"`/`"click"`/`"always"` se alterna al pulsar el contenedor.
- **`selectionGroup`** · `string` · _por defecto `'default'`_
    Grupo de selección única: al activar otra instancia del mismo grupo se desactiva la anterior.
- **`handleVariant`** · `SiremResizeHandleVariant` · _por defecto `'pill'`_
    Estilo visual del asa: `dots`, `line`, `pill` o `custom`.
    - **Valores:**
      - `dots` — Puntos discretos sobre el borde o la esquina.
      - `line` — Barra fina (o diagonal en esquinas) para un acabado minimalista.
      - `pill` — Pastilla con fondo y borde en las esquinas y barra en los bordes. Es el valor por defecto.
      - `custom` — Asa personalizable con `handleTemplate`, `handleClass` o `handleStyle`.
- **`handles`** · `SiremResizeEdge[]` · _por defecto `['se']`_
    Bordes o esquinas que muestran asa (p. ej. `['se']` o `['e', 's', 'se']`).
- **`gridColumnWidth`** · `number` · _por defecto `220`_
    Ancho de una columna de grid en px para convertir el arrastre en columnas (`sizeMode="grid"`).
- **`gridRowHeight`** · `number` · _por defecto `140`_
    Alto de una fila de grid en px para convertir el arrastre en filas (`sizeMode="grid"`).
- **`gridGap`** · `number` · _por defecto `0`_
    Separación entre celdas del grid en px (`sizeMode="grid"`).
- **`minColumns`** · `number` · _por defecto `1`_
    Mínimo de columnas de grid que puede ocupar (`sizeMode="grid"`).
- **`maxColumns`** · `number | null`
    Máximo de columnas de grid que puede ocupar; `null` = sin máximo (`sizeMode="grid"`).
- **`minRows`** · `number` · _por defecto `1`_
    Mínimo de filas de grid que puede ocupar (`sizeMode="grid"`).
- **`maxRows`** · `number | null`
    Máximo de filas de grid que puede ocupar; `null` = sin máximo (`sizeMode="grid"`).
- **`minWidth`** · `number` · _por defecto `120`_
    Ancho mínimo en px (`sizeMode="px"`).
- **`minHeight`** · `number` · _por defecto `80`_
    Alto mínimo en px (`sizeMode="px"`).
- **`maxWidth`** · `number | null`
    Ancho máximo en px; `null` = sin máximo (`sizeMode="px"`).
- **`maxHeight`** · `number | null`
    Alto máximo en px; `null` = sin máximo (`sizeMode="px"`).
- **`aspectRatio`** · `number | null`
    Relación de aspecto width/height a mantener en `sizeMode="px"` (p. ej. `16 / 9`).
- **`grid`** · `number | null`
    Paso de ajuste a cuadrícula en px (`sizeMode="px"`); `null` = movimiento libre.
- **`step`** · `number` · _por defecto `8`_
    Incremento en px (o en celdas) al redimensionar con las flechas del teclado.
- **`disabled`** · `boolean` · _por defecto `false`_
    Desactiva el redimensionado.
- **`containerClass`** · `string` · _por defecto `''`_
    Clases CSS extra para el contenedor (útil con `variant="custom"`).
- **`containerStyle`** · `SiremResizeStyle | null`
    Estilos CSS extra para el contenedor (útil con `variant="custom"`).
- **`handleClass`** · `string` · _por defecto `''`_
    Clases CSS extra para cada asa (útil con `handleVariant="custom"`).
- **`handleStyle`** · `SiremResizeStyle | null`
    Estilos CSS extra para cada asa (útil con `handleVariant="custom"`).
- **`handleTemplate`** · `TemplateRef<SiremResizeHandleContext> | null`
    Plantilla personalizada para el contenido de cada asa.

#### Salidas

- **`resizeStart`** · `SiremResizeInfo`
    Se emite al empezar a redimensionar.
    - **Devuelve:**
      - `width` · `number | null` — Ancho actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `height` · `number | null` — Alto actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Columnas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `rowSpan` · `number | null` — Filas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `edge` · `SiremResizeEdge` — Borde o esquina que se está arrastrando.
- **`resizeMove`** · `SiremResizeInfo`
    Se emite en cada cambio de tamaño.
    - **Devuelve:**
      - `width` · `number | null` — Ancho actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `height` · `number | null` — Alto actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Columnas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `rowSpan` · `number | null` — Filas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `edge` · `SiremResizeEdge` — Borde o esquina que se está arrastrando.
- **`resizeEnd`** · `SiremResizeInfo`
    Se emite al terminar el redimensionado.
    - **Devuelve:**
      - `width` · `number | null` — Ancho actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `height` · `number | null` — Alto actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Columnas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `rowSpan` · `number | null` — Filas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
      - `edge` · `SiremResizeEdge` — Borde o esquina que se está arrastrando.

#### Tipos y esquemas

- **`SiremResizeSizeMode`** · _unión_
    Modo de medición del redimensionado: píxeles libres o celdas de grid (columnas/filas).
    - **Definición:** `'px' | 'grid'`
    - `px` — Redimensiona en píxeles usando `width`/`height` y los límites en px. Es el valor por defecto.
    - `grid` — Redimensiona en celdas de grid usando `columnSpan`/`rowSpan`; el host recibe `grid-column: span N` y `grid-row: span M`.
- **`SiremResizeAxis`** · _unión_
    Eje permitido al redimensionar: ambos, solo horizontal (ancho/columnas) o solo vertical (alto/filas).
    - **Definición:** `'both' | 'x' | 'y'`
    - `both` — Permite cambiar ancho/columnas y alto/filas. Es el valor por defecto.
    - `x` — Solo horizontal: ancho en modo px o columnas en modo grid.
    - `y` — Solo vertical: alto en modo px o filas en modo grid.
- **`SiremResizeVariant`** · _unión_
    Estilo visual del contenedor redimensionable.
    - **Definición:** `'plain' | 'outlined' | 'card' | 'soft' | 'ghost' | 'custom'`
    - `plain` — Sin fondo ni borde; solo relleno interior.
    - `outlined` — Superficie con borde marcado, sin sombra.
    - `card` — Tarjeta con superficie, borde suave y sombra. Es el valor por defecto.
    - `soft` — Fondo gris suave sin borde.
    - `ghost` — Contenedor casi imperceptible: sin fondo, borde ni relleno; las asas se suavizan y aparece un contorno discontinuo al pasar el cursor o enfocar.
    - `custom` — Sin estilos propios: el consumidor define `containerClass`/`containerStyle`.
- **`SiremResizeActivation`** · _unión_
    Cuándo mostrar los controles de redimensionado.
    - **Definición:** `'always' | 'hover' | 'selected' | 'click'`
    - `always` — Los controles están siempre visibles.
    - `hover` — Los controles aparecen al pasar el cursor o enfocar.
    - `selected` — Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto.
    - `click` — Alias heredado de `selected`.
- **`SiremResizeHandleVariant`** · _unión_
    Estilo visual del asa de redimensionado.
    - **Definición:** `'dots' | 'line' | 'pill' | 'custom'`
    - `dots` — Puntos discretos sobre el borde o la esquina.
    - `line` — Barra fina (o diagonal en esquinas) para un acabado minimalista.
    - `pill` — Pastilla con fondo y borde en las esquinas y barra en los bordes. Es el valor por defecto.
    - `custom` — Asa personalizable con `handleTemplate`, `handleClass` o `handleStyle`.
- **`SiremResizeEdge`** · _unión_
    Borde o esquina desde la que se puede redimensionar.
    - **Definición:** `'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'`
    - `n` — Borde superior.
    - `s` — Borde inferior.
    - `e` — Borde derecho.
    - `w` — Borde izquierdo.
    - `ne` — Esquina superior derecha.
    - `nw` — Esquina superior izquierda.
    - `se` — Esquina inferior derecha. Es la opción por defecto.
    - `sw` — Esquina inferior izquierda.
- **`SiremResizeStyle`** · _alias_
    Mapa de propiedades CSS para `containerStyle`/`handleStyle` (nombres kebab-case o camelCase).
    - **Definición:** `Record<string, string | number | null | undefined>`
- **`SiremResizeHandleContext`** · _interfaz_
    Contexto que recibe `handleTemplate` en cada asa. Se usa `let-edge` (equivale a `$implicit`) y opcionalmente `let-width`/`let-height`/`let-resizing`.
    - **Campos:**
        - `edge` · `SiremResizeEdge` — Borde o esquina del asa actual, alias explícito.
        - `width` · `number | null` — Ancho actual en px o `null`.
        - `height` · `number | null` — Alto actual en px o `null`.
        - `resizing` · `boolean` — `true` mientras esta asa se está arrastrando.
- **`SiremResizeInfo`** · _interfaz_
    Datos que acompañan a los eventos de redimensionado.
    - **Campos:**
        - `width` · `number | null` — Ancho actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
        - `height` · `number | null` — Alto actual en px, o `null` si sigue siendo automático (o si `sizeMode="grid"`).
        - `columnSpan` · `number | null` — Columnas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
        - `rowSpan` · `number | null` — Filas de grid ocupadas en `sizeMode="grid"`, o `null` en modo píxeles.
        - `edge` · `SiremResizeEdge` — Borde o esquina que se está arrastrando.

### `SiremRichText`

Selector: `sirem-rich-text` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/rich-text)

Editor de texto enriquecido liviano (contenteditable + barra de formato). Devuelve HTML en doble vía; sin dependencias externas. Uso:

#### Entradas

- **`value`** · `string` · _por defecto `''`_
    HTML del contenido (doble vía).
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el editor.
- **`placeholder`** · `string` · _por defecto `'Escribe aquí…'`_
    Texto de ayuda mientras el contenido está vacío.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el editor.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`minHeight`** · `number` · _por defecto `140`_
    Alto mínimo del área en px.

### `SiremSearchField`

Selector: `sirem-search-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/search-field)

Campo de búsqueda con lupa y botón limpiar (filtros de listados).

#### Entradas

- **`value`** · `string` · _por defecto `''`_
    Texto de búsqueda, con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta del buscador (a menudo solo accesible).
- **`placeholder`** · `string`
    Texto de ejemplo dentro del campo. Si se omite, usa la traducción de `common.search`.
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.

### `SiremSearchPalette`

Selector: `sirem-search-palette` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/search-palette)

Buscador global estilo paleta de comandos (`sirem-search-palette`). Se abre con `Ctrl+K` / `Cmd+K` desde cualquier vista. Admite: - Iconos y descripciones personalizadas por ítem…

#### Entradas

- **`items`** · `SiremPaletteItem[]` · _por defecto `[]`_
    Entradas buscables (título, sección, icono, ruta, descripción, sub-ítems).
- **`placeholder`** · `string`
    Texto de ejemplo del buscador. Si se omite, usa la traducción de `searchPalette.placeholder`.
- **`open`** · `boolean` · _por defecto `false`_
    Controla la visibilidad de la paleta, con enlace de dos vías.
- **`title`** · `string` · _por defecto `''`_
    Título opcional en la isla superior de título.
- **`badges`** · `SiremPaletteBadge[]` · _por defecto `[]`_
    Badges opcionales a mostrar.
- **`badgePosition`** · `SiremPaletteBadgePosition` · _por defecto `'above-input'`_
    Posición de los badges ('above-title' | 'above-input' | 'below-input').
- **`description`** · `string` · _por defecto `''`_
    Descripción opcional mostrada justo debajo del buscador.
- **`messages`** · `Array<string | SiremPaletteMessage>` · _por defecto `[]`_
    Mensajes o avisos opcionales bajo el buscador (texto simple o SiremPaletteMessage).
- **`closeOnSelect`** · `SiremPaletteCloseOnSelect` · _por defecto `true`_
    Controla si la paleta se cierra al elegir un ítem o sub-ítem (clic o Enter). `true` (defecto) cierra, `false` la mantiene abierta o una función `(item, subItem?) => boolean` decide según el contenido seleccionado.
- **`actionButton`** · `SiremPaletteActionButton | null`
    Botón de acción opcional junto al buscador. Si se omite o es `null` no se muestra. Configura `label`, `icon`, `variant`, `disabled`, etc.

#### Salidas

- **`selected`** · `SiremPaletteItem`
    Se emite con la entrada elegida.
    - **Devuelve:**
      - `label` · `string` — Texto principal del resultado.
      - `icon?` · `string` — Icono del resultado (clase de Flaticon UIcons, ej. 'fi fi-rr-user').
      - `description?` · `string` — Descripción detallada bajo el título.
      - `hint?` · `string` — Contexto secundario (ruta, tipo, sede…).
      - `group?` · `string` — Sección a la que pertenece el resultado.
      - `subItems?` · `SiremPaletteSubItem[]` — Sub-ítems o acciones secundarias asociadas al ítem.
      - `subItemsLayout?` · `SiremPaletteSubItemsLayout` — Disposición de los sub-ítems ('horizontal' por defecto o 'vertical'). En horizontal, las flechas ← y → navegan entre los sub-ítems del ítem activo.
      - `selectedSubItem?` · `SiremPaletteSubItem` — Sub-ítem seleccionado activamente al confirmar.
      - `data?` · `unknown` — Datos arbitrarios asociados al ítem.
- **`subItemSelected`** · `unknown`
    Se emite cuando se elige específicamente un sub-ítem.
- **`badgeActionPressed`** · `SiremPaletteBadgeActionEvent`
    Se emite al pulsar una acción asociada a un badge.
    - **Devuelve:**
      - `badge` · `SiremPaletteBadge` — Badge que contiene la acción.
      - `action` · `SiremPaletteBadgeAction` — Acción pulsada.
      - `actionIndex` · `number` — Índice de la acción dentro del badge.
      - `badgeIndex` · `number` — Índice del badge dentro de `badges`.
      - `event` · `MouseEvent` — Evento de clic original.
- **`actionPressed`** · `SiremPaletteActionEvent`
    Se emite al pulsar el botón de acción del buscador.
    - **Devuelve:**
      - `button` · `SiremPaletteActionButton` — Configuración del botón pulsado.
      - `query` · `string` — Texto actual del buscador.
      - `items` · `SiremPaletteItem[]` — Resultados filtrados visibles en el momento de la pulsación.
      - `event` · `MouseEvent` — Evento de clic original.
- **`keyAction`** · `unknown`
    Se emite cada vez que se presiona o suelta una tecla en el buscador, junto con el query actual.

#### Tipos y esquemas

- **`SiremPaletteItem`** · _interfaz_
    Resultado seleccionable de la paleta (paciente, factura, placa, acción…).
    - **Campos:**
        - `label` · `string` — Texto principal del resultado.
        - `icon?` · `string` — Icono del resultado (clase de Flaticon UIcons, ej. 'fi fi-rr-user').
        - `description?` · `string` — Descripción detallada bajo el título.
        - `hint?` · `string` — Contexto secundario (ruta, tipo, sede…).
        - `group?` · `string` — Sección a la que pertenece el resultado.
        - `subItems?` · `SiremPaletteSubItem[]` — Sub-ítems o acciones secundarias asociadas al ítem.
        - `subItemsLayout?` · `SiremPaletteSubItemsLayout` — Disposición de los sub-ítems ('horizontal' por defecto o 'vertical'). En horizontal, las flechas ← y → navegan entre los sub-ítems del ítem activo.
        - `selectedSubItem?` · `SiremPaletteSubItem` — Sub-ítem seleccionado activamente al confirmar.
        - `data?` · `unknown` — Datos arbitrarios asociados al ítem.
- **`SiremPaletteBadge`** · _interfaz_
    Configuración de badges para la paleta.
    - **Campos:**
        - `label` · `string` — Texto del badge.
        - `icon?` · `string` — Icono opcional.
        - `variant?` · `'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'accent'` — Variante o estilo del badge.
        - `data?` · `unknown` — Datos adicionales.
        - `actions?` · `SiremPaletteBadgeAction[]` — Botones de acción al lado del badge (se muestran como máximo 3).
- **`SiremPaletteBadgePosition`** · _unión_
    Disposición de los badges dentro de la paleta.
    - **Definición:** `'above-title' | 'above-input' | 'below-input'`
    - `above-title`
    - `above-input`
    - `below-input`
- **`SiremPaletteMessage`** · _interfaz_
    Mensaje o aviso mostrado debajo del buscador de la paleta.
    - **Campos:**
        - `text` · `string` — Texto del mensaje.
        - `variant?` · `'info' | 'success' | 'warning' | 'danger' | 'neutral'` — Tono visual.
        - `icon?` · `string` — Icono opcional (clase de Flaticon UIcons).
        - `data?` · `unknown` — Datos adicionales del mensaje.
- **`SiremPaletteCloseOnSelect`** · _alias_
    Regla de cierre al seleccionar: booleano global o función según el contenido.
    - **Definición:** `boolean | ((item: SiremPaletteItem, subItem?: SiremPaletteSubItem) => boolean)`
- **`SiremPaletteActionButton`** · _interfaz_
    Configuración del botón multipropósito junto al buscador de la paleta. Permite mostrarlo u ocultarlo (omitir `actionButton` o pasar `null`), cambiar su texto, icono, variante y estado deshabilitado. Al pulsarlo se emite `actionPressed` con el query actual y los resultados filtrados para que el consumidor decida si aplica filtros, busca, ejecuta una acción u otra.
    - **Campos:**
        - `label` · `string` — Texto visible del botón (y accesible si no se define `ariaLabel`).
        - `icon?` · `string` — Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-search').
        - `ariaLabel?` · `string` — Texto accesible/tooltip; si se omite usa `label`.
        - `iconOnly?` · `boolean` — Muestra solo el icono (si hay icono); el texto sigue disponible vía `label`/`ariaLabel`.
        - `variant?` · `SiremPaletteActionVariant` — Variante visual del botón ('secondary' por defecto).
        - `disabled?` · `boolean` — Deshabilita el botón: no recibe clics ni emite `actionPressed`.
        - `data?` · `unknown` — Datos adicionales asociados al botón.
- **`SiremPaletteSubItem`** · _interfaz_
    Sub-ítem o acción secundaria dentro de un resultado de la paleta.
    - **Campos:**
        - `id?` · `string | number` — Identificador único opcional.
        - `label` · `string` — Texto del sub-ítem.
        - `icon?` · `string` — Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-eye').
        - `description?` · `string` — Descripción secundaria o aclaratoria.
        - `hint?` · `string` — Contexto o badge adicional.
        - `data?` · `unknown` — Datos adicionales asociados.
- **`SiremPaletteSubItemsLayout`** · _unión_
    Disposición de los sub-ítems dentro del ítem.
    - **Definición:** `'horizontal' | 'vertical'`
    - `horizontal`
    - `vertical`
- **`SiremPaletteBadgeActionEvent`** · _interfaz_
    Evento emitido al pulsar una acción de un badge.
    - **Campos:**
        - `badge` · `SiremPaletteBadge` — Badge que contiene la acción.
        - `action` · `SiremPaletteBadgeAction` — Acción pulsada.
        - `actionIndex` · `number` — Índice de la acción dentro del badge.
        - `badgeIndex` · `number` — Índice del badge dentro de `badges`.
        - `event` · `MouseEvent` — Evento de clic original.
- **`SiremPaletteBadgeAction`** · _interfaz_
    Acción opcional adjunta a un badge de la paleta (máximo 3 por badge).
    - **Campos:**
        - `label` · `string` — Texto accesible/tooltip y visible si la acción no tiene `icon`.
        - `icon?` · `string` — Icono opcional (clase de Flaticon UIcons, ej. 'fi fi-rr-trash').
        - `data?` · `unknown` — Datos arbitrarios asociados a la acción.
        - `disabled?` · `boolean` — Deshabilita el botón de la acción.
- **`SiremPaletteActionEvent`** · _interfaz_
    Evento emitido al pulsar el botón de acción de la paleta.
    - **Campos:**
        - `button` · `SiremPaletteActionButton` — Configuración del botón pulsado.
        - `query` · `string` — Texto actual del buscador.
        - `items` · `SiremPaletteItem[]` — Resultados filtrados visibles en el momento de la pulsación.
        - `event` · `MouseEvent` — Evento de clic original.
- **`SiremPaletteActionVariant`** · _unión_
    Variante visual del botón de acción de la paleta.
    - **Definición:** `'primary' | 'secondary' | 'ghost'`
    - `primary`
    - `secondary`
    - `ghost`

### `SiremSegmented`

Selector: `sirem-segmented` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/segmented)

Control segmentado de pastillas (referencia Bento): un grupo de opciones excluyentes donde la activa se resalta con una ficha que **se desliza** hasta la opción elegida…

#### Entradas

- **`items`** · `SiremSegmentedItem[] | null`
    Opciones a mostrar. Con `null` (defecto) el control es el switch fijo **Tabla ⇄ Tarjetas** (`table` / `cards`).
- **`value`** · `string | null`
    Valor activo (doble vía).
- **`size`** · `SiremSegmentedSize` · _por defecto `'md'`_
    Alto del control: `sm`, `md` (defecto) o `lg`.
    - **Valores:**
      - `sm` — Compacto, texto de 0.75 rem. Para barras y tablas.
      - `md` — Base. Es el valor por defecto.
      - `lg` — Amplio, texto de 0.9375 rem y más aire.
- **`tone`** · `'default' | 'accent'` · _por defecto `'default'`_
    `accent` pinta la ficha activa con el acento lima.
    - **Valores:**
      - `default` — Ficha activa en tinta. Es el valor por defecto.
      - `accent` — Ficha activa con el acento lima.
- **`stretch`** · `boolean` · _por defecto `false`_
    Ocupa el 100 % del ancho, repartiendo las opciones.
- **`ariaLabel`** · `string | null`
    Nombre accesible del grupo de botones.

#### Tipos y esquemas

- **`SiremSegmentedItem`** · _interfaz_
    Opción del control segmentado.
    - **Campos:**
        - `value` · `string`
        - `label` · `string`
        - `icon?` · `string` — Clase CSS de icono opcional (p. ej. `fi fi-rr-grid`).
        - `hint?` · `string` — Texto pequeño bajo la etiqueta (p. ej. la fecha en un selector de día).
- **`SiremSegmentedSize`** · _unión_
    Texto pequeño bajo la etiqueta (p. ej. la fecha en un selector de día).
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm` — Compacto, texto de 0.75 rem. Para barras y tablas.
    - `md` — Base. Es el valor por defecto.
    - `lg` — Amplio, texto de 0.9375 rem y más aire.

### `SiremSelect`

Selector: `sirem-select-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/select)

Selector desplegable (especialidad, estado civil, tipo de documento…) sobre un `<select>` nativo…

#### Entradas

- **`value`** · `string | number | null`
    Valor seleccionado, con enlace de dos vías.
- **`options`** · `SiremSelectOption[]` · _por defecto `[]`_
    Opciones del desplegable (valor y texto).
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`placeholder`** · `string`
    Texto que se muestra mientras no hay selección. Si se omite, usa la traducción de `common.select`.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.

#### Tipos y esquemas

- **`SiremSelectOption`** · _interfaz_
    Opción de un desplegable: valor interno y texto visible.
    - **Campos:**
        - `value` · `string | number`
        - `label` · `string`

### `SiremSheet`

Selector: `sirem-sheet` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sheet)

Hoja inferior (bottom sheet) redimensionable con presets y pantalla completa.

#### Entradas

- **`open`** · `boolean` · _por defecto `false`_
    Estado abierto (doble vía).
- **`size`** · `SiremSheetSize` · _por defecto `'md'`_
    Altura predeterminada activa (doble vía).
    - **Valores:**
      - `sm` — 42 % del alto de la ventana.
      - `md` — 62 % del alto. Es el valor por defecto.
      - `lg` — 85 % del alto.
      - `full` — 100 % del alto: pantalla completa.
- **`title`** · `string | null`
    Título de la cabecera y nombre accesible del panel.
- **`subtitle`** · `string | null`
    Línea secundaria bajo el título.
- **`ariaLabel`** · `string | null` · _por defecto `'Panel'`_
    Nombre accesible cuando no hay `title`.
- **`closable`** · `boolean` · _por defecto `true`_
    Muestra el botón de cerrar.
- **`resizable`** · `boolean` · _por defecto `true`_
    Permite arrastrar el asidero para cambiar el alto.
- **`gestureResize`** · `boolean` · _por defecto `false`_
    Permite cambiar el alto con gestos verticales **dentro del contenido** (móvil y ratón). Arriba agranda hasta `full`; abajo encoge, y solo si el contenido está al principio (`scrollTop === 0`) para no robar el scroll. Desactivado por defecto: el contenido scrollea normal.
- **`maximizable`** · `boolean` · _por defecto `true`_
    Permite llegar a pantalla completa.
- **`minimizable`** · `boolean` · _por defecto `true`_
    Permite encoger. Con `false` el sheet vive siempre en `full` y no se muestran ni el asidero ni el botón de restaurar.
- **`backdropClose`** · `boolean` · _por defecto `true`_
    Cerrar al pulsar el fondo.
- **`closeOnEscape`** · `boolean` · _por defecto `true`_
    Cerrar con `Escape`.
- **`defaultSize`** · `SiremSheetSize` · _por defecto `'md'`_
    Tamaño al que vuelve «restaurar» si aún no se eligió otro.
    - **Valores:**
      - `sm` — 42 % del alto de la ventana.
      - `md` — 62 % del alto. Es el valor por defecto.
      - `lg` — 85 % del alto.
      - `full` — 100 % del alto: pantalla completa.
- **`maxWidth`** · `string` · _por defecto `'100%'`_
    Ancho máximo del panel (cualquier unidad CSS).

#### Salidas

- **`closed`** · `void`
    Se emite al cerrarse, antes de la animación de salida.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`resized`** · `SiremSheetSize`
    Se emite con el nuevo tamaño al cambiar el alto (asidero, gesto o botón).
    - **Valores:**
      - `sm` — 42 % del alto de la ventana.
      - `md` — 62 % del alto. Es el valor por defecto.
      - `lg` — 85 % del alto.
      - `full` — 100 % del alto: pantalla completa.

#### Tipos y esquemas

- **`SiremSheetSize`** · _unión_
    Alturas predeterminadas del sheet.
    - **Definición:** `'sm' | 'md' | 'lg' | 'full'`
    - `sm` — 42 % del alto de la ventana.
    - `md` — 62 % del alto. Es el valor por defecto.
    - `lg` — 85 % del alto.
    - `full` — 100 % del alto: pantalla completa.

### `SiremSidebar`

Selector: `sirem-sidebar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sidebar)

Menú lateral jerárquico, colapsable y responsivo…

#### Entradas

- **`items`** · `SiremNavItem[]` · _obligatorio_
    Árbol de navegación (iconos, hijos, permisos, separadores…).
- **`permissions`** · `Set<string> | string[] | null`
    Permisos del usuario; los ítems con `permission` ausente se ocultan.
- **`layout`** · `'vertical' | 'horizontal'` · _por defecto `'vertical'`_
    Disposición: lateral clásica u horizontal superior.
    - **Valores:**
      - `vertical` — Rail lateral con los ítems en columna.
      - `horizontal` — Barra superior con los ítems en fila.
- **`fixed`** · `boolean` · _por defecto `false`_
    Fija la barra al hacer scroll (`position: sticky`).
- **`pinned`** · `boolean` · _por defecto `false`_
    Mantiene el sidebar vertical fijo a pantalla completa en escritorio.
- **`centerNav`** · `boolean` · _por defecto `false`_
    Centra verticalmente los ítems de navegación cuando hay espacio.
- **`blur`** · `boolean` · _por defecto `false`_
    Fondo translúcido con desenfoque (ideal con `fixed`).
- **`floating`** · `boolean` · _por defecto `false`_
    Panel flotante: se separa de los bordes con margen y radio (dashboard).
- **`collapsed`** · `boolean` · _por defecto `false`_
    Colapso total (desktop): solo iconos. Ideal para mapas.
- **`mobileOpen`** · `boolean` · _por defecto `false`_
    Drawer en móvil.
- **`mobile`** · `boolean` · _por defecto `false`_
    Fuerza el modo móvil (drawer/riel off-canvas) aunque el viewport sea ancho; útil para vistas previas o previews embebidas. En pantallas estrechas (<768 px) el modo móvil ya se activa automáticamente.
- **`brand`** · `string` · _por defecto `'SIREM UI'`_
    Nombre de la marca en la cabecera del sidebar.
- **`submenu`** · `SiremSubmenuConfig`
    Gesto y colocación de los submenús, por franja de ancho de pantalla. - `[submenu]="{ trigger: 'hover' }"` → el mismo gesto en todas las franjas. - `[submenu]="{ breakpoint: 1024, desktop: { trigger: 'hover' }, mobile: { trigger: 'click' } }"` → hover por encima de 1024 px y click por debajo. Sin configurar: `hover` en escritorio, `click` en móvil y `breakpoint` 768.

#### Salidas

- **`itemPressed`** · `SiremNavItem`
    Se emite al pulsar un ítem (para rutas o telemetría).
    - **Devuelve:**
      - `label` · `string` — Texto del ítem.
      - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-users`).
      - `svg?` · `string` — SVG inline (duotone/streamline). Tiene prioridad sobre `icon`.
      - `route?` · `string | any[]` — Ruta de Angular a la que navega.
      - `href?` · `string` — Enlace externo (`href`); alternativa a `route` para URLs fuera de la app.
      - `img?` · `string` — Imagen redonda como icono (p. ej. logo); prioridad sobre `svg`/`icon`.
      - `badge?` · `string | number` — Texto o número del badge de la derecha.
      - `permission?` · `string` — Permiso requerido; se oculta si no está en `permissions`.
      - `tooltip?` · `string` — Texto del tooltip flotante al pasar el ratón con el sidebar colapsado (solo iconos). Por defecto usa `label`.
      - `children?` · `SiremNavItem[]` — Subítems; con hijos el ítem se vuelve desplegable.

#### Tipos y esquemas

- **`SiremNavItem`** · _interfaz_
    Ítem de navegación jerárquica del sidebar / navbar.
    - **Campos:**
        - `label` · `string` — Texto del ítem.
        - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-users`).
        - `svg?` · `string` — SVG inline (duotone/streamline). Tiene prioridad sobre `icon`.
        - `route?` · `string | any[]` — Ruta de Angular a la que navega.
        - `href?` · `string` — Enlace externo (`href`); alternativa a `route` para URLs fuera de la app.
        - `img?` · `string` — Imagen redonda como icono (p. ej. logo); prioridad sobre `svg`/`icon`.
        - `badge?` · `string | number` — Texto o número del badge de la derecha.
        - `permission?` · `string` — Permiso requerido; se oculta si no está en `permissions`.
        - `tooltip?` · `string` — Texto del tooltip flotante al pasar el ratón con el sidebar colapsado (solo iconos). Por defecto usa `label`.
        - `children?` · `SiremNavItem[]` — Subítems; con hijos el ítem se vuelve desplegable.
- **`SiremSubmenuConfig`** · _interfaz_
    Configuración de los submenús de un componente de navegación. Cada ajuste se resuelve con esta prioridad: banda activa (`mobile`/`desktop`) → valor común → defecto.
    - **Campos:**
        - `breakpoint?` · `number` — Ancho en px que separa las bandas: `≤ breakpoint` es móvil. Defecto `768`.
        - `mobile?` · `SiremSubmenuBand` — Ajustes solo en pantallas estrechas (≤ `breakpoint`).
        - `desktop?` · `SiremSubmenuBand` — Ajustes solo en pantallas anchas (> `breakpoint`).
- **`SiremSubmenuBand`** · _interfaz_
    Ajustes del overlay de submenú para una franja de ancho concreto.
    - **Campos:**
        - `trigger?` · `SiremOverlayTriggerType` — Evento que abre el panel: `hover`, `click`, `dblclick`, `contextmenu`, `longpress` o `manual`.
        - `placement?` · `SiremOverlayPlacement` — Lado del ítem por el que sale el panel y su alineación (`bottom-start`, `right-start`…).
        - `offset?` · `number` — Separación en px entre el ítem y el panel.
        - `hoverDelayMs?` · `number` — Espera con el puntero encima antes de abrir (`hover`).
        - `hoverHideDelayMs?` · `number` — Espera tras salir del panel antes de cerrar (`hover`); da tiempo a llegar a él.
- **`SiremOverlayTriggerType`** · _unión_
    Evento que abre el overlay.
    - **Definición:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — Un clic. Es el valor por defecto y el mas habitual.
    - `dblclick` — Doble clic. Evita abrir el menu a la primera pulsacion.
    - `contextmenu` — Clic derecho. El panel sale bajo el puntero y el menu del navegador no aparece.
    - `longpress` — Mantener pulsado el tiempo de `siremOverlayLongPressMs`.
    - `hover` — El puntero entra y permanece `siremOverlayHoverDelayMs` sobre el elemento.
    - `manual` — Ignora los eventos del raton; solo responde a `[(open)]` desde codigo.
- **`SiremOverlayPlacement`** · _alias_
    Combinación de lado y alineación admitida.
    - **Definición:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _unión_
    Lado del disparador por el que sale el panel.
    - **Definición:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremSkeleton`

Selector: `sirem-skeleton` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/skeleton)

Esqueleto de carga (`sirem-skeleton`) para sustituir contenido mientras llega de forma asíncrona. - `text`: varias líneas de texto (`lines`, por defecto 3; la última más corta)…

#### Entradas

- **`variant`** · `SiremSkeletonVariant` · _por defecto `'text'`_
    Forma del esqueleto: `text` (defecto), `title`, `rect`, `circle` o `card`.
- **`width`** · `string | null`
    Ancho CSS opcional (p. ej. `'100%'`, `'12rem'`, `'3rem'`).
- **`height`** · `string | null`
    Alto CSS opcional para `rect`, `circle` y `card`.
- **`lines`** · `number` · _por defecto `3`_
    Número de líneas para `text` y `card`.
- **`radius`** · `string | null`
    Radio CSS opcional; por defecto lo define cada variante.
- **`avatar`** · `boolean` · _por defecto `true`_
    Muestra el avatar circular en la variante `card`.
- **`animation`** · `SiremSkeletonAnimation` · _por defecto `'shimmer'`_
    Animación: `shimmer` (defecto), `pulse` u `none`.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta accesible; si se omite usa i18n `common.loading`.
- **`decorative`** · `boolean` · _por defecto `false`_
    Oculta la semántica de estado (para esqueletos decorativos agrupados).

#### Tipos y esquemas

- **`SiremSkeletonVariant`** · _unión_
    Forma del esqueleto de carga.
    - **Definición:** `'text' | 'title' | 'rect' | 'circle' | 'card'`
    - `text`
    - `title`
    - `rect`
    - `circle`
    - `card`
- **`SiremSkeletonAnimation`** · _unión_
    Animación del esqueleto.
    - **Definición:** `'shimmer' | 'pulse' | 'none'`
    - `shimmer`
    - `pulse`
    - `none`

### `SiremSortable`

Selector: `sirem-sortable` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sortable)

Lista, cuadrícula o tablero de elementos ordenables por arrastre o teclado.

#### Entradas

- **`layout`** · `SiremSortableLayout` · _por defecto `'list'`_
    Disposición: `list` (lista vertical), `grid` (cuadrícula), `custom` (grid libre + estilos por elemento) o `containers` (tablero con contenedores).
    - **Valores:**
      - `list` — Lista vertical de elementos.
      - `grid` — Cuadrícula configurable con `columns`, `gridTemplateColumns` o ancho mínimo automático.
      - `custom` — Grid y estilos totalmente libres: `gridTemplateRows`, `gridTemplateAreas`, `listStyle`, `itemClass` e `itemStyle`.
      - `containers` — Tablero con varios contenedores; admite arrastrar dentro y entre ellos.
- **`items`** · `T[]` · _por defecto `[]`_
    Elementos de la lista o cuadrícula; admite doble vía `[(items)]`.
- **`containers`** · `SiremSortableContainer<T>[]` · _por defecto `[]`_
    Contenedores del modo tablero (`layout="containers"`); admite doble vía `[(containers)]`.
- **`variant`** · `SiremSortableVariant` · _por defecto `'card'`_
    Estilo visual de cada elemento.
    - **Valores:**
      - `plain` — Sin fondo ni borde; solo un cambio de fondo al pasar el cursor.
      - `outlined` — Superficie con borde marcado, sin sombra.
      - `card` — Tarjeta con superficie, borde suave y sombra. Es el valor por defecto.
      - `soft` — Fondo gris suave sin borde. Es el valor por defecto de los contenedores.
- **`size`** · `SiremSortableSize` · _por defecto `'md'`_
    Tamaño de cada elemento: `sm`, `md` o `lg`.
    - **Valores:**
      - `sm` — Compacto, ideal para listas densas.
      - `md` — Tamaño base. Es el valor por defecto.
      - `lg` — Amplio, con más aire y texto más grande.
- **`containerVariant`** · `SiremSortableVariant` · _por defecto `'soft'`_
    Estilo visual de cada contenedor en modo `containers`.
    - **Valores:**
      - `plain` — Sin fondo ni borde; solo un cambio de fondo al pasar el cursor.
      - `outlined` — Superficie con borde marcado, sin sombra.
      - `card` — Tarjeta con superficie, borde suave y sombra. Es el valor por defecto.
      - `soft` — Fondo gris suave sin borde. Es el valor por defecto de los contenedores.
- **`containerItemLayout`** · `'list' | 'grid'` · _por defecto `'list'`_
    Disposición interna de los elementos de cada contenedor: `list` o `grid`.
    - **Valores:**
      - `list` — Los elementos del contenedor se apilan en vertical.
      - `grid` — Los elementos del contenedor se reparten en cuadrícula.
- **`columns`** · `number | null`
    Número fijo de columnas para la cuadrícula (lista/cuadrícula y contenedores).
- **`gridTemplateColumns`** · `string | null`
    `grid-template-columns` CSS propio para la cuadrícula de elementos (tiene prioridad sobre `columns`).
- **`gridTemplateRows`** · `string | null`
    `grid-template-rows` CSS propio (aplica en `layout="grid"` y `layout="custom"`).
- **`gridTemplateAreas`** · `string | null`
    `grid-template-areas` CSS propio: define zonas con nombre para organizar el grid a medida.
- **`gridAutoFlow`** · `string | null`
    `grid-auto-flow` CSS (`row`, `column`, `dense`, `row dense`, `column dense`…).
- **`gridAutoRows`** · `string | null`
    `grid-auto-rows` CSS para las filas generadas automáticamente.
- **`minItemWidth`** · `string` · _por defecto `'12rem'`_
    Ancho mínimo de cada elemento cuando se usa la cuadrícula automática.
- **`listClass`** · `string` · _por defecto `''`_
    Clases CSS extra para el contenedor de la lista/cuadrícula (`layout` distinto de `containers`).
- **`listStyle`** · `SiremSortableStyle | null`
    Estilos CSS extra para el contenedor de la lista/cuadrícula; permite cualquier layout (grid, flex, columnas…).
- **`itemClass`** · `SiremSortableItemClassFn<T>` · _por defecto `() => ''`_
    Función que devuelve clases CSS extra por elemento: `(item, index) => 'mi-clase'`.
- **`itemStyle`** · `SiremSortableItemStyleFn<T>` · _por defecto `() => null`_
    Función que devuelve estilos CSS extra por elemento: `(item, index) => ({ 'grid-area': 'hero' })`.
- **`containerColumns`** · `number | null`
    Columnas del tablero en modo `containers`.
- **`containerGridTemplateColumns`** · `string | null`
    `grid-template-columns` CSS propio para el tablero de contenedores.
- **`containerMinWidth`** · `string` · _por defecto `'17rem'`_
    Ancho mínimo de cada contenedor en modo `containers`.
- **`gap`** · `string` · _por defecto `'0.75rem'`_
    Separación entre elementos y contenedores (cualquier longitud CSS).
- **`showHandle`** · `boolean` · _por defecto `true`_
    Muestra el asa de arrastre integrada; si se oculta, usa toda la tarjeta o una asa propia con `siremSortableHandle`.
- **`handleOnly`** · `boolean` · _por defecto `false`_
    Permite iniciar el arrastre solo desde un asa (`siremSortableHandle`/`data-sirem-sortable-handle`).
- **`activation`** · `SiremSortableActivation` · _por defecto `'selected'`_
    Cuándo mostrar los controles: `always`, `hover`, `selected` (seleccionado), `click` (alias de `selected`) o `never` (nunca).
    - **Valores:**
      - `always` — Los controles están siempre visibles.
      - `hover` — Los controles aparecen al pasar el cursor o enfocar.
      - `selected` — Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto.
      - `click` — Alias heredado de `selected`.
      - `never` — Los controles nunca se muestran; se puede arrastrar toda la tarjeta o usar el teclado.
- **`activeKey`** · `unknown | null`
    Elemento seleccionado (clave de `trackBy` o índice); `null` = ninguno.
- **`selectionGroup`** · `string` · _por defecto `'default'`_
    Grupo de selección única: al activar otro elemento o componente del mismo grupo se desactiva el anterior.
- **`keyboard`** · `boolean` · _por defecto `true`_
    Habilita mover elementos con las flechas del teclado cuando tienen el foco.
- **`disabled`** · `boolean` · _por defecto `false`_
    Desactiva la reordenación (visual y por teclado).
- **`labelKey`** · `string | null`
    Clave del objeto que se usa como etiqueta por defecto cuando no se da `itemTemplate`.
- **`trackBy`** · `SiremSortableTrackFn<T>` · _por defecto `defaultTrack`_
    Función de seguimiento para `@for`; por defecto usa `item.id` o el índice.
- **`itemTemplate`** · `TemplateRef<SiremSortableItemContext<T>> | null`
    Plantilla personalizada para cada elemento; recibe `let-item`, `let-index` y `let-containerId`.
- **`containerHeaderTemplate`** · `TemplateRef<SiremSortableContainerHeaderContext<T>> | null`
    Plantilla personalizada para la cabecera de cada contenedor; recibe `let-container`, `let-index` y `let-count`.
- **`ariaLabel`** · `string` · _por defecto `'Elementos ordenables'`_
    Texto accesible del grupo o lista.
- **`emptyText`** · `string` · _por defecto `'Sin elementos.'`_
    Texto cuando la lista está vacía.
- **`containerEmptyText`** · `string` · _por defecto `'Arrastra elementos aquí.'`_
    Texto cuando un contenedor está vacío.

#### Salidas

- **`reordered`** · `SiremSortableMoveEvent<T>`
    Se emite después de reordenar en modo `list`, `grid` o `custom`.
- **`containerMoved`** · `SiremSortableContainerMoveEvent<T>`
    Se emite después de mover un elemento dentro o entre contenedores.

#### Tipos y esquemas

- **`SiremSortableLayout`** · _unión_
    Disposición del componente `sirem-sortable`.
    - **Definición:** `'list' | 'grid' | 'custom' | 'containers'`
    - `list` — Lista vertical de elementos.
    - `grid` — Cuadrícula configurable con `columns`, `gridTemplateColumns` o ancho mínimo automático.
    - `custom` — Grid y estilos totalmente libres: `gridTemplateRows`, `gridTemplateAreas`, `listStyle`, `itemClass` e `itemStyle`.
    - `containers` — Tablero con varios contenedores; admite arrastrar dentro y entre ellos.
- **`SiremSortableContainer`** · _interfaz_
    Contenedor de elementos para el modo `containers` (p. ej. una columna de tablero).
    - **Campos:**
        - `id` · `string` — Identificador único del contenedor.
        - `title?` · `string` — Título visible en la cabecera por defecto.
        - `description?` · `string` — Descripción corta opcional en la cabecera por defecto.
        - `items` · `T[]` — Elementos que contiene el contenedor.
- **`SiremSortableVariant`** · _unión_
    Estilo visual de cada elemento o contenedor ordenable.
    - **Definición:** `'plain' | 'outlined' | 'card' | 'soft'`
    - `plain` — Sin fondo ni borde; solo un cambio de fondo al pasar el cursor.
    - `outlined` — Superficie con borde marcado, sin sombra.
    - `card` — Tarjeta con superficie, borde suave y sombra. Es el valor por defecto.
    - `soft` — Fondo gris suave sin borde. Es el valor por defecto de los contenedores.
- **`SiremSortableSize`** · _unión_
    Tamaño (relleno y tipografía) de los elementos ordenables.
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm` — Compacto, ideal para listas densas.
    - `md` — Tamaño base. Es el valor por defecto.
    - `lg` — Amplio, con más aire y texto más grande.
- **`SiremSortableStyle`** · _alias_
    Mapa de propiedades CSS para `listStyle`/`itemStyle` (nombres kebab-case o camelCase).
    - **Definición:** `Record<string, string | number | null | undefined>`
- **`SiremSortableItemClassFn`** · _alias_
    Devuelve clases CSS extra para un elemento según sus datos y posición.
    - **Definición:** `(item: T, index: number) => string`
- **`SiremSortableItemStyleFn`** · _alias_
    Devuelve estilos CSS extra para un elemento según sus datos y posición. En `layout="custom"` permite asignar `grid-area`, `grid-column`, `grid-row`, etc.
    - **Definición:** `( item: T, index: number, ) => SiremSortableStyle | null`
- **`SiremSortableActivation`** · _unión_
    Cuándo mostrar los controles de ordenación.
    - **Definición:** `'always' | 'hover' | 'selected' | 'click' | 'never'`
    - `always` — Los controles están siempre visibles.
    - `hover` — Los controles aparecen al pasar el cursor o enfocar.
    - `selected` — Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto.
    - `click` — Alias heredado de `selected`.
    - `never` — Los controles nunca se muestran; se puede arrastrar toda la tarjeta o usar el teclado.
- **`SiremSortableTrackFn`** · _alias_
    Función de seguimiento para `@for`; por defecto usa `item.id` o el índice.
    - **Definición:** `(item: T, index: number) => unknown`
- **`SiremSortableItemContext`** · _interfaz_
    Contexto que recibe `itemTemplate` en cada elemento. Se usa `let-item` (equivale a `$implicit`) y opcionalmente `let-index`/`let-containerId`.
    - **Campos:**
        - `item` · `T` — El elemento actual, alias explícito.
        - `index` · `number` — Posición actual dentro de su lista o contenedor (base 0).
        - `containerId` · `string | null` — Id del contenedor en modo `containers`; `null` en una lista única.
- **`SiremSortableContainerHeaderContext`** · _interfaz_
    Contexto que recibe `containerHeaderTemplate` en modo `containers`. Se usa `let-container` (equivale a `$implicit`) y opcionalmente `let-index`/`let-count`.
    - **Campos:**
        - `container` · `SiremSortableContainer<T>` — El contenedor actual, alias explícito.
        - `index` · `number` — Posición del contenedor dentro del tablero (base 0).
        - `count` · `number` — Cantidad de elementos que contiene en este momento.
- **`SiremSortableMoveEvent`** · _interfaz_
    Evento `reordered` al soltar o mover un elemento con el teclado en modo lista/cuadrícula.
    - **Campos:**
        - `item` · `T` — Elemento que se movió.
        - `fromIndex` · `number` — Posición anterior (base 0).
        - `toIndex` · `number` — Posición nueva (base 0).
        - `items` · `T[]` — Arreglo completo ya ordenado.
- **`SiremSortableContainerMoveEvent`** · _interfaz_
    Evento `containerMoved` al mover un elemento dentro o entre contenedores.
    - **Campos:**
        - `item` · `T` — Elemento que se movió.
        - `fromContainerId` · `string` — Id del contenedor de origen.
        - `fromIndex` · `number` — Posición anterior dentro del contenedor de origen (base 0).
        - `toContainerId` · `string` — Id del contenedor de destino.
        - `toIndex` · `number` — Posición nueva dentro del contenedor de destino (base 0).
        - `containers` · `SiremSortableContainer<T>[]` — Estructura completa de contenedores ya actualizada.

### `SiremSparkline`

Selector: `sirem-sparkline` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sparkline)

Minigráfico sin ejes (sparkline) para KPIs dentro de una tarjeta. - `variant="bar"` (defecto): barras tipo píldora, ideal para el Bento. - `variant="line"`: polilínea suave, para tendencias…

#### Entradas

- **`data`** · `number[]` · _obligatorio_
    Serie de valores (positivos).
- **`variant`** · `SiremSparklineVariant` · _por defecto `'bar'`_
    Barras (defecto) o línea.
    - **Valores:**
      - `bar` — Barras verticales.
      - `line` — Línea con área rellena.
- **`tone`** · `SiremSparklineTone` · _por defecto `'neutral'`_
    Color del valor destacado.
    - **Valores:**
      - `neutral` — Neutro, sin color de marca.
      - `accent` — Acento de marca (lima).
      - `sage` — Verde salvia, para tendencias tranquilas.
      - `danger` — Rojo, para caídas o alertas.
- **`highlight`** · `number | null`
    Índice destacado; `null` los deja todos tenues.
- **`height`** · `number` · _por defecto `40`_
    Alto en px.
- **`label`** · `string | null`
    Etiqueta accesible; sin ella el gráfico es decorativo.

#### Tipos y esquemas

- **`SiremSparklineVariant`** · _unión_
    Forma de la minigráfica (área, línea o barras).
    - **Definición:** `'bar' | 'line'`
    - `bar` — Barras verticales.
    - `line` — Línea con área rellena.
- **`SiremSparklineTone`** · _unión_
    Color semántico de la minigráfica.
    - **Definición:** `'neutral' | 'accent' | 'sage' | 'danger'`
    - `neutral` — Neutro, sin color de marca.
    - `accent` — Acento de marca (lima).
    - `sage` — Verde salvia, para tendencias tranquilas.
    - `danger` — Rojo, para caídas o alertas.

### `SiremSpinner`

Selector: `sirem-spinner` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/spinner)

Indicador de carga (`sirem-spinner`) con variantes visuales y etiqueta opcional. - `variant`: `ring` (anillo giratorio, por defecto), `dots` (puntos que rebotan), `bars` (barras que laten) o `pulse` (punto pulsante)…

#### Entradas

- **`variant`** · `SiremSpinnerVariant` · _por defecto `'ring'`_
    Variante visual: `ring` (defecto), `dots`, `bars` o `pulse`.
- **`size`** · `SiremSpinnerSize` · _por defecto `'md'`_
    Tamaño: `sm`, `md` (defecto) o `lg`.
- **`tone`** · `SiremSpinnerTone` · _por defecto `'default'`_
    Tono de color del indicador.
- **`label`** · `string` · _por defecto `''`_
    Texto visible junto al indicador; si se omite solo se anuncia «Cargando…».

#### Tipos y esquemas

- **`SiremSpinnerVariant`** · _unión_
    Tipo de indicador de carga.
    - **Definición:** `'ring' | 'dots' | 'bars' | 'pulse'`
    - `ring`
    - `dots`
    - `bars`
    - `pulse`
- **`SiremSpinnerSize`** · _unión_
    Tamaño del indicador de carga.
    - **Definición:** `'sm' | 'md' | 'lg'`
    - `sm`
    - `md`
    - `lg`
- **`SiremSpinnerTone`** · _unión_
    Tono de color del indicador de carga.
    - **Definición:** `'default' | 'accent' | 'success' | 'warning' | 'danger'`
    - `default`
    - `accent`
    - `success`
    - `warning`
    - `danger`

### `SiremStatCard`

Selector: `sirem-stat-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/stat-card)

Tarjeta KPI (total pacientes, facturado del mes, cartera vencida…). - `variant="soft"` (defecto): tarjeta clara habitual. - `variant="tint"`: fondo pastel del tono `color` con icono en chip…

#### Entradas

- **`label`** · `string` · _obligatorio_
    Título de la métrica (p. ej. «Pacientes activos»).
- **`value`** · `string | number` · _obligatorio_
    Valor principal, ya formateado (`'1.248'`, `'98 %'`…).
- **`delta`** · `number | null`
    Variación porcentual; null la oculta.
- **`deltaLabel`** · `string` · _por defecto `'vs. periodo anterior'`_
    Texto que acompaña a la variación (`+12.4 % vs. periodo anterior`). Vacío deja solo el porcentaje.
- **`size`** · `'md' | 'sm'` · _por defecto `'md'`_
    `md` (defecto) o `sm`: compacta, para filas de KPIs.
    - **Valores:**
      - `md` — Tamaño base. Es el valor por defecto.
      - `sm` — Compacto, para filas de KPIs.
- **`variant`** · `SiremStatVariant` · _por defecto `'soft'`_
    `soft` (clara), `tint` (pastel) o `solid` (color pleno).
    - **Valores:**
      - `soft` — Tarjeta clara, blanco con borde. Valor por defecto.
      - `tint` — Fondo pastel del tono de `color`, con el icono en chip.
      - `solid` — Color pleno con texto blanco, para acentos fuertes.
- **`surface`** · `SiremSurface` · _por defecto `'solid'`_
    Superficie sólida (defecto) o translúcida.
    - **Valores:**
      - `solid` — Superficie opaca.
      - `glass` — Superficie translúcida con desenfoque.
- **`color`** · `'brand' | 'accent' | 'info' | 'success' | 'warning' | 'danger'` · _por defecto `'brand'`_
    Color para `variant="solid"` o `variant="tint"`.
    - **Valores:**
      - `brand` — Color de marca. Es el valor por defecto.
      - `accent` — Acento lima.
      - `info` — Informativo, tinte azul.
      - `success` — Éxito, verde salvia.
      - `warning` — Aviso, ámbar.
      - `danger` — Error, rojo.

### `SiremStreamlineIcon`

Selector: `sirem-streamline-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/streamline-icon)

Icono Streamline (SVG inline registrado por nombre). Diseñado para Streamline Ultimate Duotone: respeta las dos capas del SVG (relleno `opacity="0.2"` + forma sólida) y hereda `currentColor`…

#### Entradas

- **`name`** · `string | null`
    Nombre registrado vía `provideStreamlineIcons()`.
- **`svg`** · `string | null`
    SVG directo (tiene prioridad sobre `name`).
- **`size`** · `number` · _por defecto `24`_
    Lado del icono en px.
- **`label`** · `string | null`
    Nombre accesible; sin él el icono es decorativo (`aria-hidden`).

### `SiremSwitch`

Selector: `sirem-switch-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/switch)

Interruptor booleano (sincronización Xubio, estado activo…).

#### Entradas

- **`checked`** · `boolean` · _por defecto `false`_
    Estado activado, con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Texto del interruptor.
- **`description`** · `string` · _por defecto `''`_
    Línea secundaria bajo la etiqueta.
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el interruptor.

### `SiremTextarea`

Selector: `sirem-textarea-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/textarea)

Área de texto multilínea (observaciones, notas clínicas…).

#### Entradas

- **`value`** · `string | null`
    Texto del área, con enlace de dos vías.
- **`label`** · `string` · _por defecto `''`_
    Etiqueta visible sobre el control.
- **`placeholder`** · `string` · _por defecto `''`_
    Texto de ayuda que aparece mientras el campo está vacío.
- **`hint`** · `string` · _por defecto `''`_
    Nota de ayuda bajo el campo; la sustituye `error` cuando lo hay.
- **`error`** · `string` · _por defecto `''`_
    Mensaje de error. Con texto, el campo se marca en rojo y se anuncia.
- **`rows`** · `number` · _por defecto `3`_
    Número de líneas visibles (alto inicial).
- **`required`** · `boolean` · _por defecto `false`_
    Marca el campo como obligatorio (`aria-required` e indicador visual).
- **`disabled`** · `boolean` · _por defecto `false`_
    Deshabilita el control: no se puede enfocar ni editar.

### `SiremTimeline`

Selector: `sirem-timeline` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/timeline)

Línea de tiempo (`sirem-timeline`) para históricos, trazabilidad y pasos. Variantes: - `vertical` (defecto): línea vertical a la izquierda con puntos por tono…

#### Entradas

- **`items`** · `SiremTimelineItem[]` · _por defecto `[]`_
    Hitos a mostrar (título, descripción, hora, tono, icono y badge).
- **`variant`** · `SiremTimelineVariant` · _por defecto `'vertical'`_
    Variante visual: `vertical` (defecto), `alternating`, `horizontal`, `compact` o `cards`.
- **`ariaLabel`** · `string | null`
    Nombre accesible opcional de la lista de hitos.

#### Tipos y esquemas

- **`SiremTimelineItem`** · _interfaz_
    Un hito de la línea de tiempo.
    - **Campos:**
        - `title` · `string` — Título del hito.
        - `description?` · `string` — Descripción opcional bajo el título.
        - `time?` · `string` — Fecha u hora del hito (texto libre).
        - `tone?` · `SiremBadgeTone` — Semántica de color del punto y del badge.
        - `icon?` · `string` — Icono opcional dentro del punto (clase Flaticon UIcons, ej. `fi fi-rr-check`).
        - `badge?` · `string` — Texto de badge/estado opcional a la derecha del título.
        - `badgeTone?` · `SiremBadgeTone` — Semántica de color del badge; si se omite hereda `tone`.
- **`SiremTimelineVariant`** · _unión_
    Variante visual y disposición de la línea de tiempo.
    - **Definición:** `'vertical' | 'alternating' | 'horizontal' | 'compact' | 'cards'`
    - `vertical`
    - `alternating`
    - `horizontal`
    - `compact`
    - `cards`
- **`SiremBadgeTone`** · _unión_
    Semántica de color del badge.
    - **Definición:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — Sin semántica de color. Para etiquetas informativas.
    - `info` — Informativo, con tinte azul de marca.
    - `accent` — Acento de marca (lima). Destaca sin semántica de estado.
    - `success` — Correcto o confirmado.
    - `warning` — Pendiente o con atención.
    - `danger` — Error, vencido o bloqueado.

### `SiremTopbar`

Selector: `sirem-topbar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/topbar)

Barra superior: hamburguesa (móvil), workspace a la izquierda, buscador global (Ctrl+K), acciones especiales y pantalla completa. El menú de usuario se proyecta en `slot="user"`.

#### Entradas

- **`spaceLabel`** · `string` · _por defecto `'Mi espacio'`_
    Workspace o sede actual. Dispara `spacePressed` para abrir su selector.
- **`spaceAriaLabel`** · `string` · _por defecto `'workspace'`_
    Texto del workspace cuando no se muestra como botón (móvil).
- **`pageTitle`** · `string` · _por defecto `''`_
    Título de la página actual (chip al lado del workspace).
- **`pageSupTitle`** · `string` · _por defecto `''`_
    Subtítulo del chip de página (opcional, en versalitas).
- **`stickyAppearance`** · `'auto' | SiremTopbarAppearance` · _por defecto `'auto'`_
    Aspecto **mientras la directiva `siremSticky` la mantiene fija**. `auto` (defecto) mantiene el de `appearance`; `elevated`, `glass` o `flat` cambian la piel al pegarse.
- **`blur`** · `boolean` · _por defecto `false`_
    Fondo translúcido con desenfoque (ideal con `siremSticky`).
- **`transparent`** · `boolean` · _por defecto `false`_
    Fondo transparente: el shell de la app se ve a través de la barra. Se puede combinar con `blur` (queda transparente + `backdrop-filter`, el clásico header cristal) o con `floating`/`appearance="cards"`.
- **`shadowOnScroll`** · `boolean` · _por defecto `false`_
    Muestra la sombra al hacer scroll (`shadowOnScroll`): la barra gana elevación cuando el contenido pasa por debajo (útil con `siremSticky`).
- **`showSpace`** · `boolean` · _por defecto `true`_
    Muestra el botón de workspace/sucursal.
- **`floating`** · `boolean` · _por defecto `false`_
    Barra flotante: se separa de los bordes con margen y radio, con fondo transparente (se ve el shell; borde + blur dan legibilidad). El margen izquierdo lo puede fijar el shell con `--sirem-topbar-inset-left`.
- **`appearance`** · `SiremTopbarAppearance` · _por defecto `'default'`_
    Estética global: `default`, `cards`, `elevated`, `glass` o `flat`.
    - **Valores:**
      - `default` — Barra continua de lado a lado. Es el valor por defecto.
      - `cards` — Piezas flotantes: buscador y acciones como tarjetas.
      - `elevated` — Superficie con sombra: la barra se despega del contenido.
      - `glass` — Superficie translúcida con desenfoque (efecto cristal).
      - `flat` — Sin fondo, borde ni sombra: se funde con la página.
- **`searchAlign`** · `SiremTopbarSearchAlign` · _por defecto `'start'`_
    Alineación del buscador; `center` lo deja centrado en la barra.
    - **Valores:**
      - `start` — Alineado al inicio, junto al resto de elementos.
      - `center` — Centrado en la barra.
- **`searchPlaceholder`** · `string` · _por defecto `'Buscar pacientes, facturas, placas…'`_
    Texto atenuado del buscador.
- **`searchHighlight`** · `string` · _por defecto `''`_
    Parte del placeholder que se muestra en negrita.
- **`searchHint`** · `string` · _por defecto `'Ctrl K'`_
    Tecla sugerida; cadena vacía la oculta.
- **`showFullscreen`** · `boolean` · _por defecto `true`_
    Muestra el botón de pantalla completa.
- **`showMenu`** · `boolean` · _por defecto `true`_
    Muestra el botón de menú (hamburguesa) del modo responsive (< 768 px); en escritorio se oculta siempre por CSS. Ponlo en `false` si el menú móvil lo abre otro control del shell, para no dejar un botón sin acción.
- **`showSpaceDot`** · `boolean` · _por defecto `true`_
    Muestra el punto decorativo junto al workspace.
- **`showSpaceChevron`** · `boolean` · _por defecto `true`_
    Muestra la flecha del workspace (indica que abre un selector).

#### Salidas

- **`menuPressed`** · `void`
    Se emite al pulsar el botón de menú (abre el sidebar en móvil).
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`searchPressed`** · `void`
    Se emite al pulsar el buscador (abre la paleta de búsqueda).
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`spacePressed`** · `void`
    Se emite al pulsar el workspace (abre su selector).
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`fullscreenPressed`** · `void`
    Se emite al pulsar el botón de pantalla completa.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremTopbarAppearance`** · _alias_
    Estética global de la barra (incluye los aspectos de `sticky`).
    - **Definición:** `'cards' | SiremStickyAppearance`
- **`SiremTopbarSearchAlign`** · _unión_
    Cómo se alinea el buscador dentro de la barra.
    - **Definición:** `'start' | 'center'`
    - `start` — Alineado al inicio, junto al resto de elementos.
    - `center` — Centrado en la barra.
- **`SiremStickyAppearance`** · _unión_
    Aspecto que puede adoptar una barra (topbar, navbar o page-header): - `default`: el aspecto propio del componente. - `elevated`: superficie + sombra, despegada del contenido. - `glass`: superficie translúcida con desenfoque (cristal). - `flat`: sin fondo, borde ni sombra; se funde con la página. Se usa en `appearance` (aspecto normal) y `stickyAppearance` (al quedar fija), de modo que una barra puede cambiar de piel al pegarse.
    - **Definición:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — El aspecto propio del componente.
    - `elevated` — Superficie con sombra: se despega del contenido.
    - `glass` — Superficie translúcida con desenfoque (efecto cristal).
    - `flat` — Sin fondo, borde ni sombra: se funde con la página.

### `SiremUserMenu`

Selector: `sirem-user-menu` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/user-menu)

Menú desplegable del perfil (datos del usuario + acciones). Las acciones pueden declararse con `groups` (agrupadas y con iconos) o proyectarse libremente; cualquier clic dentro del panel lo cierra. Uso:

#### Entradas

- **`userName`** · `string` · _obligatorio_
    Nombre del usuario; origen de las iniciales del avatar.
- **`userDetail`** · `string` · _por defecto `''`_
    Línea secundaria bajo el nombre (cargo, sede…).
- **`avatarSrc`** · `string | null`
    URL de la foto de perfil; si falta, se usan las iniciales.
- **`avatarBg`** · `string` · _por defecto `''`_
    Color de fondo de las iniciales (opcional; usa el primario por defecto).
- **`avatarText`** · `string` · _por defecto `''`_
    Texto forzado del avatar (p. ej. iniciales `JP` de un nombre corto); si está vacío se derivan de `userName`.
- **`groups`** · `SiremUserMenuGroup[]` · _por defecto `[]`_
    Grupos de acciones con iconos (alternativa a proyectar contenido).

#### Salidas

- **`actionPressed`** · `SiremUserMenuAction`
    Se emite con la acción elegida del menú.
    - **Devuelve:**
      - `label` · `string` — Texto de la acción.
      - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-user`).
      - `svg?` · `string` — SVG inline (duotone / streamline). Tiene prioridad sobre `icon`.
      - `danger?` · `boolean` — Marca la acción como peligrosa (p. ej. cerrar sesión).
      - `disabled?` · `boolean` — Deshabilita la acción.
      - `value?` · `any` — Dato libre que se devuelve en `actionPressed`.

#### Tipos y esquemas

- **`SiremUserMenuGroup`** · _interfaz_
    Grupo opcional de acciones (con título y separador automático).
    - **Campos:**
        - `title?` · `string`
        - `actions` · `SiremUserMenuAction[]`
- **`SiremUserMenuAction`** · _interfaz_
    Acción del menú de usuario.
    - **Campos:**
        - `label` · `string` — Texto de la acción.
        - `icon?` · `string` — Clase CSS del icono (p. ej. `fi fi-rr-user`).
        - `svg?` · `string` — SVG inline (duotone / streamline). Tiene prioridad sobre `icon`.
        - `danger?` · `boolean` — Marca la acción como peligrosa (p. ej. cerrar sesión).
        - `disabled?` · `boolean` — Deshabilita la acción.
        - `value?` · `any` — Dato libre que se devuelve en `actionPressed`.

## Directivas

Directivas standalone que se aplican a elementos existentes.

### `SiremAutofocusDirective`

Selector: `[siremAutofocus]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/autofocus)

Enfoca el elemento anfitrión al aparecer en vista. Uso:

#### Entradas

- **`siremAutofocus`** · `boolean` · _por defecto `true`_
    Activa/desactiva el autofocus (defecto true).
- **`siremAutofocusDelay`** · `number` · _por defecto `0`_
    Retraso en ms antes de enfocar (defecto 0).

### `SiremClickOutsideDirective`

Selector: `[siremClickOutside]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/click-outside)

Emite cuando el usuario pulsa fuera del elemento anfitrión. Ideal para cerrar menús, paletas y desplegables. Uso:

#### Salidas

- **`siremClickOutside`** · `PointerEvent`
    Se emite con el `PointerEvent` cuando se pulsa fuera del anfitrión.
    - **Devuelve:** Evento nativo del puntero.

### `SiremMaskDirective`

Selector: `input[siremMask]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/mask)

Directiva de máscara para campos de texto `<input>` (`siremMask`). Admite máscaras estructuradas con tokens comodín (`00/00/0000`, `(000) 000-0000`) o expresiones regulares (`/^[0-9]*$/`).

#### Entradas

- **`siremMask`** · `SiremMaskPattern | null`
    Patrón de máscara (string con tokens, RegExp o configuración).
- **`siremMaskUnmask`** · `boolean` · _por defecto `false`_
    Emite el valor limpio sin caracteres separadores fijos.
- **`siremMaskTokens`** · `Record<string, RegExp>`
    Mapa de tokens adicionales o de reemplazo.

#### Salidas

- **`maskedChange`** · `string`
    Emite el valor con formato de máscara aplicado.
- **`rawChange`** · `string`
    Emite el valor crudo/limpio sin caracteres literales de máscara.

#### Tipos y esquemas

- **`SiremMaskPattern`** · _alias_
    Patrón de máscara: texto con tokens, RegExp o configuración avanzada.
    - **Definición:** `string | RegExp | SiremMaskConfig`
- **`SiremMaskConfig`** · _interfaz_
    Configuración avanzada de la máscara para inputs.
    - **Campos:**
        - `pattern` · `string | RegExp` — Patrón de máscara con tokens (ej. '00/00/0000', '(000) 000-0000') o RegExp.
        - `tokens?` · `Record<string, RegExp>` — Mapa personalizado de tokens comodín a RegExp.
        - `unmask?` · `boolean` — Si es true, el valor sin caracteres fijos se sincroniza.

### `SiremNumbersOnlyDirective`

Selector: `input[siremNumbersOnly]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/numbers-only)

Restringe un `<input>` a dígitos (opcionalmente un decimal). Útil para documentos, teléfonos y valores numéricos. Uso:

#### Entradas

- **`siremNumbersAllowDecimal`** · `boolean` · _por defecto `false`_
    Permite un punto decimal (defecto false).

### `SiremOverlayTrigger`

Selector: `[siremOverlay]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/overlay)

Abre un overlay (menú contextual, lista de opciones, ficha de detalle, sub-elementos de un sidebar o navbar) en una **capa superior**, de forma que ningún `overflow: hidden` de un ancestro lo recorte.

#### Entradas

- **`siremOverlay`** · `TemplateRef<unknown> | null`
    Plantilla con el contenido del panel. `null` desactiva la directiva.
- **`siremOverlayData`** · `unknown`
    Contexto que recibe la plantilla al instanciarse.
- **`siremOverlayTrigger`** · `SiremOverlayTriggerType` · _por defecto `'click'`_
    Evento que abre el panel.
    - **Valores:**
      - `click` — Un clic. Es el valor por defecto y el mas habitual.
      - `dblclick` — Doble clic. Evita abrir el menu a la primera pulsacion.
      - `contextmenu` — Clic derecho. El panel sale bajo el puntero y el menu del navegador no aparece.
      - `longpress` — Mantener pulsado el tiempo de `siremOverlayLongPressMs`.
      - `hover` — El puntero entra y permanece `siremOverlayHoverDelayMs` sobre el elemento.
      - `manual` — Ignora los eventos del raton; solo responde a `[(open)]` desde codigo.
- **`siremOverlayPlacement`** · `SiremOverlayPlacement` · _por defecto `'bottom-start'`_
    Lado y alineación deseada.
    - **Valores:**
      - `top` — Encima del disparador, centrado.
      - `top-start` — Encima, alineado a su inicio.
      - `top-end` — Encima, alineado a su final.
      - `bottom` — Debajo del disparador, centrado.
      - `bottom-start` — Debajo, alineado a su inicio. Valor por defecto.
      - `bottom-end` — Debajo, alineado a su final.
      - `left` — A la izquierda, centrado verticalmente.
      - `right` — A la derecha, centrado verticalmente.
      - `inline-start` — Al inicio de la línea: izquierda en LTR, derecha en RTL.
      - `inline-end` — Al final de la línea: derecha en LTR, izquierda en RTL.
- **`siremOverlayOffset`** · `number` · _por defecto `8`_
    Separación en px respecto al disparador.
- **`siremOverlayViewportPadding`** · `number` · _por defecto `8`_
    Margen que el panel deja siempre contra los bordes del viewport.
- **`siremOverlayLongPressMs`** · `number` · _por defecto `500`_
    Milisegundos que hay que mantener pulsado (`longpress`).
- **`siremOverlayHoverDelayMs`** · `number` · _por defecto `250`_
    Espera con el puntero encima antes de abrir (`hover`).
- **`siremOverlayHoverHideDelayMs`** · `number` · _por defecto `200`_
    Espera tras salir el puntero del disparador antes de cerrar (`hover`). Da tiempo a entrar en el panel, que vive fuera del elemento.
- **`siremOverlayClickDelayMs`** · `number` · _por defecto `0`_
    Retardo antes de abrir con `click`; util como antirrebote. `0` abre ya.
- **`siremOverlayFlip`** · `boolean` · _por defecto `true`_
    Voltea al lado opuesto cuando el preferido no cabe.
- **`siremOverlayShift`** · `boolean` · _por defecto `true`_
    Desplaza en el eje cruzado para no invadir el borde opuesto.
- **`siremOverlayMatchTriggerWidth`** · `boolean` · _por defecto `false`_
    Iguala el ancho del panel al del disparador (combos y selectores).
- **`siremOverlayCloseOnOutsideClick`** · `boolean` · _por defecto `true`_
    Cierra al pulsar fuera del panel.
- **`siremOverlayCloseOnEscape`** · `boolean` · _por defecto `true`_
    Cierra con la tecla Escape.
- **`siremOverlayRepositionOnScroll`** · `boolean` · _por defecto `true`_
    Reposiciona al hacer scroll o redimensionar; con `false`, se cierra.
- **`siremOverlayLockScroll`** · `boolean` · _por defecto `false`_
    Bloquea el desplazamiento global de la página mientras el panel esté abierto.
- **`siremOverlayMaxHeight`** · `number | null, unknown`
    Altura máxima preferida del panel en px (se acotará si no cabe).
- **`siremOverlayPreventOverlap`** · `boolean` · _por defecto `true`_
    Impide que el overlay invada o se monte encima de la caja del disparador.
- **`open`** · `boolean` · _por defecto `false`_
    Estado de apertura, controlable con dos vías.

#### Salidas

- **`opened`** · `void`
    Se emite cuando el panel se abre.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.
- **`closed`** · `void`
    Se emite cuando el panel se cierra.
    - **Devuelve:** No emite datos: el evento no lleva carga útil.

#### Tipos y esquemas

- **`SiremOverlayTriggerType`** · _unión_
    Evento que abre el overlay.
    - **Definición:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — Un clic. Es el valor por defecto y el mas habitual.
    - `dblclick` — Doble clic. Evita abrir el menu a la primera pulsacion.
    - `contextmenu` — Clic derecho. El panel sale bajo el puntero y el menu del navegador no aparece.
    - `longpress` — Mantener pulsado el tiempo de `siremOverlayLongPressMs`.
    - `hover` — El puntero entra y permanece `siremOverlayHoverDelayMs` sobre el elemento.
    - `manual` — Ignora los eventos del raton; solo responde a `[(open)]` desde codigo.
- **`SiremOverlayPlacement`** · _alias_
    Combinación de lado y alineación admitida.
    - **Definición:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _unión_
    Lado del disparador por el que sale el panel.
    - **Definición:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremSticky`

Selector: `[siremSticky]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sticky)

Convierte cualquier elemento o componente en **sticky** (`position: sticky`), de forma abierta o acotada a un límite…

#### Entradas

- **`siremSticky`** · `boolean` · _por defecto `true`_
    Activa la fijación (`position: sticky`).
- **`siremStickyOffset`** · `number` · _por defecto `0`_
    Separación con el borde superior del contenedor de scroll, en px.
- **`siremStickyLimit`** · `number | null, unknown`
    Recorrido máximo fijo, en px, antes de soltarse. `null` (defecto) = sin límite. Ejemplo: `[siremStickyLimit]="160"`.
- **`siremStickyBoundary`** · `SiremStickyBoundary | null`
    Elemento cuyo **borde inferior** limita la fijación: la pieza se despega hasta él y después lo acompaña. Admite elemento, `ElementRef` o selector CSS (`'#fin'`). `null` (defecto) = sin límite por componente.
- **`siremStickyZIndex`** · `number` · _por defecto `30`_
    `z-index` mientras está fija.

#### Salidas

- **`siremStickyChange`** · `boolean`
    Se emite al fijarse (`true`) y al soltarse (`false`).

#### Tipos y esquemas

- **`SiremStickyBoundary`** · _alias_
    Elemento que limita la fijación (o selector CSS que lo resuelve).
    - **Definición:** `HTMLElement | ElementRef<HTMLElement> | string`

### `SiremTooltipDirective`

Selector: `[siremTooltip]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/tooltip)

Tooltip oscuro flotante con flecha (referencia Bento). Aparece al pasar el ratón o al enfocar el elemento y se anuncia a lectores de pantalla vía `aria-describedby` + `role="tooltip"`…

#### Entradas

- **`siremTooltip`** · `string | null`
    Texto del globo. `null`/vacío no muestra nada.
- **`siremTooltipPlacement`** · `SiremTooltipPlacement` · _por defecto `'top'`_
    Lado del elemento donde se coloca.
    - **Valores:**
      - `top` — Encima del elemento.
      - `bottom` — Debajo del elemento.
      - `left` — A la izquierda.
      - `right` — A la derecha.
- **`siremTooltipDelay`** · `number` · _por defecto `120`_
    Retardo de aparición en ms (0 = inmediato).
- **`siremTooltipDisabled`** · `boolean` · _por defecto `false`_
    Desactiva el tooltip sin quitar el atributo.

#### Tipos y esquemas

- **`SiremTooltipPlacement`** · _unión_
    Lado por el que aparece el tooltip.
    - **Definición:** `'top' | 'bottom' | 'left' | 'right'`
    - `top` — Encima del elemento.
    - `bottom` — Debajo del elemento.
    - `left` — A la izquierda.
    - `right` — A la derecha.

## Pipes

Pipes standalone para plantillas.

### `SiremAgePipe`

Selector: `pipe siremAge` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/age)

Calcula la edad en años desde una fecha de nacimiento ISO. Uso: `{{ '1990-05-01' | siremAge }}` → `35 años`

#### Parámetros

- **`value`** · `string | Date | null | undefined` · _obligatorio_
    Fecha de nacimiento, en ISO `yyyy-MM-dd` o como `Date`.

### `SiremMoneyPipe`

Selector: `pipe siremMoney` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/money)

Formatea un valor como moneda es-CO sin decimales. Uso: `{{ 250000 | siremMoney }}` → `$ 250.000`

#### Parámetros

- **`value`** · `number | string | null | undefined` · _obligatorio_
    Importe, en número o en texto (`'250000'`).
- **`currencyCode`** · `string` · _por defecto `'COP'`_
    Divisa ISO 4217 del formato (`COP` por defecto).

### `SiremPhonePipe`

Selector: `pipe siremPhone` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/phone)

Formatea un teléfono colombiano de 10 dígitos en bloques 3-3-4. Uso: `{{ '3001112233' | siremPhone }}` → `300 111 2233`

#### Parámetros

- **`value`** · `string | number | null | undefined` · _obligatorio_
    Teléfono de 10 dígitos; se ignoran los separadores.

### `SiremTranslatePipe`

Selector: `pipe siremTranslate`

Pipe reactivo para traducir claves de internacionalización de SIREM UI. Uso:

#### Parámetros

- **`key`** · `SiremI18nKey | string` · _obligatorio_
    Parametro de `transform`.
- **`params?`** · `Record<string, string | number>`
    Parametro de `transform`.
- **`fallback?`** · `string`
    Parametro de `transform`.

## Interceptores HTTP

Funciones `HttpInterceptorFn` que se registran con
`provideHttpClient(withInterceptors([...]))`.

### `siremAuthInterceptor`

Agrega `Authorization: Bearer <token>` a cada petición cuando el proveedor
configurado devuelve un token. Se configura con
`provideSiremAuth(() => string | null)` (sin token por defecto).

```ts
providers: [
  provideHttpClient(withInterceptors([siremAuthInterceptor])),
  provideSiremAuth(() => localStorage.getItem('token')),
]
```

### `siremBaseUrlInterceptor`

Prefija la base URL a las peticiones relativas (`/api/...`); las URLs
absolutas (`http…`) pasan intactas. Es la pareja de los `optionsEndpoint` de
los campos remotos. Se configura con
`provideSiremApiUrl('https://api.sirem.com')`.

```ts
providers: [
  provideHttpClient(withInterceptors([siremBaseUrlInterceptor])),
  provideSiremApiUrl('https://api.sirem.com'),
]
```

## Desarrollo

Comandos del repo (librería + demo):

```bash
npm start            # catálogo de demo → http://localhost:4200
npm run build:lib    # ng build deorta-sirem-ui → dist/
npm run build        # librería + demo
npm test             # vitest (librería + demo)
```

## Publicar en npm

```bash
npm login            # una vez por máquina (navegador; OTP si tienes 2FA)
npm run publish:lib  # compila, sube la versión (patch) y publica dist/
```

`publish:lib` sube la versión automáticamente antes de publicar (`0.1.2` →
`0.1.3`). Si el build o el publish fallan, la versión se restaura, de modo que
no se pierde ningún número. Para elegir el salto:

```bash
npm run publish:lib -- minor        # 0.1.2 → 0.2.0
npm run publish:lib -- major        # 0.1.2 → 1.0.0
npm run publish:lib -- 1.0.0-rc.1   # versión exacta
npm run publish:lib -- --dry-run    # ensayo: compila y no publica
npm run publish:lib -- --no-bump    # republica la versión actual
```

También hay atajos `npm run publish:lib:minor` y `npm run publish:lib:major`.
El script no crea commit ni tag: tras publicar, haz commit del
`package.json` de la librería (y etiqueta `vX.Y.Z` si lo usas).

El paquete se publica como `@deorta-dev/ng-sirem-ui` y solo contiene la librería
(`dist/deorta-sirem-ui`), no la demo. Incluye la hoja de tokens en
`src/lib/theme/sirem-theme.css` (alias corto: `@deorta-dev/ng-sirem-ui/theme.css`);
las dependencias de Angular, `codemirror`, `rxjs` y `echarts` van como
`peerDependencies`, así que el consumidor solo instala el paquete y sus
pares. Para revisar el contenido antes de publicar: `npm run pack:lib`.

## Atribución

Al publicar una app que use la librería: `Uicons by [Flaticon](https://www.flaticon.com/uicons)` y el crédito a Streamline según la licencia del set usado (ver `docs/STREAMLINE.md`).
