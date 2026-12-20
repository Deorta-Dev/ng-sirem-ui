# Changelog

Todos los cambios relevantes de `@deorta-dev/ng-sirem-ui`.

## [0.4.0] — 2026-12-20

### Español

- **Search palette (`sirem-search-palette`)**
  - Badges con acciones: `badges[].actions` admite hasta 3 botones por badge (`label`, `icon?`, `data?`, `disabled?`) junto al texto; emite `badgeActionPressed` sin cerrar la paleta.
  - `description` y `messages` (`string | SiremPaletteMessage`) bajo el buscador, con variantes `info`, `success`, `warning`, `danger` y `neutral`, icono opcional y `role="alert"` para peligro.
  - `closeOnSelect` (`boolean | (item, subItem?) => boolean`): permite mantener abierta la paleta o decidir si cerrar al hacer clic/Enter según el contenido seleccionado.
  - Nuevas variantes demo en `/demo/search-palette`.

### English

- **Search palette (`sirem-search-palette`)**
  - Badge actions: `badges[].actions` accepts up to 3 buttons per badge (`label`, `icon?`, `data?`, `disabled?`) beside the label and emits `badgeActionPressed` without closing the palette.
  - `description` and `messages` (`string | SiremPaletteMessage`) below the search bar, with `info`, `success`, `warning`, `danger` and `neutral` variants, optional icon and `role="alert"` for danger.
  - `closeOnSelect` (`boolean | (item, subItem?) => boolean`): keep the palette open or decide whether to close on click/Enter based on the selected content.
  - New demo variants in `/demo/search-palette`.

## [0.3.0] — 2026-12-20

Versión con nuevas variantes de input, fecha, agenda y sidebar móvil. Sin cambios
rupturistas: los valores por defecto conservan el comportamiento anterior.

### Español

#### Añadido

- **Input · variante contraseña (`sirem-input-field`)**
  - Con `type="password"` aparece un botón de ojo dentro del campo para alternar entre valor oculto (`password`) y visible (`text`).
  - Accesible con teclado (`aria-pressed`, `aria-label`/`title` dinámicos, iconos `fi-rr-eye` / `fi-rr-eye-crossed`).
  - Nuevas claves i18n `form.showPassword` y `form.hidePassword` (ES/EN).
- **Fecha · calendario en overlay (`sirem-date-field`)**
  - El calendario emergente ahora se monta en la capa de overlays: ningún contenedor con `overflow` lo recorta y se reposiciona automáticamente al hacer scroll.
  - Cierra al pulsar fuera, con `Escape` o al elegir un día.
- **Agenda (`sirem-agenda`)**
  - Variante `variant="plain"` transparente y sin marco. Las cabeceras y la fila de días son transparentes en reposo y solo adoptan fondo/apariencia cuando quedan realmente pegadas (`sticky`).
  - Estilos configurables para barra y fila de días, en reposo y en sticky: `toolbarBackground*`, `toolbarBlur*`, `toolbarShadow*`, `toolbarRadius*`, `toolbarStickyHeight` y los equivalentes `daysBackground*`, `daysBlur*`, `daysShadow*`, `daysRadius*`, `daysStickyHeight`.
  - `padding` general configurable (número en px o longitud CSS) respecto al borde externo.
  - `gridPaddingX` y `gridPaddingY` independientes para la rejilla interna. La fila de días (`sirem-agenda__daysrow`) permanece a ancho completo y las columnas siguen alineadas con sus cabeceras.
  - Eventos de «Todo el día» alineados a las columnas de día: un evento de un solo día queda en su columna y uno de días consecutivos se extiende por las columnas correspondientes (con apilado en filas si se solapan).
  - Riel de días en una sola línea con scroll horizontal infinito (carga días hacia delante y hacia atrás sin perder la posición). Autofocus del día pulsado y centrado automático del día seleccionado.
  - `sirem-agenda-nav` también enfoca el chip del día pulsado en su riel.
- **Sidebar (`sirem-sidebar`) · modo móvil**
  - Nuevo input `mobile` para forzar el comportamiento móvil (drawer/riel off-canvas) en cualquier ancho; en pantallas `<768px` ya se activa automáticamente.
  - En móvil ahora se puede alternar entre **modo normal** (`15rem`) y **modo mini** (`4rem`, solo iconos con tooltips y submenús en overlay).
  - Ocultar con el nuevo botón **X**, clic en el backdrop, `Escape` o deslizando hacia la izquierda.
  - Al ocultarse queda `inert` y `aria-hidden="true"`; al abrirse el foco entra en el panel y al reabrirlo conserva el estado mini/normal.
  - En modo móvil forzado los submenús resuelven la banda móvil (`click` por defecto).
- **Demos**
  - Nuevas variantes en `/demo/input`, `/demo/date`, `/demo/agenda` y `/demo/sidebar` para todas las capacidades anteriores.
  - Controles en vivo para `gridPaddingX` / `gridPaddingY` y vista móvil simulada del sidebar.

#### Cambiado

- El padding general de `sirem-agenda` se movió a las partes internas (barra y vistas) para poder configurarlo sin afectar la sección de días.
- La detección de cabeceras sticky de días ahora usa el elemento sticky real de la vista activa.
- `catalog.ts`, `README.md`, `README.es.md`, `projects/deorta-sirem-ui/README.md` y `demo-api.generated.ts` regenerados.

#### Corregido

- El calendario de `sirem-date-field` ya no se desplaza ni se recorta con el scroll de la página.
- El riel de días ya no se renderiza sin estilos en el cuerpo de la agenda.
- El `variant="plain"` de `sirem-agenda` ya no pinta fondos de superficie en barra ni cabeceras de días en reposo.
- `floating` en móvil ya no deja un borde visible al estar cerrado.

#### Ejemplos

```html
<!-- Input contraseña -->
<sirem-input-field label="Contraseña" type="password" [(value)]="clave" />

<!-- Agenda transparente + sticky + rejilla con padding configurable -->
<sirem-agenda
  variant="plain"
  sticky="both"
  stickyOffset="4rem"
  [stickyGap]="4"
  toolbarBackgroundStuck="color-mix(in srgb, var(--sirem-surface) 80%, transparent)"
  [toolbarBlurStuck]="12"
  toolbarRadiusStuck="0.9rem 0.9rem 0 0"
  toolbarShadowStuck="0 10px 24px rgb(15 23 42 / 0.10)"
  daysBackgroundStuck="color-mix(in srgb, var(--sirem-surface) 84%, transparent)"
  [daysBlurStuck]="10"
  daysRadiusStuck="0 0 0.9rem 0.9rem"
  daysShadowStuck="0 10px 24px rgb(15 23 42 / 0.08)"
  [padding]="16"
  [gridPaddingX]="10"
  [gridPaddingY]="10"
  [events]="citas"
  [(mode)]="vista"
  [(date)]="dia"
/>

<!-- Sidebar móvil: normal/mini + ocultar -->
<sirem-sidebar
  mobile
  brand="SIREM"
  [items]="items"
  [(collapsed)]="mini"
  [(mobileOpen)]="menuAbierto"
/>
```

### English

#### Added

- **Password input variant (`sirem-input-field`)**
  - `type="password"` renders an eye button inside the field to toggle between hidden (`password`) and visible (`text`) values.
  - Keyboard accessible (`aria-pressed`, dynamic `aria-label`/`title`, `fi-rr-eye` / `fi-rr-eye-crossed` icons).
  - New i18n keys `form.showPassword` and `form.hidePassword` (ES/EN).
- **Date field · overlay calendar (`sirem-date-field`)**
  - The popup calendar now mounts in the overlay layer: it is not clipped by `overflow` ancestors and repositions automatically on scroll.
  - Closes on outside click, `Escape` or when a day is picked.
- **Agenda (`sirem-agenda`)**
  - Transparent, frameless `variant="plain"`. Headers and the days row stay transparent at rest and only take on background/appearance when actually sticky.
  - Configurable styles for toolbar and days row, at rest and when stuck: `toolbarBackground*`, `toolbarBlur*`, `toolbarShadow*`, `toolbarRadius*`, `toolbarStickyHeight` and the matching `daysBackground*`, `daysBlur*`, `daysShadow*`, `daysRadius*`, `daysStickyHeight`.
  - Configurable general `padding` (number in px or CSS length) from the outer edge.
  - Independent `gridPaddingX` / `gridPaddingY` for the inner grid. The days row (`sirem-agenda__daysrow`) stays full width while columns remain aligned with their headers.
  - "All day" events aligned to day columns: single-day events stay in their column and consecutive-day events span the matching columns (stacking in rows when they overlap).
  - Single-line day rail with horizontal infinite scroll (loads days in both directions while preserving scroll position), auto-focus on the clicked day and automatic centering of the selected day.
  - `sirem-agenda-nav` also focuses the clicked day chip in its rail.
- **Mobile sidebar (`sirem-sidebar`)**
  - New `mobile` input forces the mobile drawer/rail behavior at any width; it is automatic below `768px`.
  - On mobile it can toggle between **normal** (`15rem`) and **mini** (`4rem`, icon-only with tooltips and overlay submenus) modes.
  - Hide via the new **X** button, backdrop click, `Escape` or swipe left.
  - Hidden state is `inert` and `aria-hidden="true"`; focus moves into the panel when open and the mini/normal state is kept when reopening.
  - In forced mobile mode submenus resolve the mobile band (`click` by default).
- **Demos**
  - New variants in `/demo/input`, `/demo/date`, `/demo/agenda` and `/demo/sidebar`.
  - Live controls for `gridPaddingX` / `gridPaddingY` and a simulated mobile sidebar preview.

#### Changed

- Agenda's outer padding moved to inner parts (toolbar and views) so it can be configured without affecting the days section.
- Days sticky detection now targets the real sticky element in the active view.
- `catalog.ts`, `README.md`, `README.es.md`, `projects/deorta-sirem-ui/README.md` and `demo-api.generated.ts` regenerated.

#### Fixed

- Date field calendar no longer moves with page scroll or gets clipped.
- Day rail no longer renders unstyled in the agenda body.
- Agenda `variant="plain"` no longer paints surface backgrounds on the toolbar or day headers at rest.
- `floating` on mobile no longer leaves a visible sliver when closed.

## [0.2.1] and earlier

See the repository history and previous npm releases.
