# Changelog

Todos los cambios relevantes de `@deorta-dev/ng-sirem-ui`.

## [0.6.0] — 2026-12-27

### Español

- **Sortable (`sirem-sortable`)**
  - Nuevo componente para ordenar elementos en `list`, `grid`, `custom` (grid libre con `gridTemplateAreas`, `itemStyle`/`itemClass`, `listStyle`/`listClass`) y `containers` (arrastre dentro y entre contenedores).
  - Plantillas `itemTemplate` y `containerHeaderTemplate`, asas propias con la directiva `siremSortableHandle`, `handleOnly` con cursor de arrastre solo en el asa, `disabled`, teclado y anuncios `aria-live`.
  - Activación `selected` (defecto), `hover`, `always`, `never` y alias `click`; selección única por `selectionGroup`, limpieza automática si se elimina el elemento activo y deselección al hacer clic fuera.
  - Eventos `reordered` y `containerMoved`; doble vía en `[(items)]`, `[(containers)]` y `[(activeKey)]`.

- **Resize (`sirem-resize`)**
  - Nuevo contenedor redimensionable con variantes `plain`, `outlined`, `card`, `soft`, `ghost`, `custom` y asas `dots`, `line`, `pill`, `custom` con `handleTemplate`.
  - Modos `sizeMode="px"` (`[(width)]`, `[(height)]`) y `sizeMode="grid"` (`[(columnSpan)]`, `[(rowSpan)]` con `grid-column`/`grid-row: span N`), `axis="x|y|both"`, límites min/max, `aspectRatio`, `grid`, teclado y eventos `resizeStart`/`resizeMove`/`resizeEnd`.
  - Activación `selected`/`hover`/`always`/`never`, selección única con deselección al hacer clic fuera y controles centrados sobre el borde.

- **Demos**
  - Nuevas páginas `/demo/sortable`, `/demo/resize` (variantes propias, personalizables, grid con animación FLIP y ejes independientes) y `/demo/page-sortable-resize` (dashboard combinado redimensionable y reordenable).

- **Input remoto (`sirem-input-field`)**
  - **Labels de valores actuales:** `optionsValuesParam` (por defecto `'value'`) consulta al endpoint los labels de los valores seleccionados (único o múltiple) que no estén entre las opciones cargadas. `optionsValuesEndpoint` y `optionsValuesResponsePath` permiten personalizar endpoint/ruta; acepta array de opciones o mapa `{ value: label }`.
  - **Paginación e scroll infinito:** `optionsPaginated` carga páginas sucesivas al llegar al final del listado (`optionsPageParam`=`$page`, `optionsSizeParam`=`$size`, `optionsPageSize`, `optionsPageStart`), con `loadingMore`, auto-carga si el panel no tiene scroll y detección de fin por página vacía/incompleta, sin nuevos elementos, `total`/`totalPages` o `hasMore`/`hasNext`.
  - **Búsqueda remota dinámica:** `optionsSearchParam` (p. ej. `'search'`) consulta con antirrebote y reinicia la paginación en cada búsqueda; sin él, el filtrado sigue siendo local.
  - Propagadas las nuevas opciones y `optionsResponsePath` en `sirem-dynamic-form` (`SiremFieldConfig`).
  - Nueva clave i18n `form.loadingMoreOptions` (ES/EN) y variantes demo en `/demo/input` con endpoint paginado simulado.

### English

- **Sortable (`sirem-sortable`)**
  - New component for sorting items in `list`, `grid`, `custom` (free grid with `gridTemplateAreas`, `itemStyle`/`itemClass`, `listStyle`/`listClass`) and `containers` (drag within and between containers).
  - `itemTemplate` and `containerHeaderTemplate`, custom handles with the `siremSortableHandle` directive, `handleOnly` with grab cursor only on the handle, `disabled`, keyboard support and `aria-live` announcements.
  - Activation `selected` (default), `hover`, `always`, `never` and `click` alias; single selection per `selectionGroup`, automatic cleanup when the active item is removed and deselection on outside click.
  - `reordered` and `containerMoved` events; two-way `[(items)]`, `[(containers)]` and `[(activeKey)]`.

- **Resize (`sirem-resize`)**
  - New resizable container with `plain`, `outlined`, `card`, `soft`, `ghost`, `custom` variants and `dots`, `line`, `pill`, `custom` handles with `handleTemplate`.
  - `sizeMode="px"` (`[(width)]`, `[(height)]`) and `sizeMode="grid"` (`[(columnSpan)]`, `[(rowSpan)]` with `grid-column`/`grid-row: span N`), `axis="x|y|both"`, min/max limits, `aspectRatio`, `grid`, keyboard support and `resizeStart`/`resizeMove`/`resizeEnd` events.
  - Activation `selected`/`hover`/`always`/`never`, single selection with outside-click deselection and controls centered on the border.

- **Demos**
  - New pages `/demo/sortable`, `/demo/resize` (built-in variants, customizable variants, grid with FLIP animation and independent axes) and `/demo/page-sortable-resize` (combined resizable and sortable dashboard).

- **Remote input (`sirem-input-field`)**
  - **Current value labels:** `optionsValuesParam` (`'value'` by default) queries the endpoint for labels of selected values (single or multiple) missing from loaded options. `optionsValuesEndpoint` and `optionsValuesResponsePath` customize endpoint/path; accepts an options array or a `{ value: label }` map.
  - **Pagination and infinite scroll:** `optionsPaginated` loads successive pages at the end of the list (`optionsPageParam`=`$page`, `optionsSizeParam`=`$size`, `optionsPageSize`, `optionsPageStart`), with `loadingMore`, auto-load when the panel does not scroll, and end detection by empty/short page, no new items, `total`/`totalPages` or `hasMore`/`hasNext`.
  - **Dynamic remote search:** `optionsSearchParam` (e.g. `'search'`) queries with debounce and restarts pagination on each search; when omitted, filtering remains local.
  - New options and `optionsResponsePath` propagated through `sirem-dynamic-form` (`SiremFieldConfig`).
  - New i18n key `form.loadingMoreOptions` (ES/EN) and demo variants at `/demo/input` with a simulated paginated endpoint.

## [0.5.0] — 2026-12-21

### Español

- **Phone field (`sirem-phone-field`)**
  - Nuevo campo de teléfono internacional con los 245 países y territorios y sus indicativos telefónicos.
  - Selector de país en overlay con búsqueda por nombre (sin distinguir tildes ni mayúsculas), código ISO o indicativo (`+57`, `57`, `colombia`, `CO`…), navegación con teclado y foco automático en el buscador.
  - `value` en formato internacional `+<indicativo><número>` (E.164); los valores externos con `+` infieren automáticamente el país.
  - `defaultDialCode` configurable (acepta `57`, `'+57'` o `57`) y `defaultCountry` opcional para desempatar indicativos compartidos (`+1` → `CA`, etc.).
  - `country` en doble vía (ISO), `readonly`, `disabled`, `required`, `hint` y `error`.
  - Nombres de países localizados con `Intl.DisplayNames` según el idioma de `SiremI18nService` y sobrescribibles con claves i18n `country.<ISO>` (p. ej. `'country.CO'`).
  - Nueva demo en `/demo/phone-field` y claves i18n `form.phone*`.

- **Search palette (`sirem-search-palette`)**
  - Botón de acción opcional junto al buscador mediante `actionButton` (`SiremPaletteActionButton`): `label`, `icon?`, `ariaLabel?`, `iconOnly?`, `variant?`, `disabled?` y `data?`. Se oculta si se omite o es `null`.
  - Emite `actionPressed` (`SiremPaletteActionEvent`) con `button`, `query`, `items` filtrados y `event`; el consumidor decide si aplica filtros, busca, ejecuta otra acción o cierra la paleta.
  - Estado `disabled` con estilo y bloqueo de clic; Enter/Espacio sobre el botón no selecciona el ítem activo.
  - Nueva variante demo en `/demo/search-palette`.

- **Viewport móvil / teclado (`sirem-overlay-*`, `sirem-search-palette`)**
  - La capa de overlays y `sirem-search-palette` siguen `visualViewport`: se ajustan al ancho, alto y desplazamiento visible cuando aparece el teclado móvil o cambia el zoom.
  - Los paneles de opciones/menús de inputs y overlays se reposicionan dentro del área visible, voltean al lado con más hueco, limitan su altura y hacen scroll interno; la paleta compacta su marco y desplaza las opciones dentro del espacio disponible.

- **Segmented (`sirem-segmented`)**
  - El carril ahora hace scroll horizontal cuando las opciones superan el ancho disponible: no desborda la página y mantiene visible la opción activa.
  - Soporta gesto táctil, trackpad y rueda (convierte la rueda vertical en desplazamiento horizontal; en los extremos deja pasar el scroll de la página).
  - `stretch` reparte el espacio cuando caben las opciones y conserva el ancho natural con scroll cuando no caben.
  - Nueva variante demo en `/demo/segmented`.

- **Countdown (`sirem-countdown`)**
  - Nuevo contador regresivo con dos modos: por duración (`[duration]="300"` segundos) y por fecha/hora objetivo (`[target]="Date | string | number"`).
  - Indicadores: `linear` (defecto), anillo `circular` SVG o `none` para solo dígitos; tamaños `sm`/`md`/`lg`, tonos, `format` y estado crítico automático (`criticalThreshold`).
  - API de control: `playing`, `remainingMs`, `progress`, `formatted`, métodos `start()`, `pause()`, `toggle()`, `reset()` y salida `(finished)`.
  - Nueva demo en `/demo/countdown`.
- **Skeleton (`sirem-skeleton`)**
  - Esqueletos de carga con variantes `text`, `title`, `rect`, `circle` y `card`; configurables `lines`, `width`, `height`, `radius`, `avatar`, `animation` (`shimmer`, `pulse`, `none`), `label` y `decorative`.
  - Semántica accesible de estado con i18n `common.loading`; respeta `prefers-reduced-motion`.
  - Nueva demo en `/demo/skeleton`.
- **Spinner (`sirem-spinner`)**
  - Indicadores de carga con variantes `ring`, `dots`, `bars` y `pulse`, tamaños `sm`/`md`/`lg`, tonos y `label` visible opcional.
  - `role="status"` accesible con etiqueta de respaldo desde i18n `common.loading`.
  - Nueva demo en `/demo/spinner`.
- **Timeline (`sirem-timeline`)**
  - Nuevas variantes `alternating`, `horizontal`, `compact` y `cards` además de la vertical por defecto.
  - Cada hito admite `icon` dentro del punto, `badge`/`badgeTone` y `ariaLabel` opcional en la lista.
  - La variante horizontal hace scroll si no caben los pasos; `alternating` colapsa a vertical en móvil.
  - Nueva demo en `/demo/timeline`.
- **Demo y documentación**
  - Nuevas páginas `/demo/countdown`, `/demo/skeleton` y `/demo/spinner`; catálogo, glosario, READMEs y `CHANGELOG.md` regenerados.

### English

- **Phone field (`sirem-phone-field`)**
  - New international phone field covering all 245 countries and territories with their calling codes.
  - Overlay country selector with search by name (accent/case-insensitive), ISO code or dial code (`+57`, `57`, `colombia`, `CO`…), keyboard navigation and automatic focus on the search box.
  - `value` in full international format `+<dial><number>` (E.164); external values starting with `+` infer the country automatically.
  - Configurable `defaultDialCode` (`57`, `'+57'` or `57`) and optional `defaultCountry` to disambiguate shared dial codes (`+1` → `CA`, etc.).
  - Two-way `country` (ISO), plus `readonly`, `disabled`, `required`, `hint` and `error`.
  - Country names localized with `Intl.DisplayNames` from the active `SiremI18nService` language and overridable through i18n keys `country.<ISO>` (e.g. `'country.CO'`).
  - New demo at `/demo/phone-field` and `form.phone*` i18n keys.

- **Search palette (`sirem-search-palette`)**
  - Optional action button next to the search input via `actionButton` (`SiremPaletteActionButton`): `label`, `icon?`, `ariaLabel?`, `iconOnly?`, `variant?`, `disabled?` and `data?`. Hidden when omitted or `null`.
  - Emits `actionPressed` (`SiremPaletteActionEvent`) with `button`, `query`, filtered `items` and `event`; the consumer decides whether to apply filters, search, run another action or close the palette.
  - `disabled` state with styling and click blocking; Enter/Space on the button does not select the active item.
  - New demo variant at `/demo/search-palette`.

- **Mobile viewport / keyboard (`sirem-overlay-*`, `sirem-search-palette`)**
  - The overlay layer and `sirem-search-palette` follow `visualViewport`: width, height and offset adapt to the visible area when the mobile keyboard opens or zoom changes.
  - Input option/menu panels and overlays reposition inside the visible area, flip to the side with more room, constrain their height and scroll internally; the palette compacts its frame and scrolls options within the available space.

- **Segmented (`sirem-segmented`)**
  - The track now scrolls horizontally when options exceed the available width: it no longer overflows the page and keeps the active option visible.
  - Supports touch gestures, trackpad and mouse wheel (vertical wheel becomes horizontal scrolling; at the edges the page scroll is left untouched).
  - `stretch` distributes available space when options fit and keeps natural widths with scrolling when they do not.
  - New demo variant at `/demo/segmented`.

- **Countdown (`sirem-countdown`)**
  - New countdown component with two modes: by duration (`[duration]="300"` seconds) and by target date/time (`[target]="Date | string | number"`).
  - Indicators: `linear` (default), `circular` SVG ring or `none`; sizes `sm`/`md`/`lg`, tones, `format` and automatic critical state (`criticalThreshold`).
  - Playback API: `playing`, `remainingMs`, `progress`, `formatted`, methods `start()`, `pause()`, `toggle()`, `reset()` and `(finished)` output.
  - New demo at `/demo/countdown`.
- **Skeleton (`sirem-skeleton`)**
  - Loading skeletons with `text`, `title`, `rect`, `circle` and `card` variants; configurable `lines`, `width`, `height`, `radius`, `avatar`, `animation` (`shimmer`, `pulse`, `none`), `label` and `decorative`.
  - Accessible status semantics with i18n `common.loading`; respects `prefers-reduced-motion`.
  - New demo at `/demo/skeleton`.
- **Spinner (`sirem-spinner`)**
  - Loading indicators with `ring`, `dots`, `bars` and `pulse` variants, sizes `sm`/`md`/`lg`, tones and optional visible `label`.
  - Accessible `role="status"` with fallback label from i18n `common.loading`.
  - New demo at `/demo/spinner`.
- **Timeline (`sirem-timeline`)**
  - New variants `alternating`, `horizontal`, `compact` and `cards` in addition to the default vertical one.
  - Each milestone supports an `icon` inside the dot, `badge`/`badgeTone` and an optional list `ariaLabel`.
  - The horizontal variant scrolls when steps do not fit; `alternating` collapses to vertical on mobile.
  - New demo at `/demo/timeline`.
- **Demo and documentation**
  - New pages `/demo/countdown`, `/demo/skeleton` and `/demo/spinner`; catalog, glossary, READMEs and `CHANGELOG.md` regenerated.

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
