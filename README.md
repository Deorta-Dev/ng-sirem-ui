# @deorta-dev/ng-sirem-ui

**SIREM Angular component library** · 🇪🇸 [Versión en español](./README.es.md)

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20the%20project-F16061?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/deortadev)

**Angular 21 standalone** component library built with **Tailwind CSS v4**, Flaticon UIcons, duotone icons (Phosphor) and a registry for Streamline Ultimate Duotone icons. Light/dark theming is driven by design tokens, and every component ships with a live demo page (`npm start`).

🌐 **Live demo:** https://deorta-dev.github.io/ng-sirem-ui/

## What's new in 0.5.0

- **Phone field (`sirem-phone-field`):** international phone field with 245 countries and dial codes, search by name/ISO/dial code, i18n and E.164 value.
- **Search palette (`sirem-search-palette`):** optional disableable multi-purpose action button (`actionButton` / `actionPressed`) and mobile keyboard/visual viewport adaptation.
- **Mobile overlays & keyboard:** `sirem-overlay-*` and input option/menu panels follow `visualViewport`, reposition and scroll inside the visible area.
- **Segmented (`sirem-segmented`):** horizontal scrolling when options overflow, with wheel/trackpad/touch and adaptive `stretch`.
- **Countdown (`sirem-countdown`):** countdown by duration or target date/time with linear, circular or digits-only indicator and critical state.
- **Skeleton & Spinner:** `sirem-skeleton` (`text`, `title`, `rect`, `circle`, `card`; shimmer/pulse) and `sirem-spinner` (`ring`, `dots`, `bars`, `pulse`).
- **Timeline (`sirem-timeline`):** new `alternating`, `horizontal`, `compact` and `cards` variants with icons and badges.
- Includes the `0.4.0` highlights: actionable badges, messages and configurable close behavior in the palette.

Full details in [CHANGELOG.md](./CHANGELOG.md).

## Install

### Using it in another project

The library ships no CSS: the consuming app defines the SIREM tokens. Minimal `styles.css`:

```bash
npm i @deorta-dev/ng-sirem-ui @flaticon/flaticon-uicons echarts
```

```css
/* consuming app: styles.css */
@import 'tailwindcss';
@import '@flaticon/flaticon-uicons/css/regular/all.css';
@import '@flaticon/flaticon-uicons/css/bold/all.css';
@import '@flaticon/flaticon-uicons/css/solid/all.css';
@import '@flaticon/flaticon-uicons/css/brands/all.css';
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';
```

```ts
// app.config.ts — only if you use optionsEndpoint (remote options)
import { provideHttpClient } from '@angular/common/http';
providers: [provideHttpClient()];
```

### Semantic tokens

Library styles use **only** `--sirem-*` tokens. The shortest way to get them all (including the dark overrides) is importing the theme file:

```css
@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';
```

### Dark mode

Enabled with `document.documentElement.dataset.theme = 'dark'` (`light` by default). Every `--sirem-*` token is overridden under `:root[data-theme='dark']`; radii do not depend on the theme.

### Internationalization & Text Customization

SIREM UI automatically detects the user's browser language (`navigator.language`) and sets it as default, persisting user choices in `localStorage`. All components with internal labels reactively update.

### 1. Global configuration & new languages (`app.config.ts`)

```ts
import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';

providers: [
  provideSiremI18n({
    defaultLang: 'en',       // Initial fallback
    autoDetect: true,        // Automatically detect browser language
    storageKey: 'sirem-lang', // localStorage key
    dictionaries: {
      // Override existing strings or register new languages (pt, fr, etc.):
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

### 2. Component-level customization

Every component allows overriding its text labels via inputs (highest precedence):

- `<sirem-search-field [placeholder]="'Search by name or ID…'" />`
- `<sirem-empty-state [title]="'No patients found'" />`
- `<sirem-confirm-dialog [confirmLabel]="'Yes, delete'" [cancelLabel]="'Go back'" />`
- `<sirem-dynamic-form [submitLabel]="'Create appointment'" [cancelLabel]="'Discard'" />`
- `<sirem-data-table [emptyText]="'No records found for this period'" ... />`

### 3. Language switcher & translation pipe

- **Ready-to-use toggle component:** `<sirem-lang-toggle />` (toggles between ES / EN and persists preference).
- **Programmatic service:** Inject `SiremI18nService` and call `i18n.setLang('es')` or `i18n.registerDictionary('de', { ... })`.
- **Reactive translation pipe:** `{{ 'common.save' | siremTranslate }}` or `{{ 'searchPalette.noResults' | siremTranslate:{ query: q } }}`.

## ☕ Support the project & Sponsor features

SIREM UI is independent open-source software. If it saves you development time, powers your applications, or you want to request new features:

- ☕ **Buy a coffee**: Support ongoing maintenance and dependency upgrades on [Ko-fi](https://ko-fi.com/deortadev).
- ⚡ **Priority Issue / Bugfix**: Include your GitHub issue link in your donation note for fast-track review.
- 🎨 **Sponsor a Component**: Need a custom component or variant tailored for your company? Sponsor its development on Ko-fi to prioritize it for the upcoming release with official credits.
- 🚀 **Request prioritized feature**: [Open sponsored feature issue](https://github.com/Deorta-Dev/ng-sirem-ui/issues/new?template=feature_sponsored.yml).

[👉 Donate / Sponsor on Ko-fi (ko-fi.com/deortadev)](https://ko-fi.com/deortadev)

## API reference

Every documented member of every artifact: type, default value, what it is for, accepted values and what each output emits. The schemas, types and interfaces each artifact uses are listed underneath.

### Contents

- **Components**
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
- **Directives**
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

## Components

Standalone components with a `sirem-*` selector.

### `SiremAdminLayout`

Selector: `sirem-admin-layout`

Master container of the authenticated app (equivalent to `lo-admin-layout`)…

#### Inputs

- **`fullscreen`** · `boolean` · _default `false`_
    Hides the chrome (sidebar, topbar, navbar) to fill the window; two-way.
- **`mainPadding`** · `'none' | 'sm' | 'md'` · _default `'md'`_
    Content area padding: `md` (default), `sm` or `none` for full-bleed content (the facade manages its own padding).
    - **Values:**
      - `none` — No padding: the content is full bleed.
      - `sm` — Short padding.
      - `md` — Base padding. This is the default value.
- **`mainInsetLeft`** · `string | null`
    Left offset of the main when the sidebar is out of flow (`pinned`/fixed, e.g. `15.75rem` = margin + floating rail width or `4.75rem` collapsed). This way the header and content start where the navbar ends. Only applies on desktop; on mobile the sidebar is an off-canvas drawer and the main does not shift.

### `SiremAgenda`

Selector: `sirem-agenda` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/agenda)

Google Calendar-like multi-view agenda (`sirem-agenda`). Composed of three independent and reusable submodules: - `sirem-agenda-nav`: Time navigation bar and day strip with infinite scroll...

#### Inputs

- **`events`** · `SiremAgendaEvent[]` · _default `[]`_
    Agenda events.
- **`mode`** · `SiremAgendaMode` · _default `'week'`_
    Active view (two-way).
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.
- **`date`** · `Date` · _default `new Date()`_
    Focused day (two-way); governs the visible week and month.
- **`modes`** · `SiremAgendaMode[]` · _default `['day', 'week', 'month', 'list']`_
    Views offered; the order is that of the picker.
- **`locale`** · `string` · _default `'es-ES'`_
    Language of the labels.
- **`weekStartsOn`** · `0 | 1` · _default `1`_
    First day of the week (`1` = Monday).
- **`startHour`** · `number` · _default `7`_
    First visible hour of the grid.
- **`endHour`** · `number` · _default `21`_
    Grid end hour (exclusive).
- **`hourHeight`** · `number` · _default `64`_
    Height in px of each hour cell (1 h of the grid).
- **`cellHeight`** · `number | string | null`
    Cell height (in px or CSS unit, e.g. 96, '6rem', '120px'). Applies to month cells and the time grid.
- **`maxPerDay`** · `number` · _default `2`_
    Events shown per day in the month before «+N more».
- **`listDays`** · `number` · _default `30`_
    Days covered by the list view.
- **`now`** · `Date | null`
    Fixed clock (tests and screenshots); `null` uses the real time.
- **`responsive`** · `boolean` · _default `true`_
    Adapts views and density to the container width.
- **`sticky`** · `SiremAgendaSticky` · _default `'none'`_
    Which headers stick when the page scrolls.
    - **Values:**
      - `none` — Nothing fixed on scroll.
      - `toolbar` — The toolbar stays fixed.
      - `days` — The days row stays fixed.
      - `both` — Bar and days stay fixed.
- **`stickyOffset`** · `string` · _default `'0px'`_
    Spacing from the top edge, in any CSS unit (`'4rem'`).
- **`stickyGap`** · `number` · _default `0`_
    Extra spacing in px between the two sticky headers.
- **`toolbarBackground`** · `string` · _default `''`_
    Bar background at rest (any CSS color).
- **`toolbarBackgroundStuck`** · `string` · _default `''`_
    Background of the stuck bar; if missing, it uses `toolbarBackground`.
- **`toolbarBlur`** · `number | null`
    Background blur of the bar at rest, in px (`null` = none).
- **`toolbarBlurStuck`** · `number | null`
    Blur of the sticky bar; `null` inherits `toolbarBlur`.
- **`toolbarStickyHeight`** · `number` · _default `0`_
    Height of the bar while it is stuck, in px (`0` = natural height).
- **`toolbarShadow`** · `string` · _default `''`_
    CSS shadow (`box-shadow`) of the bar at rest.
- **`toolbarShadowStuck`** · `string` · _default `''`_
    CSS shadow of the bar when stuck; if missing, uses `toolbarShadow`.
- **`toolbarRadius`** · `string` · _default `''`_
    Radius (`border-radius`) of the bar at rest (any CSS length).
- **`toolbarRadiusStuck`** · `string` · _default `''`_
    Radius of the bar when stuck; if missing, uses `toolbarRadius`.
- **`daysBackground`** · `string` · _default `''`_
    Background of the days row at rest (any CSS color).
- **`daysBackgroundStuck`** · `string` · _default `''`_
    Background of the stuck days row; if missing, it uses `daysBackground`.
- **`daysBlur`** · `number | null`
    Background blur of the days row at rest, in px.
- **`daysBlurStuck`** · `number | null`
    Blur of the sticky days row; `null` inherits `daysBlur`.
- **`daysStickyHeight`** · `number` · _default `0`_
    Height of the days row while it is stuck, in px (`0` = natural).
- **`daysShadow`** · `string` · _default `''`_
    CSS shadow (`box-shadow`) of the days row at rest.
- **`daysShadowStuck`** · `string` · _default `''`_
    CSS shadow of the stuck days row; if missing, uses `daysShadow`.
- **`daysRadius`** · `string` · _default `''`_
    Radius (`border-radius`) of the days row at rest (CSS length).
- **`daysRadiusStuck`** · `string` · _default `''`_
    Radius of the stuck days row; if missing, uses `daysRadius`.
- **`infiniteScroll`** · `boolean` · _default `true`_
    Enables lazy loading and infinite scrolling.
- **`padding`** · `number | string | null`
    Inner padding from the outer edge (number in px or any CSS length, e.g. `20`, `'1.5rem'`). `null` uses the default (1rem; 0.75rem in compact mode; 0 in `variant="plain"`).
- **`gridPaddingX`** · `number | string | null`
    Horizontal inner padding of the content grid (number in px or CSS length, e.g. `10`, `'0.625rem'`). `null` uses 0.
- **`gridPaddingY`** · `number | string | null`
    Vertical inner padding of the content grid (number in px or CSS length, e.g. `10`, `'0.625rem'`). `null` uses 0.
- **`variant`** · `SiremAgendaVariant` · _default `'card'`_
    Visual variant: `card` (default) draws the card frame (background, border, radius, shadow and padding); `plain` leaves the container transparent with no frame to embed the agenda inside its own card or panel.

#### Outputs

- **`eventPressed`** · `SiremAgendaEvent`
    Pressed event (original, unnormalized).
    - **Returns:**
      - `id?` · `string | number` — Stable identifier; if missing, the position in the array is used.
      - `title` · `string` — Visible title.
      - `start` · `Date | string` — Start (`Date` or ISO text).
      - `end?` · `Date | string` — End (`Date` or ISO text). Without an end it lasts 30 minutes.
      - `allDay?` · `boolean` — Takes the whole day and goes to the top lane.
      - `tone?` · `SiremAgendaTone` — Semantic color; `brand` by default.
      - `location?` · `string` — Place or room, on the second line.
      - `meta?` · `string` — Short label on the right (professional, status…).
- **`slotPressed`** · `SiremAgendaSlot`
    Pressed grid slot.
    - **Returns:**
      - `date` · `Date` — Slot day.
      - `hour` · `number` — Hour (0–23).
      - `minute` · `number` — Minute (0–59).
- **`dayPressed`** · `Date`
    Day chosen by the user.
    - **Returns:** Pressed day, at local midnight.
- **`reachEnd`** · `{ date?: Date }`
    Emitted when scroll reaches end boundary.
- **`reachStart`** · `{ date?: Date }`
    Emitted when scroll reaches start boundary.
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Unified lazy loading request.
    - **Returns:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`

#### Types & schemas

- **`SiremAgendaEvent`** · _interface_
    Agenda event.
    - **Fields:**
        - `id?` · `string | number` — Stable identifier; if missing, the position in the array is used.
        - `title` · `string` — Visible title.
        - `start` · `Date | string` — Start (`Date` or ISO text).
        - `end?` · `Date | string` — End (`Date` or ISO text). Without an end it lasts 30 minutes.
        - `allDay?` · `boolean` — Takes the whole day and goes to the top lane.
        - `tone?` · `SiremAgendaTone` — Semantic color; `brand` by default.
        - `location?` · `string` — Place or room, on the second line.
        - `meta?` · `string` — Short label on the right (professional, status…).
- **`SiremAgendaMode`** · _union_
    Agenda views.
    - **Definition:** `'day' | 'week' | 'month' | 'list'`
    - `day` — One day, with the hours in columns.
    - `week` — The full week, with all 7 days.
    - `month` — Month grid.
    - `list` — Chronological list without grid.
- **`SiremAgendaSticky`** · _union_
    Headers that stay stuck (`position: sticky`) when scrolling. - `toolbar`: the navigation bar (title + view selector). - `days`: the days/week row or the list group header. - `both`: both, stacked (the second under the first).
    - **Definition:** `'none' | 'toolbar' | 'days' | 'both'`
    - `none` — Nothing fixed on scroll.
    - `toolbar` — The toolbar stays fixed.
    - `days` — The days row stays fixed.
    - `both` — Bar and days stay fixed.
- **`SiremAgendaVariant`** · _union_
    Visual variant of the agenda container.
    - **Definition:** `'card' | 'plain'`
    - `card`
    - `plain`
- **`SiremAgendaTone`** · _union_
    Color semantics of an event.
    - **Definition:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`
- **`SiremAgendaSlot`** · _interface_
    Pressed slot in the hourly grid.
    - **Fields:**
        - `date` · `Date` — Slot day.
        - `hour` · `number` — Hour (0–23).
        - `minute` · `number` — Minute (0–59).
- **`SiremAgendaLazyLoadEvent`** · _interface_
    Lazy load event for dates / range.
    - **Fields:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`

### `SiremAgendaBody`

Selector: `sirem-agenda-body`

Multi-view agenda main body (`sirem-agenda-body`)...

#### Inputs

- **`mode`** · `SiremAgendaMode` · _default `'week'`_
    Active view mode (`day`, `week`, `month`, `list`).
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.
- **`date`** · `Date` · _default `new Date()`_
    Focused central date.
- **`events`** · `SiremAgendaEvent[]` · _default `[]`_
    Events to place in the agenda.
- **`locale`** · `string` · _default `'es-ES'`_
    Label locale.
- **`weekStartsOn`** · `0 | 1` · _default `1`_
    First day of the week (`1` = Monday).
- **`startHour`** · `number` · _default `7`_
    First visible hour of the time grid.
- **`endHour`** · `number` · _default `21`_
    Grid end hour (exclusive).
- **`hourHeight`** · `number` · _default `64`_
    Height in px for each hour in the grid.
- **`cellHeight`** · `number | string | null`
    Cell height (in px or CSS unit, e.g. 96, '6rem', '120px'). Applies to month cells and the time grid.
- **`maxPerDay`** · `number` · _default `2`_
    Maximum visible events per day in month view.
- **`listDays`** · `number` · _default `30`_
    Initial days range for list view.
- **`now`** · `Date | null`
    Optional fixed clock (for tests).
- **`compact`** · `boolean` · _default `false`_
    Compact mode for narrow container widths.
- **`showRail`** · `boolean` · _default `false`_
    Shows chips rail in day view when an external nav is not used.
- **`scrollable`** · `boolean` · _default `false`_
    Scrollable wrapper with internal scroll.
- **`maxHeight`** · `string | null`
    Maximum height when `scrollable` is true.
- **`infiniteScroll`** · `boolean` · _default `true`_
    Enables infinite scroll detection for lazy loading.
- **`threshold`** · `number` · _default `100`_
    Threshold in px to trigger lazy loading.
- **`autoExtendList`** · `boolean` · _default `true`_
    Automatically extends visible days in list view upon reaching the end.
- **`stickyDays`** · `boolean` · _default `false`_
    No documentation.
- **`daysTop`** · `string` · _default `'0px'`_
    No documentation.
- **`daysSurface`** · `string | null`
    No documentation.
- **`daysFilter`** · `string | null`
    No documentation.
- **`daysStickyHeight`** · `number` · _default `0`_
    No documentation.

#### Outputs

- **`eventPressed`** · `SiremAgendaEvent`
    Pressed event.
    - **Returns:**
      - `id?` · `string | number` — Stable identifier; if missing, the position in the array is used.
      - `title` · `string` — Visible title.
      - `start` · `Date | string` — Start (`Date` or ISO text).
      - `end?` · `Date | string` — End (`Date` or ISO text). Without an end it lasts 30 minutes.
      - `allDay?` · `boolean` — Takes the whole day and goes to the top lane.
      - `tone?` · `SiremAgendaTone` — Semantic color; `brand` by default.
      - `location?` · `string` — Place or room, on the second line.
      - `meta?` · `string` — Short label on the right (professional, status…).
- **`slotPressed`** · `SiremAgendaSlot`
    Pressed time slot.
    - **Returns:**
      - `date` · `Date` — Slot day.
      - `hour` · `number` — Hour (0–23).
      - `minute` · `number` — Minute (0–59).
- **`dayPressed`** · `Date`
    Selected day when clicking a cell or chip.
- **`modeChange`** · `SiremAgendaMode`
    Emitted when mode needs to change (e.g. opening a day from month view).
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.
- **`reachEnd`** · `{ date: Date }`
    Emitted when scroll is near the bottom edge.
- **`reachStart`** · `{ date: Date }`
    Emitted when scroll is near the top edge.
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Request for lazy loading data.
    - **Returns:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`
- **`scrollNearBottom`** · `void`
    Notification when scroll is near bottom.
    - **Returns:** Emits no data: the event carries no payload.
- **`scrollNearTop`** · `void`
    Notification when scroll is near top.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremAgendaMode`** · _union_
    Agenda views.
    - **Definition:** `'day' | 'week' | 'month' | 'list'`
    - `day` — One day, with the hours in columns.
    - `week` — The full week, with all 7 days.
    - `month` — Month grid.
    - `list` — Chronological list without grid.
- **`SiremAgendaEvent`** · _interface_
    Agenda event.
    - **Fields:**
        - `id?` · `string | number` — Stable identifier; if missing, the position in the array is used.
        - `title` · `string` — Visible title.
        - `start` · `Date | string` — Start (`Date` or ISO text).
        - `end?` · `Date | string` — End (`Date` or ISO text). Without an end it lasts 30 minutes.
        - `allDay?` · `boolean` — Takes the whole day and goes to the top lane.
        - `tone?` · `SiremAgendaTone` — Semantic color; `brand` by default.
        - `location?` · `string` — Place or room, on the second line.
        - `meta?` · `string` — Short label on the right (professional, status…).
- **`SiremAgendaTone`** · _union_
    Color semantics of an event.
    - **Definition:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`
- **`SiremAgendaSlot`** · _interface_
    Pressed slot in the hourly grid.
    - **Fields:**
        - `date` · `Date` — Slot day.
        - `hour` · `number` — Hour (0–23).
        - `minute` · `number` — Minute (0–59).
- **`SiremAgendaLazyLoadEvent`** · _interface_
    Lazy load event for dates / range.
    - **Fields:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`

### `SiremAgendaModeSwitcher`

Selector: `sirem-agenda-mode-switcher`

Agenda view mode selector (`sirem-agenda-mode-switcher`). Allows switching between day, week, month, and list views to synchronize both the agenda body and day navigator. Usage:

#### Inputs

- **`mode`** · `SiremAgendaMode` · _default `'week'`_
    Two-way active view (`day`, `week`, `month`, `list`).
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.
- **`modes`** · `SiremAgendaMode[]` · _default `['day', 'week', 'month', 'list']`_
    Available views in the selector.
- **`compact`** · `boolean` · _default `false`_
    Compact size for reduced widths.
- **`size`** · `'sm' | 'md'` · _default `'md'`_
    Segmented control size (`sm` or `md`).
- **`ariaLabel`** · `string` · _default `'Vista de agenda'`_
    Accessibility label for the group.

#### Outputs

- **`modeChange`** · `SiremAgendaMode`
    Emitted when active view mode changes.
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.

#### Types & schemas

- **`SiremAgendaMode`** · _union_
    Agenda views.
    - **Definition:** `'day' | 'week' | 'month' | 'list'`
    - `day` — One day, with the hours in columns.
    - `week` — The full week, with all 7 days.
    - `month` — Month grid.
    - `list` — Chronological list without grid.

### `SiremAgendaNav`

Selector: `sirem-agenda-nav`

Day and date navigator for the agenda (`sirem-agenda-nav`)...

#### Inputs

- **`date`** · `Date` · _default `new Date()`_
    Two-way selected day.
- **`mode`** · `SiremAgendaMode` · _default `'week'`_
    Associated active view (day, week, month, list).
    - **Values:**
      - `day` — One day, with the hours in columns.
      - `week` — The full week, with all 7 days.
      - `month` — Month grid.
      - `list` — Chronological list without grid.
- **`events`** · `SiremAgendaEvent[]` · _default `[]`_
    Events used to show dot indicators on chips.
- **`title`** · `string | null`
    Custom title (if omitted, formatted automatically).
- **`subtitle`** · `string | null`
    Optional descriptive subtitle.
- **`locale`** · `string` · _default `'es-ES'`_
    Date formatting locale.
- **`weekStartsOn`** · `0 | 1` · _default `1`_
    First day of the week (`1` = Monday).
- **`showChips`** · `boolean` · _default `true`_
    Shows the scrollable row of date-chips.
- **`infiniteScroll`** · `boolean` · _default `true`_
    Enables infinite lazy loading when reaching scroll boundaries.
- **`threshold`** · `number` · _default `80`_
    Distance in px from the edge to trigger lazy loading.
- **`pageSize`** · `number` · _default `14`_
    Number of days added on each lazy load.

#### Outputs

- **`dayPressed`** · `Date`
    Emitted when clicking a specific day.
- **`prevPressed`** · `void`
    Emitted when clicking the previous button.
    - **Returns:** Emits no data: the event carries no payload.
- **`nextPressed`** · `void`
    Emitted when clicking the next button.
    - **Returns:** Emits no data: the event carries no payload.
- **`todayPressed`** · `void`
    Emitted when clicking the today button.
    - **Returns:** Emits no data: the event carries no payload.
- **`reachStart`** · `SiremAgendaDateRange`
    Emitted when scroll reaches near the left boundary.
    - **Returns:**
      - `start` · `Date`
      - `end` · `Date`
- **`reachEnd`** · `SiremAgendaDateRange`
    Emitted when scroll reaches near the right boundary.
    - **Returns:**
      - `start` · `Date`
      - `end` · `Date`
- **`lazyLoad`** · `SiremAgendaLazyLoadEvent`
    Request for lazy loading backwards or forwards.
    - **Returns:**
      - `direction` · `'prev' | 'next'`
      - `date` · `Date`
      - `count?` · `number`
- **`rangeChange`** · `SiremAgendaDateRange`
    Emitted when visible or loaded range changes.
    - **Returns:**
      - `start` · `Date`
      - `end` · `Date`

#### Types & schemas

- **`SiremAgendaMode`** · _union_
    Agenda views.
    - **Definition:** `'day' | 'week' | 'month' | 'list'`
    - `day` — One day, with the hours in columns.
    - `week` — The full week, with all 7 days.
    - `month` — Month grid.
    - `list` — Chronological list without grid.
- **`SiremAgendaEvent`** · _interface_
    Agenda event.
    - **Fields:**
        - `id?` · `string | number` — Stable identifier; if missing, the position in the array is used.
        - `title` · `string` — Visible title.
        - `start` · `Date | string` — Start (`Date` or ISO text).
        - `end?` · `Date | string` — End (`Date` or ISO text). Without an end it lasts 30 minutes.
        - `allDay?` · `boolean` — Takes the whole day and goes to the top lane.
        - `tone?` · `SiremAgendaTone` — Semantic color; `brand` by default.
        - `location?` · `string` — Place or room, on the second line.
        - `meta?` · `string` — Short label on the right (professional, status…).
- **`SiremAgendaDateRange`** · _interface_
    Visible or loaded date range.
    - **Fields:**
        - `start` · `Date`
        - `end` · `Date`
- **`SiremAgendaLazyLoadEvent`** · _interface_
    Lazy load event for dates / range.
    - **Fields:**
        - `direction` · `'prev' | 'next'`
        - `date` · `Date`
        - `count?` · `number`
- **`SiremAgendaTone`** · _union_
    Color semantics of an event.
    - **Definition:** `'brand' | 'sage' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'`
    - `brand`
    - `sage`
    - `accent`
    - `success`
    - `warning`
    - `danger`
    - `muted`

### `SiremAvatar`

Selector: `sirem-avatar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/avatar)

Avatar with image or initials + presence/status dot. (Lists of patients, third parties, users.)

#### Inputs

- **`name`** · `string` · _default `''`_
    Person's name; source of the initials.
- **`src`** · `string | null`
    Photo URL. If missing or the load fails, the initials are shown.
- **`size`** · `SiremAvatarSize` · _default `'md'`_
    Size: `xs`, `sm`, `md` or `lg`.
    - **Values:**
      - `xs` — Very small, 1.5 rem. For dense lists.
      - `sm` — Small, 2 rem. For table rows.
      - `md` — Base, 2.5 rem. It is the default value.
      - `lg` — Large, 3.5 rem. For profile chips.
- **`presence`** · `SiremPresenceTone`
    Status dot (`success`, `warning`, `danger`, `neutral`); `null` hides it.
    - **Values:**
      - `success` — Online or available.
      - `warning` — Busy or with a warning.
      - `danger` — Absent or unavailable.
      - `neutral` — No semantics (unknown status).
      - `null` — No status dot. It is the default value.
- **`label`** · `string | null`
    Accessible name when the initials are not enough.

#### Types & schemas

- **`SiremAvatarSize`** · _union_
    Avatar size.
    - **Definition:** `'xs' | 'sm' | 'md' | 'lg'`
    - `xs` — Very small, 1.5 rem. For dense lists.
    - `sm` — Small, 2 rem. For table rows.
    - `md` — Base, 2.5 rem. It is the default value.
    - `lg` — Large, 3.5 rem. For profile chips.
- **`SiremPresenceTone`** · _union_
    Presence dot color (user status).
    - **Definition:** `'success' | 'warning' | 'danger' | 'neutral' | null`
    - `success` — Online or available.
    - `warning` — Busy or with a warning.
    - `danger` — Absent or unavailable.
    - `neutral` — No semantics (unknown status).
    - `null` — No status dot. It is the default value.

### `SiremBadge`

Selector: `sirem-badge` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/badge)

Status pill (last visit, CUFE/DIAN status, appointment status, Xubio sync…). With or without a dot.

#### Inputs

- **`tone`** · `SiremBadgeTone` · _default `'neutral'`_
    Color semantics: `neutral`, `info`, `accent`, `success`, `warning` or `danger`.
    - **Values:**
      - `neutral` — No color semantics. For informative labels.
      - `info` — Informative, with brand blue tint.
      - `accent` — Brand accent (lime). It stands out without state semantics.
      - `success` — Correct or confirmed.
      - `warning` — Pending or with attention.
      - `danger` — Error, expired or blocked.
- **`dot`** · `boolean` · _default `false`_
    Adds a colored dot to the left of the text.
- **`label`** · `string | null`
    Accessible name when the badge's own text is not enough.

#### Types & schemas

- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.

### `SiremBreadcrumbs`

Selector: `sirem-breadcrumbs` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/breadcrumbs)

Hierarchical location (e.g. Home › Clinic › Patients).

#### Inputs

- **`items`** · `SiremCrumb[]` · _required_
    Breadcrumbs to show; the last one is rendered as the current page.

#### Types & schemas

- **`SiremCrumb`** · _interface_
    Breadcrumb level. Missing `link` = current level (not clickable).
    - **Fields:**
        - `label` · `string`
        - `link?` · `string | any[]`

### `SiremButton`

Selector: `sirem-button` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/button)

Base button of the SIREM design system (Bento aesthetic: fully rounded corner pills, diffuse shadows and color semantics; compact scale: the md size is h-10 (40px) like the fields)…

#### Inputs

- **`variant`** · `SiremButtonVariant` · _default `'primary'`_
    Visual style: `primary`, `secondary`, `success`, `warning`, `ghost` or `danger`.
    - **Values:**
      - `primary` — Primary action. Brand background with the theme contrast text.
      - `accent` — Brand accent (lime). Highlighted action without being the primary one.
      - `secondary` — Secondary action. Surface background with border.
      - `success` — Confirmation or successful result.
      - `warning` — Warning or state that requires attention.
      - `ghost` — No background or border; it only gains a background on hover.
      - `danger` — Destructive or error action.
- **`size`** · `SiremButtonSize` · _default `'md'`_
    Size: `sm` (2 rem), `md` (2.5 rem, same as the fields) or `lg` (3 rem).
    - **Values:**
      - `sm` — Compact, 2rem high. For bars, headers and tables.
      - `md` — Base, 2.5rem. As high as the form fields.
      - `lg` — Large, 3rem. For highlighted actions.
- **`disabled`** · `boolean` · _default `false`_
    Blocks the button: it does not emit `pressed` nor run `action`.
- **`action`** · `SiremButtonAction | null`
    Action to run on click (may return an Observable/Promise).
- **`iconOnly`** · `boolean` · _default `false`_
    Icon only (square button with no label). Requires `aria-label`.
- **`loading`** · `boolean` · _default `false`_
    Progress state; managed by `action` or controlled from outside.
- **`bordered`** · `boolean` · _default `true`_
    Draws the border (default). `false` suppresses it without changing the rest.

#### Outputs

- **`pressed`** · `void`
    Emitted on press, before resolving `action`.
    - **Returns:** Emits no data: the event carries no payload.
- **`finished`** · `unknown`
    Last value emitted when `action` completes successfully.
    - **Returns:** Value returned by `action` when it completes.
- **`failed`** · `unknown`
    Error emitted if `action` fails.
    - **Returns:** Error with which `action` fails.

#### Types & schemas

- **`SiremButtonVariant`** · _union_
    Visual style of the button (color semantics).
    - **Definition:** `'primary' | 'accent' | 'secondary' | 'success' | 'warning' | 'ghost' | 'danger'`
    - `primary` — Primary action. Brand background with the theme contrast text.
    - `accent` — Brand accent (lime). Highlighted action without being the primary one.
    - `secondary` — Secondary action. Surface background with border.
    - `success` — Confirmation or successful result.
    - `warning` — Warning or state that requires attention.
    - `ghost` — No background or border; it only gains a background on hover.
    - `danger` — Destructive or error action.
- **`SiremButtonSize`** · _union_
    Button size; `md` matches the height of the fields.
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm` — Compact, 2rem high. For bars, headers and tables.
    - `md` — Base, 2.5rem. As high as the form fields.
    - `lg` — Large, 3rem. For highlighted actions.
- **`SiremButtonAction`** · _alias_
    Async action of the button: it runs on click and the button shows the progress state until it finishes.
    - **Definition:** `() => Observable<unknown> | Promise<unknown> | void`

### `SiremCalendar`

Selector: `sirem-calendar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/calendar)

Single monthly schedule calendar (`ScheduleListComponent`) with three sizes: - `small`: compact for popups (e.g. `sirem-date-field`) and dense views. - `medium`: normal view with status dots per day…

#### Inputs

- **`events`** · `SiremCalendarEvent[]` · _default `[]`_
    Events to render (ISO date, label and color).
- **`legend`** · `unknown`
    Status → color legend (e.g. Confirmada, Pendiente, Cancelada).
- **`size`** · `SiremCalendarSize` · _default `'medium'`_
    Size: small (popups), medium (normal), large (Google Calendar style).
    - **Values:**
      - `small` — Compact, for popups and cards.
      - `medium` — Base, like a desktop calendar.
      - `large` — Large, Google Calendar style.
- **`variant`** · `SiremCalendarVariant` · _default `'card'`_
    Visual variant: `card` (default, with frame and header) or `plain` (no frame or background, days in a circle, for a coloured card).
    - **Values:**
      - `card` — With frame, background and header. This is the default value.
      - `plain` — No frame or background, with the days in a circle.
- **`stripedDays`** · `string[]` · _default `[]`_
    Unavailable days (`yyyy-MM-dd`): rendered with the hatched pattern (`--sirem-hatch`), like the Bento dashboard reference.
- **`selected`** · `string | null`
    Selected day in ISO.

#### Outputs

- **`dayPressed`** · `string`
    Emitted with the ISO date of the clicked day.
    - **Returns:** ISO date `yyyy-MM-dd` of the pressed day.

#### Types & schemas

- **`SiremCalendarEvent`** · _interface_
    Agenda event. `color` accepts any CSS color (e.g. `#26272b`).
    - **Fields:**
        - `date` · `string` — Day in ISO `yyyy-MM-dd`.
        - `label` · `string`
        - `color?` · `string`
- **`SiremCalendarSize`** · _union_
    Day in ISO `yyyy-MM-dd`.
    - **Definition:** `'small' | 'medium' | 'large'`
    - `small` — Compact, for popups and cards.
    - `medium` — Base, like a desktop calendar.
    - `large` — Large, Google Calendar style.
- **`SiremCalendarVariant`** · _union_
    Visual variant of the calendar.
    - **Definition:** `'card' | 'plain'`
    - `card` — With frame, background and header. This is the default value.
    - `plain` — No frame or background, with the days in a circle.

### `SiremCard`

Selector: `sirem-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/card)

Generic container card (patient records, inventory cards, settings panels…). Optional header + projected content.

#### Inputs

- **`title`** · `string` · _default `''`_
    Header title. Without `title` or `subtitle` the header is not rendered.
- **`subtitle`** · `string` · _default `''`_
    Secondary line under the title.
- **`surface`** · `SiremSurface` · _default `'solid'`_
    Solid surface (default) or dashboard-style translucent.
    - **Values:**
      - `solid` — Opaque surface.
      - `glass` — Translucent surface with blur.
- **`tone`** · `'default' | 'brand' | 'sage' | 'accent' | 'muted'` · _default `'default'`_
    Card tone: - `brand`: brand color with light text (featured banners). - `sage`: sage tint, for secondary dashboard blocks. - `accent`: soft lime tint, for the hero block. - `muted`: panel grey, for neutral data.
    - **Values:**
      - `default` — Normal surface. It is the default value.
      - `brand` — Brand color with contrast text.
      - `sage` — Sage tint, for secondary blocks.
      - `accent` — Soft lime tint, for the hero block.
      - `muted` — Panel gray, for neutral data.
- **`padding`** · `SiremCardPadding` · _default `'md'`_
    Padding shortcut for `body` and `footer`. Use `none` for content that touches the edges (tables, images, maps).
    - **Values:**
      - `none` — No padding. For tables, images or maps that touch the edge.
      - `sm` — Short padding, 0.75rem / 1rem. For headers and footers.
      - `md` — Base padding, 1rem / 1.25rem. This is the default value.
      - `lg` — Wide padding, 1.5rem / 2rem. For little content and plenty of white space.
- **`headerPadding`** · `SiremCardPadding` · _default `'sm'`_
    Header padding. Default `sm`.
    - **Values:**
      - `none` — No padding. For tables, images or maps that touch the edge.
      - `sm` — Short padding, 0.75rem / 1rem. For headers and footers.
      - `md` — Base padding, 1rem / 1.25rem. This is the default value.
      - `lg` — Wide padding, 1.5rem / 2rem. For little content and plenty of white space.
- **`bodyPadding`** · `SiremCardPadding | null`
    Body padding; if `null` it inherits `padding`.
- **`footerPadding`** · `SiremCardPadding | null`
    Footer padding; if `null` it inherits `padding`.
- **`showHeader`** · `boolean` · _default `true`_
    Shows the header if there is a title or subtitle.
- **`showFooter`** · `boolean` · _default `true`_
    Shows the footer. If nothing is projected into `slot="footer"`, the footer is hidden by CSS (`:empty`), so it adds no phantom padding.

#### Types & schemas

- **`SiremCardPadding`** · _union_
    Padding scale of each card area.
    - **Definition:** `'none' | 'sm' | 'md' | 'lg'`
    - `none` — No padding. For tables, images or maps that touch the edge.
    - `sm` — Short padding, 0.75rem / 1rem. For headers and footers.
    - `md` — Base padding, 1rem / 1.25rem. This is the default value.
    - `lg` — Wide padding, 1.5rem / 2rem. For little content and plenty of white space.

### `SiremCardList`

Selector: `sirem-card-list` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/card-list)

Card list: visual alternative to the table for records with several data points (patients, invoices, equipment…). Usage:

#### Inputs

- **`items`** · `Record<string, unknown>[]` · _required_
    Rows to display; each object is rendered as a card.
- **`titleKey`** · `string` · _default `'title'`_
    Key of the title of each card.
- **`subtitleKey`** · `string | null`
    Key whose value is rendered as the card subtitle.
- **`badgeKey`** · `string | null`
    Key whose value is rendered as a badge in the corner.
- **`badgeTones`** · `Record<string, SiremBadgeTone>`
    Badge color according to its value (e.g. `{ Activo: 'success' }`).
- **`avatarKey`** · `string | null`
    Key with the name (or `{ name, src }`) for the avatar.
- **`fields`** · `SiremCardListField[]` · _default `[]`_
    Extra rows key → value.
- **`minWidth`** · `string` · _default `'17rem'`_
    Minimum width of each card (it defines the columns).
- **`rowClickable`** · `boolean` · _default `true`_
    Makes cards clickable (cursor, focus and emission of `itemPressed`).
- **`selectable`** · `boolean` · _default `false`_
    Adds a checkbox per card for multiple selection.
- **`selection`** · `number[]` · _default `[]`_
    Selected indices.
- **`emptyText`** · `string` · _default `'Sin registros.'`_
    Text shown when `items` is empty.

#### Outputs

- **`itemPressed`** · `Record<string, unknown>`
    Emitted with the clicked row (with `rowClickable`).
    - **Returns:** Object of the clicked row, as-is (its keys).

#### Types & schemas

- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.
- **`SiremCardListField`** · _interface_
    Extra field of the card (key → value rows).
    - **Fields:**
        - `key` · `string`
        - `label?` · `string`
        - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-phone`).

### `SiremChart`

Selector: `sirem-chart` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/chart)

Statistical chart with Apache ECharts (simple bars, multiple series, donut…). It takes the ECharts option as-is, so it serves simple and compound cases without changing component…

#### Inputs

- **`option`** · `EChartsCoreOption`
    Full ECharts option (title, axes, series…).
- **`height`** · `number | string` · _default `320`_
    Height: number in px (320 by default) or CSS length (`'100%'`).
- **`loading`** · `boolean` · _default `false`_
    Loading layer over the chart.
- **`dark`** · `boolean` · _default `false`_
    Built-in ECharts dark theme.
- **`renderer`** · `'canvas' | 'svg'` · _default `'svg'`_
    Renderer: svg (sharp, test-friendly) or canvas (thousands of points).
    - **Values:**
      - `svg` — Sharp at any zoom and readable in tests. It is the default value.
      - `canvas` — Better with thousands of points, at the cost of sharpness.

#### Outputs

- **`ready`** · `ECharts`
    Emits the ECharts instance once the chart is initialized.
    - **Returns:** ECharts instance (`setOption`, `resize`, `dispose`…).

### `SiremCheckbox`

Selector: `sirem-checkbox-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/checkbox)

Checkbox with label and optional description.

#### Inputs

- **`checked`** · `boolean` · _default `false`_
    Checked state, with two-way binding.
- **`label`** · `string` · _default `''`_
    Text of the checkbox.
- **`description`** · `string` · _default `''`_
    Secondary line under the label.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the checkbox: it cannot be checked or focused.

### `SiremCodeEditor`

Selector: `sirem-code-editor` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/code-editor)

Advanced code editor with CodeMirror 6. Main features: - Reactive two-way editing without focus loss or destructive rebuilds…

#### Inputs

- **`code`** · `string` · _default `''`_
    Source code (two-way).
- **`language`** · `SiremCodeLanguage` · _default `'typescript'`_
    Highlighted language: `html`, `typescript`, `javascript`, `json` or `css`.
    - **Values:**
      - `html` — HTML markup (useful for component examples).
      - `typescript` — TypeScript. It is the default value.
      - `javascript` — JavaScript.
      - `json` — JSON, with collapsible keys.
      - `css` — Style sheets.
- **`label`** · `string` · _default `''`_
    Label visible above the editor.
- **`hint`** · `string` · _default `''`_
    Help note under the editor.
- **`dark`** · `boolean` · _default `false`_
    One Dark dark theme; in light it uses the base CodeMirror theme.
- **`readonly`** · `boolean` · _default `false`_
    Read only: it can be selected and copied, but not edited.
- **`height`** · `number` · _default `240`_
    Editor height in px (in standard mode).
- **`showBar`** · `boolean` · _default `true`_
    Shows or hides the top bar (`sirem-codeed__bar`).
- **`rounded`** · `boolean` · _default `true`_
    Applies rounded corners to the editor and its bars (default: true).
- **`bordered`** · `boolean` · _default `true`_
    Applies outer borders to the editor container and bars (default: true).
- **`showLanguage`** · `boolean` · _default `true`_
    Shows the label with the language name on the bar.
- **`actions`** · `SiremCodeEditorAction[]` · _default `[]`_
    Additional buttons and actions for the top bar.
- **`enableSuggestions`** · `boolean` · _default `true`_
    Enables the autocomplete overlay and smart suggestions.
- **`variables`** · `SiremCodeVariable[] | Record<string, unknown>` · _default `[]`_
    Variables and properties for autocompletion and suggestions. Accepts an array of `SiremCodeVariable` or a plain JS/JSON object.
- **`suggestionsHoverDelayMs`** · `number` · _default `2000`_
    Hover delay in milliseconds to show the explanatory overlay when hovering over a suggestion (default: 2000 ms).
- **`fullMode`** · `boolean` · _default `false`_
    Enables the Full / IDE Workbench mode with sidebars and status bar.
- **`hasSidebarStart`** · `boolean` · _default `true`_
    Indicates whether the left sidebar is enabled in Full mode.
- **`sidebarStartCollapsible`** · `boolean` · _default `true`_
    Whether the left sidebar can be collapsed.
- **`sidebarStartCollapsed`** · `boolean` · _default `false`_
    Collapse state of the left sidebar.
- **`sidebarStartWidth`** · `number` · _default `260`_
    Width in pixels of the left sidebar.
- **`sidebarStartTitle`** · `string` · _default `'Variables / Esquemas'`_
    Title of the left sidebar.
- **`hasSidebarEnd`** · `boolean` · _default `true`_
    Indicates whether the right sidebar is enabled in Full mode.
- **`sidebarEndCollapsible`** · `boolean` · _default `true`_
    Whether the right sidebar can be collapsed.
- **`sidebarEndCollapsed`** · `boolean` · _default `false`_
    Collapse state of the right sidebar.
- **`sidebarEndWidth`** · `number` · _default `280`_
    Width in pixels of the right sidebar.
- **`sidebarEndTitle`** · `string` · _default `'Propiedades / Detalle'`_
    Title of the right sidebar.
- **`hasPanelBottom`** · `boolean` · _default `true`_
    Indicates whether the bottom panel is enabled in Full mode.
- **`panelBottomCollapsible`** · `boolean` · _default `true`_
    Whether the bottom panel can be collapsed.
- **`panelBottomCollapsed`** · `boolean` · _default `true`_
    Collapse state of the bottom panel.
- **`panelBottomHeight`** · `number` · _default `160`_
    Height in pixels of the bottom panel.
- **`panelBottomTitle`** · `string` · _default `'Consola / Salida'`_
    Title of the bottom panel.
- **`showStatusBar`** · `boolean` · _default `true`_
    Shows the bottom status bar in Full mode.
- **`floatingRightActions`** · `SiremCodeEditorAction[]` · _default `[]`_
    Floating actions on the right side of the editor.
- **`floatingBottomActions`** · `SiremCodeEditorAction[]` · _default `[]`_
    Floating actions on the bottom side of the editor.
- **`floatingTopActions`** · `SiremCodeEditorAction[]` · _default `[]`_
    Floating actions on the top side of the editor.
- **`showFloatingRight`** · `boolean` · _default `false`_
    Enables the right floating panel (or activates if it contains actions).
- **`showFloatingBottom`** · `boolean` · _default `false`_
    Enables the bottom floating panel (or activates if it contains actions).
- **`showFloatingTop`** · `boolean` · _default `false`_
    Enables the top floating panel (or activates if it contains actions).
- **`floatingRightOffset`** · `number | null`
    Custom offset or padding for the right floating panel in px.
- **`floatingBottomOffset`** · `number | null`
    Custom offset or padding for the bottom floating panel in px.
- **`floatingTopOffset`** · `number | null`
    Custom offset or padding for the top floating panel in px.
- **`contextMenuItems`** · `SiremCodeEditorContextAction[]` · _default `[]`_
    Custom items for the right-click context menu.

#### Outputs

- **`actionClick`** · `SiremCodeEditorAction`
    Emits when clicking a configured action on the bar.
    - **Returns:**
      - `id` · `string` — Unique action identifier.
      - `label?` · `string` — Visible text on the button.
      - `icon?` · `string` — Flaticon UIcons icon name or class (e.g. `fi-rr-copy`, `fi-rr-trash`).
      - `title?` · `string` — Descriptive text for the native `title` attribute.
      - `ariaLabel?` · `string` — Accessible label for screen readers (`aria-label`).
      - `disabled?` · `boolean` — Disables the action.
      - `handler?` · `(editor: SiremCodeEditor) => void;` — Handler executed when clicking the button. Receives the editor instance.

#### Types & schemas

- **`SiremCodeLanguage`** · _union_
    Language used to highlight the code.
    - **Definition:** `'html' | 'typescript' | 'javascript' | 'json' | 'css'`
    - `html` — HTML markup (useful for component examples).
    - `typescript` — TypeScript. It is the default value.
    - `javascript` — JavaScript.
    - `json` — JSON, with collapsible keys.
    - `css` — Style sheets.
- **`SiremCodeEditorAction`** · _interface_
    Configurable action or button on the editor top bar.
    - **Fields:**
        - `id` · `string` — Unique action identifier.
        - `label?` · `string` — Visible text on the button.
        - `icon?` · `string` — Flaticon UIcons icon name or class (e.g. `fi-rr-copy`, `fi-rr-trash`).
        - `title?` · `string` — Descriptive text for the native `title` attribute.
        - `ariaLabel?` · `string` — Accessible label for screen readers (`aria-label`).
        - `disabled?` · `boolean` — Disables the action.
        - `handler?` · `(editor: SiremCodeEditor) => void;` — Handler executed when clicking the button. Receives the editor instance.
- **`SiremCodeVariable`** · _interface_
    Variable available for editor autocompletion and suggestions.
    - **Fields:**
        - `name` · `string` — Variable name (e.g. `paciente`, `usuario`, `pedido`).
        - `type?` · `string` — Readable type (e.g. `Paciente`, `string`, `number`, `object`).
        - `detail?` · `string` — Detail or short signature shown to the right in the suggestion.
        - `description?` · `string` — Description or documentation explained in the help overlay.
        - `example?` · `string` — Code example or typical value.
        - `properties?` · `SiremCodeVariableProperty[]` — Child properties of the variable.
- **`SiremCodeEditorContextAction`** · _interface_
    Action for the code editor context menu.
    - **Fields:**
        - `id` · `string` — Unique identifier of the item.
        - `label` · `string` — Visible label in the menu.
        - `icon?` · `string` — Optional Flaticon UIcons icon (e.g. `fi-rr-copy`).
        - `shortcut?` · `string` — Visual keyboard shortcut (e.g. `Ctrl+C`).
        - `separator?` · `boolean` — Shows a divider line above this item.
        - `disabled?` · `boolean` — Disables the option.
        - `handler?` · `(editor: SiremCodeEditor) => void;` — Handler executed when clicking the option.
- **`SiremCodeVariableProperty`** · _interface_
    Property of a variable for multilevel autocompletion.
    - **Fields:**
        - `name` · `string` — Property name (e.g. `nombre`, `edad`, `direccion`).
        - `type?` · `string` — Readable type (e.g. `string`, `number`, `boolean`, `object`, `function`).
        - `detail?` · `string` — Detail or short signature shown to the right in the suggestion.
        - `description?` · `string` — Description or documentation explained in the help overlay.
        - `example?` · `string` — Code example or typical value.
        - `properties?` · `SiremCodeVariableProperty[]` — Nested properties when the value is an object.

### `SiremCollapsible`

Selector: `sirem-collapsible` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/collapsible)

Collapsible section with clickable header and projected content. - `variant="card"` (default) draws the Bento frame: border, radius and shadow. `variant="plain"` leaves only the header and the content, with no frame…

#### Inputs

- **`title`** · `string` · _required_
    Header text.
- **`subtitle`** · `string | null`
    Secondary line under the title.
- **`icon`** · `string | null`
    Icon CSS class (e.g. `fi fi-rr-user`).
- **`open`** · `boolean` · _default `false`_
    Open state (two-way).
- **`variant`** · `SiremCollapsibleVariant` · _default `'card'`_
    With card frame (`card`) or without it (`plain`).
    - **Values:**
      - `card` — With frame, card background and divided header.
      - `plain` — No frame: only the header and the body.
- **`background`** · `boolean` · _default `true`_
    Own surface; `false` leaves the body transparent.
- **`disabled`** · `boolean` · _default `false`_
    Blocks opening and closing the section.

#### Outputs

- **`opened`** · `void`
    Emitted when it opens.
    - **Returns:** Emits no data: the event carries no payload.
- **`closed`** · `void`
    Emitted when it closes.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremCollapsibleVariant`** · _union_
    Visual frame of the collapsible section.
    - **Definition:** `'card' | 'plain'`
    - `card` — With frame, card background and divided header.
    - `plain` — No frame: only the header and the body.

### `SiremCollapsibleGroup`

Selector: `sirem-collapsible-group` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/collapsible)

Grouper of `sirem-collapsible` sections. - With `[accordion]="true"` (default) only **one section stays open**: opening one, the group closes the others…

#### Inputs

- **`accordion`** · `boolean` · _default `true`_
    Only one section open at a time (accordion behavior).

### `SiremConfirmDialog`

Selector: `sirem-confirm-dialog` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/confirm-dialog)

Yes/no confirmation dialog (equivalent to `BoolModalFormDynamicComponent`): delete patient, void invoice, confirm bulk send… Usage:

#### Inputs

- **`open`** · `boolean` · _default `false`_
    Controls the visibility of the dialog, with two-way binding.
- **`title`** · `string` · _default `'Confirmar acción'`_
    Dialog title.
- **`message`** · `string` · _default `'¿Deseas continuar?'`_
    Main question.
- **`detail`** · `string` · _default `''`_
    Clarification or consequence below the message; empty hides it.
- **`confirmLabel`** · `string`
    Confirmation button text. If omitted, uses the `common.confirm` translation.
- **`cancelLabel`** · `string`
    Cancellation button text. If omitted, uses the `common.cancel` translation.
- **`variant`** · `'primary' | 'danger'` · _default `'primary'`_
    Style of the main button: `primary` or `danger`.
    - **Values:**
      - `primary` — Primary action. It is the default value.
      - `danger` — Destructive action, in red.

#### Outputs

- **`confirmed`** · `void`
    Emitted on confirm; the dialog closes.
    - **Returns:** Emits no data: the event carries no payload.
- **`cancelled`** · `void`
    Emitted on cancel or close without confirming.
    - **Returns:** Emits no data: the event carries no payload.

### `SiremCountdown`

Selector: `sirem-countdown` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/countdown)

Countdown timer with two modes and several remaining-time indicators. - **By duration**: `[duration]="300"` (seconds) starts the countdown from that time. It is the default mode (300 s = 05:00)…

#### Inputs

- **`duration`** · `number` · _default `300`_
    Initial duration in seconds for the normal countdown mode. Ignored when `target` is a valid date/time.
- **`target`** · `Date | string | number | null`
    Target date/time for the countdown by time (`Date`, timestamp in milliseconds or text parseable by `Date`). When valid, it takes priority over `duration`.
- **`indicator`** · `SiremCountdownIndicator` · _default `'linear'`_
    Visual indicator of remaining time: no indicator, linear bar or circular ring.
- **`size`** · `SiremCountdownSize` · _default `'md'`_
    Countdown size (`sm`, `md` or `lg`).
- **`tone`** · `SiremCountdownTone` · _default `'default'`_
    Color tone for the indicator and digits.
- **`format`** · `SiremCountdownFormat` · _default `'auto'`_
    Digits format: automatic (hh:mm:ss when hours are present), mm:ss or hh:mm:ss.
- **`label`** · `string` · _default `''`_
    Optional visible label (e.g. "Offer ends in").
- **`criticalThreshold`** · `number` · _default `0.2`_
    Remaining ratio (0–1) at which the critical state is triggered ("running out"). `0` disables the automatic warning.

#### Outputs

- **`finished`** · `void`
    Emitted once when the countdown reaches zero.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremCountdownIndicator`** · _union_
    Visual indicator of the countdown progress.
    - **Definition:** `'none' | 'linear' | 'circular'`
    - `none`
    - `linear`
    - `circular`
- **`SiremCountdownSize`** · _union_
    Countdown size.
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm`
    - `md`
    - `lg`
- **`SiremCountdownTone`** · _union_
    Color tone for the indicator and digits.
    - **Definition:** `'default' | 'accent' | 'success' | 'warning' | 'danger'`
    - `default`
    - `accent`
    - `success`
    - `warning`
    - `danger`
- **`SiremCountdownFormat`** · _union_
    Format of the remaining time digits.
    - **Definition:** `'auto' | 'mm:ss' | 'hh:mm:ss'`
    - `auto`
    - `mm:ss`
    - `hh:mm:ss`

### `SiremDataTable`

Selector: `sirem-data-table` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/data-table)

Standardized listing table (patients, third parties, invoices, products, amortizations…). Sortable, with optional selection, horizontal scroll on mobile and typed cells (avatar, badge, currency…). Usage:

#### Inputs

- **`columns`** · `SiremTableColumn[]` · _required_
    Column definition (key, title, type, alignment…).
- **`rows`** · `Record<string, unknown>[]` · _required_
    Rows to display; values are read by the key of each column.
- **`trackKey`** · `string` · _default `'id'`_
    Key that identifies each row (tracking and selection).
- **`selectable`** · `boolean` · _default `false`_
    Adds a checkbox column for multiple selection.
- **`sortable`** · `boolean` · _default `true`_
    Allows sorting by pressing a column header.
- **`rowClickable`** · `boolean` · _default `true`_
    Highlights the rows and emits `rowClicked` when they are pressed.
- **`emptyText`** · `string`
    Text displayed when `rows` is empty. If omitted, uses the `common.noResults` translation.
- **`currencyCode`** · `string` · _default `'COP'`_
    Currency of columns of type `currency` (`COP`, `EUR`…).
- **`selection`** · `unknown[]` · _default `[]`_
    Keys (`trackKey`) of the selected rows.

#### Outputs

- **`rowClicked`** · `Record<string, unknown>`
    Emitted with the clicked row (with `rowClickable`).
    - **Returns:** Object of the clicked row, as-is (its keys).

#### Types & schemas

- **`SiremTableColumn`** · _interface_
    How a table column value is rendered.
    - **Fields:**
        - `key` · `string`
        - `label` · `string`
        - `kind?` · `SiremColumnKind`
        - `align?` · `'left' | 'center' | 'right'`
        - `badgeTones?` · `Record<string, SiremBadgeTone>` — Value → tone map (for kind 'badge').
        - `subKey?` · `string` — Optional key for a faint second line under the value (text/number/date/currency).
- **`SiremColumnKind`** · _union_
    How a table column value is rendered.
    - **Definition:** `'text' | 'number' | 'badge' | 'avatar' | 'date' | 'currency'`
    - `text` — Text as is. It is the default value.
    - `number` — Numeric, with thousands separator.
    - `badge` — Label with the tone of the column.
    - `avatar` — Name with avatar.
    - `date` — Formatted date.
    - `currency` — Amount in the currency indicated by the column.
- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.

### `SiremDate`

Selector: `sirem-date-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/date)

Date field with popup calendar in overlay (ISO `yyyy-MM-dd` value)...

#### Inputs

- **`value`** · `string | null`
    Date in ISO `yyyy-MM-dd`.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`mask`** · `SiremMaskPattern | null` · _default `'00/00/0000'`_
    Input mask for manual date (defaults to '00/00/0000').
- **`placeholder`** · `string` · _default `'dd/mm/aaaa'`_
    Help text when there is no date (`dd/mm/aaaa`).
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`min`** · `string | null`
    Minimum selectable date, in ISO `yyyy-MM-dd`.
- **`max`** · `string | null`
    Maximum selectable date, in ISO `yyyy-MM-dd`.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.

#### Types & schemas

- **`SiremMaskPattern`** · _alias_
    Mask pattern: tokenized string, RegExp, or advanced configuration.
    - **Definition:** `string | RegExp | SiremMaskConfig`
- **`SiremMaskConfig`** · _interface_
    Advanced mask configuration for inputs.
    - **Fields:**
        - `pattern` · `string | RegExp` — Mask pattern with tokens (e.g. '00/00/0000', '(000) 000-0000') or RegExp.
        - `tokens?` · `Record<string, RegExp>` — Custom map of wildcard tokens to RegExp.
        - `unmask?` · `boolean` — If true, the value without fixed characters is synchronized.

### `SiremDateChip`

Selector: `sirem-date-chip` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/date-chip)

Large date chip (Bento reference): initial of the weekday on top and the number highlighted below. Used in a row, as a quick day selector…

#### Inputs

- **`day`** · `string | number` · _required_
    Day number (text or number; accepts suffixes like `12+`).
- **`weekday`** · `string | null`
    Week initial/abbreviation (`L`, `Ma`, `Mié`…).
- **`active`** · `boolean` · _default `false`_
    Selected day.
- **`dot`** · `boolean` · _default `false`_
    Status dot (day with events or reminder).
- **`size`** · `SiremDateChipSize` · _default `'md'`_
    Size: `md` (default) or `lg`.
    - **Values:**
      - `md` — Base. It is the default value.
      - `lg` — Highlighted: taller and with the day in a large size.
- **`ariaLabel`** · `string | null`
    Accessible name when `day` and `weekday` are not enough.

#### Outputs

- **`pressed`** · `void`
    Emitted when pressing the chip.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremDateChipSize`** · _union_
    Date chip size.
    - **Definition:** `'md' | 'lg'`
    - `md` — Base. It is the default value.
    - `lg` — Highlighted: taller and with the day in a large size.

### `SiremDatepicker`

Selector: `sirem-datepicker-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/datepicker)

Date picker (appointments, birth, due dates…). ISO value `yyyy-MM-dd`.

#### Inputs

- **`value`** · `string | null`
    Selected date in ISO `yyyy-MM-dd`, with two-way binding.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`min`** · `string | null`
    Minimum selectable date, in ISO `yyyy-MM-dd`.
- **`max`** · `string | null`
    Maximum selectable date, in ISO `yyyy-MM-dd`.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.

### `SiremDrawer`

Selector: `sirem-drawer` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/drawer)

Sliding side panel (schedule navigation, patient detail, advanced filters…). On mobile it takes up almost the full width.

#### Inputs

- **`open`** · `boolean` · _default `false`_
    Open state, with two-way binding.
- **`title`** · `string` · _default `''`_
    Header title.
- **`side`** · `'left' | 'right'` · _default `'right'`_
    Side the panel enters from: `left` or `right`.
    - **Values:**
      - `left` — Enters from the left edge.
      - `right` — Enters from the right edge. It is the default value.
- **`closeLabel`** · `string`
    Accessible label of the close button. If omitted, uses the `overlay.closePanel` translation.

#### Outputs

- **`closed`** · `void`
    Emitted when it closes.
    - **Returns:** Emits no data: the event carries no payload.

### `SiremDuotoneIcon`

Selector: `sirem-duotone-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/duotone-icon)

Generic duotone icon (two-layer inline SVG). Duotone pattern (same in Streamline Ultimate Duotone and Phosphor Duotone): - Layer 1 with `opacity="0.2"` (faint fill). - Layer 2 solid (main stroke/shape)…

#### Inputs

- **`svg`** · `string` · _required_
    Full SVG of the icon (must use fill="currentColor" + an opacity="0.2" layer).
- **`size`** · `number` · _default `24`_
    Icon size in px.
- **`label`** · `string | null`
    Accessible name; without it the icon is decorative (`aria-hidden`).

### `SiremDynamicForm`

Selector: `sirem-dynamic-form` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/dynamic-form)

Configuration-driven dynamic form (equivalent to `lo-form-dynamic`, compatible with the Lion form-builder JSON)…

#### Inputs

- **`fields`** · `SiremFormNode[]` · _required_
    Form node tree (fields, groups, tables and HTML).
- **`values`** · `Record<string, unknown>`
    Values by key, with two-way binding.
- **`autosave`** · `boolean` · _default `false`_
    Emits values with ~400 ms debounce (autosaveable histories).
- **`showActions`** · `boolean` · _default `true`_
    Shows the footer with the submit and cancel buttons.
- **`submitLabel`** · `string`
    Submit button text. If omitted, uses the `form.submit` translation.
- **`cancelLabel`** · `string`
    Cancellation button text. If omitted, uses the `form.cancel` translation.

#### Outputs

- **`submitted`** · `Record<string, unknown>`
    Emits the values on pressing submit (only if the form is valid).
    - **Returns:** `values` of the form, already validated.
- **`cancelled`** · `void`
    Emitted when pressing cancel.
    - **Returns:** Emits no data: the event carries no payload.
- **`valueChanged`** · `Record<string, unknown>`
    Emits the values on every change (debounced if `autosave`).
    - **Returns:** Current `values` of the form.

#### Types & schemas

- **`SiremFormNode`** · _alias_
    Cell rows: `html` headers or fields (flat keys, may contain dots).
    - **Definition:** `SiremFieldConfig | SiremGroupConfig | SiremTableConfig | SiremHtmlConfig`
- **`SiremFieldConfig`** · _interface_
    Control type of the dynamic form.
    - **Fields:**
        - `key` · `string`
        - `type` · `SiremFieldType`
        - `label?` · `string`
        - `placeholder?` · `string`
        - `hint?` · `string`
        - `span?` · `number` — Legacy: columns 1-12 (use `column` instead).
        - `column?` · `string[]` — Lion-style width: `["md-4"]`, `["md-6","lg-4"]`, `["md-12"]`…
        - `required?` · `boolean`
        - `isRequired?` · `boolean` — Lion alias of `required`.
        - `disabled?` · `boolean`
        - `options?` · `SiremSelectOption[]` — Static options (with `type: "text"` → autocomplete).
        - `strictOptions?` · `boolean` — Only accepts values from the list → it behaves as a select.
        - `isStrict?` · `boolean` — Alias of `strictOptions`.
        - `multiple?` · `boolean` — Multi-select with chips (`value` is an array).
        - `isMultiple?` · `boolean` — Alias of `multiple`.
        - `optionsEndpoint?` · `string` — GET URL that returns `{ objects: [...] }`.
        - `endpointOptions?` · `string` — Alias of `optionsEndpoint`.
        - `optionsParams?` · `Record<string, unknown>` — Query params of the endpoint.
        - `optionsEndpointParams?` · `Record<string, unknown>` — Lion alias: `optionsEndpointParams`.
        - `optionsMapper?` · `SiremOptionsMapper` — Converts each remote element into `{ value, label }`.
        - `optionsResponsePath?` · `string | null` — Dot path to the options array in the remote response.
        - `optionsValuesParam?` · `string | null` — Query param to fetch current value labels (`'value'` by default).
        - `optionsValuesEndpoint?` · `string | null` — Optional endpoint for current value labels.
        - `optionsValuesResponsePath?` · `string | null` — Optional response path for current value labels.
        - `optionsPaginated?` · `boolean` — Enables paginated loading when reaching the end of the options.
        - `optionsPageParam?` · `string` — Page query param (`$page` by default).
        - `optionsSizeParam?` · `string` — Page size query param (`$size` by default).
        - `optionsPageSize?` · `number` — Page size when `optionsPaginated` is enabled.
        - `optionsPageStart?` · `number` — First page (1 by default).
        - `optionsSearchParam?` · `string | null` — Remote search query param (e.g. `'search'`).
        - `prefixIcon?` · `string` — Leading icon (class `fi fi-rr-user`).
        - `suffixIcon?` · `string` — Trailing icon (class `fi fi-rr-eye`).
        - `rows?` · `number`
        - `min?` · `number | string`
        - `max?` · `number | string`
- **`SiremGroupConfig`** · _interface_
    HTML of the cell/header (sanitized on render).
    - **Fields:**
        - `type` · `'group'`
        - `key?` · `string`
        - `label?` · `string`
        - `description?` · `string`
        - `column?` · `string[]`
        - `children` · `SiremFormNode[]`
- **`SiremTableConfig`** · _interface_
    HTML of the cell/header (sanitized on render).
    - **Fields:**
        - `type` · `'table'`
        - `key` · `string`
        - `column?` · `string[]`
        - `tableChildren` · `SiremTableCell[][]` — Cell rows: `html` headers or fields (flat keys, may contain dots).
- **`SiremHtmlConfig`** · _interface_
    Trailing icon (class `fi fi-rr-eye`).
    - **Fields:**
        - `type` · `'html'`
        - `label` · `string` — HTML of the cell/header (sanitized on render).
- **`SiremFieldType`** · _union_
    Control type of the dynamic form.
    - **Definition:** `'text' | 'number' | 'email' | 'password' | 'tel' | 'textarea' | 'select' | 'date' | 'switch' | 'checkbox' | 'radio' | 'image' | 'search'`
    - `text` — Free text. It is the default value.
    - `number` — Numeric.
    - `email` — Email.
    - `password` — Password.
    - `tel` — Phone.
    - `textarea` — Long text on several lines.
    - `select` — Strict list: only accepts one value from `options`.
    - `date` — Date.
    - `switch` — Boolean switch.
    - `checkbox` — Boolean checkbox.
    - `radio` — Single option.
    - `image` — Image upload.
    - `search` — Search field with filtering.
- **`SiremSelectOption`** · _interface_
    Dropdown option: internal value and visible text.
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`
- **`SiremOptionsMapper`** · _alias_
    Converts each element of `objects` into a listing option.
    - **Definition:** `(item: unknown) => SiremSelectOption`
- **`SiremTableCell`** · _alias_
    Cell rows: `html` headers or fields (flat keys, may contain dots).
    - **Definition:** `SiremFieldConfig | SiremHtmlConfig`

### `SiremEmptyState`

Selector: `sirem-empty-state` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/empty-state)

Empty state for listings (no patients, no filter results…).

#### Inputs

- **`title`** · `string`
    Headline of the empty state. If omitted, uses the `common.noResults` translation.
- **`description`** · `string` · _default `''`_
    Supporting text below the headline; it may be left empty.

### `SiremFiIcon`

Selector: `sirem-fi-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/fi-icon)

Wrapper for Flaticon UIcons (icon font)…

#### Inputs

- **`name`** · `string` · _required_
    Icon suffix without the `fi-` prefix. E.g.: `rr-user`, `sr-book`, `brands-facebook`.
- **`size`** · `number` · _default `20`_
    Size in px (font-size of the icon font).
- **`label`** · `string | null`
    If provided, the icon is decorative→accessible (role="img").

### `SiremFieldGroup`

Selector: `sirem-field-group` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/field-group)

Field group with a title (equivalent to `lib-group-field-dynamic`): groups related fields inside a form and lays them out in the 12-column grid using the `span` of each field (see `sirem-dynamic-…

#### Inputs

- **`title`** · `string` · _default `''`_
    Title of the field group.
- **`description`** · `string` · _default `''`_
    Supporting text below the title.

### `SiremImageUpload`

Selector: `sirem-image-upload-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/image-upload)

Image upload with preview (patient photo, logo, QR…). The value is the image as a data-URL ready to preview/send.

#### Inputs

- **`value`** · `string | null`
    Chosen image (data URL or path), with two-way binding.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`placeholder`** · `string` · _default `'Toca para subir una imagen'`_
    Empty state text of the upload area.
- **`hint`** · `string` · _default `'PNG o JPG'`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`accept`** · `string` · _default `'image/*'`_
    Types accepted by the file picker (`image/*`, `.png`…).
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.

### `SiremInput`

Selector: `sirem-input-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/input)

Text field with built-in autocomplete (two-way with `[(value)]`). - Without `options`: normal input…

#### Inputs

- **`value`** · `string | number | (string | number)[] | null`
    Field value (text, number or array in multi-select), with two-way binding.
- **`mask`** · `SiremMaskPattern | null`
    Configurable mask for the field (string pattern with tokens, RegExp, or SiremMaskConfig).
- **`type`** · `SiremInputType` · _default `'text'`_
    Native control type: `text`, `number`, `email`, `password`, `tel` or `url`.
    - **Values:**
      - `text` — Free text. It is the default value.
      - `number` — Numeric: uses `min`/`max` and the numeric keypad.
      - `email` — Email: keyboard and browser validation.
      - `password` — Password: the text is hidden.
      - `tel` — Phone: numeric keypad.
      - `url` — Web address with basic validation.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`placeholder`** · `string` · _default `''`_
    Help text that appears while the field is empty.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.
- **`readonly`** · `boolean` · _default `false`_
    Read only: it can be focused and copied, but not edited.
- **`min`** · `number | null`
    Minimum value with `type="number"`.
- **`max`** · `number | null`
    Maximum value with `type="number"`.
- **`options`** · `SiremSelectOption[]` · _default `[]`_
    Static autocomplete options.
- **`optionsEndpoint`** · `string | null`
    GET URL that returns `{ objects: [...] }` (or a plain array).
- **`endpointOptions`** · `string | null`
    Alias of `optionsEndpoint`.
- **`optionsParams`** · `Record<string, unknown>`
    Query params of the endpoint.
- **`optionsEndpointParams`** · `Record<string, unknown> | null`
    Alias of `optionsParams` (Lion format: `optionsEndpointParams`).
- **`optionsResponsePath`** · `string | null`
    Dot path to the array inside the response (e.g. `"items"`, `"result.objects"`, `"data.items"`). Undefined accepts a direct array or `{ objects: [...] }`.
- **`optionsMapper`** · `SiremOptionsMapper | null`
    Converts each remote element into `{ value, label }`.
- **`optionsValuesParam`** · `string | null` · _default `'value'`_
    Query param to fetch labels for the current selected values (single or multiple). `'value'` by default; `null` disables the lookup.
- **`optionsValuesEndpoint`** · `string | null`
    Optional URL to fetch current value labels. When omitted, the same `optionsEndpoint` is used.
- **`optionsValuesResponsePath`** · `string | null`
    Response path for current value labels; defaults to `optionsResponsePath` (accepts an array or a `{ value: label }` map).
- **`optionsPaginated`** · `boolean` · _default `false`_
    Enables loading more pages when reaching the end of the list.
- **`optionsPageParam`** · `string` · _default `'$page'`_
    Page query param (`$page` by default).
- **`optionsSizeParam`** · `string` · _default `'$size'`_
    Page size query param (`$size` by default).
- **`optionsPageSize`** · `number` · _default `20`_
    Requested page size when `optionsPaginated` is enabled.
- **`optionsPageStart`** · `number` · _default `1`_
    First page number (1 by default; use 0 for 0-based APIs).
- **`optionsSearchParam`** · `string | null`
    Remote search query param (e.g. `'search'`). When set, typing queries the endpoint again with debounce and restarts pagination. When omitted, filtering is local.
- **`strictOptions`** · `boolean` · _default `false`_
    Only accepts values from the list → it behaves as a select.
- **`isStrict`** · `boolean` · _default `false`_
    Alias of `strictOptions`.
- **`multiple`** · `boolean` · _default `false`_
    Multi-select with chips (`value` is an array).
- **`isMultiple`** · `boolean` · _default `false`_
    Alias of `multiple`.
- **`prefixIcon`** · `string` · _default `''`_
    Leading icon (class `fi fi-rr-user`). Reserves space on the left.
- **`suffixIcon`** · `string` · _default `''`_
    Trailing icon (class `fi fi-rr-eye`). Reserves space on the right.

#### Types & schemas

- **`SiremMaskPattern`** · _alias_
    Mask pattern: tokenized string, RegExp, or advanced configuration.
    - **Definition:** `string | RegExp | SiremMaskConfig`
- **`SiremInputType`** · _union_
    Native type of the field (`type` attribute of the HTML input).
    - **Definition:** `'text' | 'number' | 'email' | 'password' | 'tel' | 'url'`
    - `text` — Free text. It is the default value.
    - `number` — Numeric: uses `min`/`max` and the numeric keypad.
    - `email` — Email: keyboard and browser validation.
    - `password` — Password: the text is hidden.
    - `tel` — Phone: numeric keypad.
    - `url` — Web address with basic validation.
- **`SiremSelectOption`** · _interface_
    Dropdown option: internal value and visible text.
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`
- **`SiremOptionsMapper`** · _alias_
    Converts each element of `objects` into a listing option.
    - **Definition:** `(item: unknown) => SiremSelectOption`
- **`SiremMaskConfig`** · _interface_
    Advanced mask configuration for inputs.
    - **Fields:**
        - `pattern` · `string | RegExp` — Mask pattern with tokens (e.g. '00/00/0000', '(000) 000-0000') or RegExp.
        - `tokens?` · `Record<string, RegExp>` — Custom map of wildcard tokens to RegExp.
        - `unmask?` · `boolean` — If true, the value without fixed characters is synchronized.

### `SiremInvoiceEditor`

Selector: `sirem-invoice-editor` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/invoice-editor)

Sales invoice editor: header (customer, number, dates, notes), editable lines with VAT and per-line discount, and totals summary.

#### Inputs

- **`saveLabel`** · `string`
    Save button text. If omitted, uses the `invoice.save` translation.
- **`cancelLabel`** · `string`
    Cancel button text. If omitted, uses the `invoice.cancel` translation.
- **`draft`** · `SiremInvoiceDraft` · _default `siremEmptyInvoice()`_
    Editable state of the invoice (two-way with `[(draft)]`).
- **`customers`** · `SiremInvoiceCustomer[]` · _default `[]`_
    Customers available in the header select.
- **`nextNumber`** · `string` · _default `''`_
    Suggested sequential number when there is no number.
- **`taxRates`** · `number[]` · _default `[0, 5, 19]`_
    VAT rates offered per line.
- **`currency`** · `string` · _default `'COP'`_
    ISO code of the currency format (`siremMoney`).
- **`status`** · `SiremInvoiceStatus` · _default `'draft'`_
    Tax status shown in the pill.
    - **Values:**
      - `draft` — Draft: still editable.
      - `issued` — Emitted: it stops being editable.
      - `void` — Cancelled.
- **`loading`** · `boolean` · _default `false`_
    Blocks the Save button while it persists.

#### Outputs

- **`saved`** · `SiremInvoiceDraft`
    Valid invoice ready to persist.
    - **Returns:**
      - `number` · `string` — Invoice number.
      - `customerId` · `string | number | null` — Selected customer (`value` of `customers`).
      - `issueDate` · `string` — Issue date `yyyy-mm-dd`.
      - `dueDate` · `string` — Due date `yyyy-mm-dd`.
      - `notes` · `string` — Free-form footer notes.
      - `lines` · `SiremInvoiceLine[]` — Invoice lines.
- **`cancelled`** · `void`
    Changes are discarded (the draft goes back to empty).
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremInvoiceDraft`** · _interface_
    Header + invoice line items (what the component edits and emits).
    - **Fields:**
        - `number` · `string` — Invoice number.
        - `customerId` · `string | number | null` — Selected customer (`value` of `customers`).
        - `issueDate` · `string` — Issue date `yyyy-mm-dd`.
        - `dueDate` · `string` — Due date `yyyy-mm-dd`.
        - `notes` · `string` — Free-form footer notes.
        - `lines` · `SiremInvoiceLine[]` — Invoice lines.
- **`SiremInvoiceCustomer`** · _interface_
    Customer / third party being invoiced. `value` is the id from your domain.
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`
        - `taxId?` · `string` — Secondary NIT / CC / company name.
- **`SiremInvoiceStatus`** · _union_
    Tax status of the document.
    - **Definition:** `'draft' | 'issued' | 'void'`
    - `draft` — Draft: still editable.
    - `issued` — Emitted: it stops being editable.
    - `void` — Cancelled.
- **`SiremInvoiceLine`** · _interface_
    Invoice line item.
    - **Fields:**
        - `id` · `string` — Line identifier.
        - `description` · `string` — Invoiced line item.
        - `quantity` · `number` — Quantity.
        - `unitPrice` · `number` — Unit price before taxes.
        - `discount` · `number` — Per-line discount as a percentage (0–100).
        - `taxRate` · `number` — VAT rate as a percentage (0, 5, 19…).

### `SiremLangToggle`

Selector: `sirem-lang-toggle`

Compact language switcher for headers and toolbars. Toggles between available languages (by default 'es' and 'en') or displays options according to the service configuration. Usage:

#### Inputs

- **`compact`** · `boolean` · _default `false`_
    No documentation.

### `SiremList`

Selector: `sirem-list` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/list)

Simple list of rows (title + subtitle + icon/avatar + badge). Lightweight alternative to the table for mobile and panels. Usage:

#### Inputs

- **`items`** · `SiremListItem[]` · _required_
    Elements to show (title, subtitle, icon, avatar…).
- **`dividers`** · `boolean` · _default `true`_
    Separators between rows.
- **`emptyText`** · `string` · _default `'Sin elementos.'`_
    Text shown when `items` is empty.

#### Outputs

- **`itemPressed`** · `SiremListItem`
    Emitted with the clicked element.
    - **Returns:**
      - `title` · `string` — Main text of the row.
      - `subtitle?` · `string` — Secondary line under the title.
      - `meta?` · `string` — Text on the right (time, value…).
      - `icon?` · `string` — CSS class of the leading icon (e.g. `fi fi-rr-user`).
      - `svg?` · `string` — Leading inline SVG (duotone / streamline). Precedence over `icon`.
      - `avatarName?` · `string` — Shows an avatar with these initials instead of an icon.
      - `avatarSrc?` · `string | null` — Avatar URL, used together with `avatarName`.
      - `badge?` · `string` — Text of the badge on the right.
      - `badgeTone?` · `SiremBadgeTone` — Badge color (`neutral` if omitted).
      - `chevron?` · `boolean` — Shows chevron › on the right.
      - `disabled?` · `boolean` — Dims the row and blocks the press.
      - `value?` · `any` — Free-form data returned in `itemPressed`.

#### Types & schemas

- **`SiremListItem`** · _interface_
    List row.
    - **Fields:**
        - `title` · `string` — Main text of the row.
        - `subtitle?` · `string` — Secondary line under the title.
        - `meta?` · `string` — Text on the right (time, value…).
        - `icon?` · `string` — CSS class of the leading icon (e.g. `fi fi-rr-user`).
        - `svg?` · `string` — Leading inline SVG (duotone / streamline). Precedence over `icon`.
        - `avatarName?` · `string` — Shows an avatar with these initials instead of an icon.
        - `avatarSrc?` · `string | null` — Avatar URL, used together with `avatarName`.
        - `badge?` · `string` — Text of the badge on the right.
        - `badgeTone?` · `SiremBadgeTone` — Badge color (`neutral` if omitted).
        - `chevron?` · `boolean` — Shows chevron › on the right.
        - `disabled?` · `boolean` — Dims the row and blocks the press.
        - `value?` · `any` — Free-form data returned in `itemPressed`.
- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.

### `SiremModal`

Selector: `sirem-modal` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/modal)

Generic modal dialog (CRUD without reloading the page: equivalent to `ElementModalFormDynamicComponent`)…

#### Inputs

- **`open`** · `boolean` · _default `false`_
    Open state, with two-way binding.
- **`title`** · `string` · _default `''`_
    Dialog title and accessible name of the panel.
- **`size`** · `SiremModalSize` · _default `'md'`_
    Maximum width: `sm`, `md` (default), `lg` or `xl`.
    - **Values:**
      - `sm` — 28 rem maximum width. Confirmations.
      - `md` — 36 rem. Short forms. It is the default value.
      - `lg` — 48 rem. Wide content or tables.
      - `xl` — 64 rem. Very dense views.
- **`closeLabel`** · `string`
    Accessible label of the close button. If omitted, uses the `overlay.closeDialog` translation.
- **`persistent`** · `boolean` · _default `false`_
    If true, the backdrop and Escape do not close it.
- **`backdropClose`** · `boolean` · _default `true`_
    Close on click outside the panel (the backdrop). Independent of `persistent`: with `false` the backdrop does not close but Escape still works, unless it is also `persistent`.
- **`actions`** · `SiremModalAction[]` · _default `[]`_
    Footer buttons (support N actions with variant, icon and loading).
- **`actionsAlign`** · `SiremModalActionsAlign` · _default `'end'`_
    Alignment of the declarative buttons.
    - **Values:**
      - `start` — Buttons on the left.
      - `center` — Centered buttons.
      - `end` — Buttons on the right. This is the default value.
      - `stretch` — Buttons spread across the width of the footer.

#### Outputs

- **`closed`** · `void`
    Emitted when it closes.
    - **Returns:** Emits no data: the event carries no payload.
- **`actionPressed`** · `SiremModalAction`
    Emitted with the clicked button of the declarative footer.
    - **Returns:**
      - `label` · `string` — Button text.
      - `variant?` · `SiremButtonVariant` — Visual variant (default `secondary`).
      - `size?` · `SiremButtonSize` — Size (default `sm`).
      - `icon?` · `string` — CSS class of the icon in `slot="icon"` (e.g. `fi fi-rr-check`).
      - `disabled?` · `boolean` — Disables the button.
      - `loading?` · `boolean` — Shows the button's loading state.
      - `value?` · `any` — Free-form data returned in `actionPressed`.

#### Types & schemas

- **`SiremModalSize`** · _union_
    Maximum width of the dialog.
    - **Definition:** `'sm' | 'md' | 'lg' | 'xl'`
    - `sm` — 28 rem maximum width. Confirmations.
    - `md` — 36 rem. Short forms. It is the default value.
    - `lg` — 48 rem. Wide content or tables.
    - `xl` — 64 rem. Very dense views.
- **`SiremModalAction`** · _interface_
    Declarative footer button of the modal.
    - **Fields:**
        - `label` · `string` — Button text.
        - `variant?` · `SiremButtonVariant` — Visual variant (default `secondary`).
        - `size?` · `SiremButtonSize` — Size (default `sm`).
        - `icon?` · `string` — CSS class of the icon in `slot="icon"` (e.g. `fi fi-rr-check`).
        - `disabled?` · `boolean` — Disables the button.
        - `loading?` · `boolean` — Shows the button's loading state.
        - `value?` · `any` — Free-form data returned in `actionPressed`.
- **`SiremModalActionsAlign`** · _union_
    Alignment of the declarative buttons in the modal footer.
    - **Definition:** `'start' | 'center' | 'end' | 'stretch'`
    - `start` — Buttons on the left.
    - `center` — Centered buttons.
    - `end` — Buttons on the right. This is the default value.
    - `stretch` — Buttons spread across the width of the footer.
- **`SiremButtonVariant`** · _union_
    Visual style of the button (color semantics).
    - **Definition:** `'primary' | 'accent' | 'secondary' | 'success' | 'warning' | 'ghost' | 'danger'`
    - `primary` — Primary action. Brand background with the theme contrast text.
    - `accent` — Brand accent (lime). Highlighted action without being the primary one.
    - `secondary` — Secondary action. Surface background with border.
    - `success` — Confirmation or successful result.
    - `warning` — Warning or state that requires attention.
    - `ghost` — No background or border; it only gains a background on hover.
    - `danger` — Destructive or error action.
- **`SiremButtonSize`** · _union_
    Button size; `md` matches the height of the fields.
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm` — Compact, 2rem high. For bars, headers and tables.
    - `md` — Base, 2.5rem. As high as the form fields.
    - `lg` — Large, 3rem. For highlighted actions.

### `SiremMultiSelect`

Selector: `sirem-multi-select` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/multi-select)

Multiple-option selector with a search box, groups and icons. Ideal for features, permissions and roles. Usage:

#### Inputs

- **`options`** · `SiremMultiSelectOption[]` · _required_
    Selectable options (value, text and optional icon).
- **`value`** · `(string | number)[]` · _default `[]`_
    Selected values (two-way).
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`searchPlaceholder`** · `string`
    Placeholder text of the internal search box.
- **`emptyText`** · `string`
    Message when no option matches the filter.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.
- **`selectAll`** · `boolean` · _default `true`_
    Shows the select/deselect all button.
- **`maxHeight`** · `number` · _default `280`_
    Maximum height of the list with scroll.
- **`ungroupedTitle`** · `string` · _default `''`_
    Title for the group without a group.

#### Types & schemas

- **`SiremMultiSelectOption`** · _interface_
    Selectable option (permission, role, feature…).
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`
        - `hint?` · `string`
        - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-eye`).
        - `svg?` · `string` — Inline SVG (duotone / streamline). Precedence over `icon`.
        - `group?` · `string` — Group it belongs to (for grouping and searching).
        - `disabled?` · `boolean`

### `SiremNavbar`

Selector: `sirem-navbar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/navbar)

Navigation bar with four layouts: - `vertical`: list stacked in a panel (modules, settings). - `horizontal`: top row with dropdown submenus. - `minibar`: icon-only rail with floating submenus…

#### Inputs

- **`items`** · `SiremNavItem[]` · _required_
    Navigation tree (icons, children, permissions, separators…).
- **`layout`** · `SiremNavbarLayout` · _default `'vertical'`_
    Layout: `vertical`, `horizontal`, `minibar` or `floating`.
    - **Values:**
      - `vertical` — Side rail with items in a column.
      - `horizontal` — Top bar with the items in a row.
      - `minibar` — Narrow rail: icons only, with tooltip.
      - `floating` — Floating piece separated from the edges.
- **`permissions`** · `Set<string> | string[] | null`
    User permissions; hides items with missing `permission`.
- **`stickyAppearance`** · `'auto' | SiremStickyAppearance` · _default `'auto'`_
    Appearance **while the `siremSticky` directive keeps it pinned**. `auto` (default) keeps the one from `appearance`; `elevated`, `glass` or `flat` change the skin when it pins.
- **`appearance`** · `SiremStickyAppearance` · _default `'default'`_
    Normal appearance: `default`, `elevated`, `glass` or `flat`.
    - **Values:**
      - `default` — The component own look.
      - `elevated` — Surface with shadow: it lifts off the content.
      - `glass` — Translucent surface with backdrop blur (glass effect).
      - `flat` — No background, border or shadow: it blends into the page.
- **`blur`** · `boolean` · _default `false`_
    Translucent background with backdrop blur (ideal with `siremSticky`).
- **`submenu`** · `SiremSubmenuConfig`
    Gesture and placement of submenus, per screen width band. - `[submenu]="{ trigger: 'hover' }"` → the same gesture in all bands. - `[submenu]="{ breakpoint: 1024, desktop: { trigger: 'hover' }, mobile: { trigger: 'click' } }"` → hover above 1024 px and click below. Unconfigured: `hover` on desktop, `click` on mobile and `breakpoint` 768.

#### Outputs

- **`itemPressed`** · `SiremNavItem`
    Emitted when pressing an item.
    - **Returns:**
      - `label` · `string` — Item text.
      - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-users`).
      - `svg?` · `string` — Inline SVG (duotone/streamline). Takes precedence over `icon`.
      - `route?` · `string | any[]` — Angular route it navigates to.
      - `href?` · `string` — External link (`href`); alternative to `route` for URLs outside the app.
      - `img?` · `string` — Round image as icon (e.g. logo); takes precedence over `svg`/`icon`.
      - `badge?` · `string | number` — Text or number of the badge on the right.
      - `permission?` · `string` — Required permission; hidden if not in `permissions`.
      - `tooltip?` · `string` — Text of the floating tooltip on hover with the collapsed sidebar (icons only). Uses `label` by default.
      - `children?` · `SiremNavItem[]` — Subitems; with children the item becomes expandable.

#### Types & schemas

- **`SiremNavItem`** · _interface_
    Hierarchical navigation item of the sidebar / navbar.
    - **Fields:**
        - `label` · `string` — Item text.
        - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-users`).
        - `svg?` · `string` — Inline SVG (duotone/streamline). Takes precedence over `icon`.
        - `route?` · `string | any[]` — Angular route it navigates to.
        - `href?` · `string` — External link (`href`); alternative to `route` for URLs outside the app.
        - `img?` · `string` — Round image as icon (e.g. logo); takes precedence over `svg`/`icon`.
        - `badge?` · `string | number` — Text or number of the badge on the right.
        - `permission?` · `string` — Required permission; hidden if not in `permissions`.
        - `tooltip?` · `string` — Text of the floating tooltip on hover with the collapsed sidebar (icons only). Uses `label` by default.
        - `children?` · `SiremNavItem[]` — Subitems; with children the item becomes expandable.
- **`SiremNavbarLayout`** · _union_
    Layout of the navigation bar.
    - **Definition:** `'vertical' | 'horizontal' | 'minibar' | 'floating'`
    - `vertical` — Side rail with items in a column.
    - `horizontal` — Top bar with the items in a row.
    - `minibar` — Narrow rail: icons only, with tooltip.
    - `floating` — Floating piece separated from the edges.
- **`SiremStickyAppearance`** · _union_
    Appearance a bar (topbar, navbar or page-header) can adopt: - `default`: the component own look. - `elevated`: surface + shadow, lifted off the content. - `glass`: translucent surface with backdrop blur. - `flat`: no background, border or shadow; it blends into the page. Used by `appearance` (normal look) and `stickyAppearance` (when stuck), so a bar can change skin as it pins.
    - **Definition:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — The component own look.
    - `elevated` — Surface with shadow: it lifts off the content.
    - `glass` — Translucent surface with backdrop blur (glass effect).
    - `flat` — No background, border or shadow: it blends into the page.
- **`SiremSubmenuConfig`** · _interface_
    Configuration of the submenus of a navigation component. Each setting resolves with this priority: active band (`mobile`/`desktop`) → common value → default.
    - **Fields:**
        - `breakpoint?` · `number` — Width in px that separates the bands: `≤ breakpoint` is mobile. Default `768`.
        - `mobile?` · `SiremSubmenuBand` — Settings only on narrow screens (≤ `breakpoint`).
        - `desktop?` · `SiremSubmenuBand` — Settings only on wide screens (> `breakpoint`).
- **`SiremSubmenuBand`** · _interface_
    Submenu overlay settings for a specific width band.
    - **Fields:**
        - `trigger?` · `SiremOverlayTriggerType` — Event that opens the panel: `hover`, `click`, `dblclick`, `contextmenu`, `longpress` or `manual`.
        - `placement?` · `SiremOverlayPlacement` — Side of the item the panel opens from and its alignment (`bottom-start`, `right-start`…).
        - `offset?` · `number` — Spacing in px between the item and the panel.
        - `hoverDelayMs?` · `number` — Wait with the pointer over it before opening (`hover`).
        - `hoverHideDelayMs?` · `number` — Wait after leaving the panel before closing (`hover`); gives time to reach it.
- **`SiremOverlayTriggerType`** · _union_
    Event that opens the overlay.
    - **Definition:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — A single click. It is the default value and the most common one.
    - `dblclick` — Double click. Prevents opening the menu on the first press.
    - `contextmenu` — Right click. The panel appears under the pointer and the browser menu does not appear.
    - `longpress` — Hold for the duration of `siremOverlayLongPressMs`.
    - `hover` — The pointer enters and stays `siremOverlayHoverDelayMs` over the element.
    - `manual` — Ignores mouse events; it only responds to `[(open)]` from code.
- **`SiremOverlayPlacement`** · _alias_
    Allowed combination of side and alignment.
    - **Definition:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _union_
    Side of the trigger the panel opens from.
    - **Definition:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremOverlayViewport`

Selector: `sirem-overlay-viewport` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/overlay)

Optional configurator of the overlays layer. **You do not need to mount it**: `[siremOverlay]` creates the layer on its own the first time it is used, with default styles and `z-index`…

#### Inputs

- **`zIndex`** · `number` · _default `1200`_
    z-index of the overlay layer.

### `SiremPageHeader`

Selector: `sirem-page-header` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/page-header)

Standardized listing header (`lo-resource-set-list`): title + descriptive subtitle + projected actions.

#### Inputs

- **`title`** · `string` · _required_
    Page title.
- **`subtitle`** · `string` · _default `''`_
    Context line under the title.
- **`appearance`** · `SiremStickyAppearance` · _default `'default'`_
    Normal appearance: `default` (transparent), `elevated`, `glass` or `flat`.
    - **Values:**
      - `default` — The component own look.
      - `elevated` — Surface with shadow: it lifts off the content.
      - `glass` — Translucent surface with backdrop blur (glass effect).
      - `flat` — No background, border or shadow: it blends into the page.
- **`stickyAppearance`** · `'auto' | SiremStickyAppearance` · _default `'elevated'`_
    Appearance **while the `siremSticky` directive keeps it pinned**. `auto` inherits `appearance`; defaults to `elevated`, so content is not visible behind the title.

#### Types & schemas

- **`SiremStickyAppearance`** · _union_
    Appearance a bar (topbar, navbar or page-header) can adopt: - `default`: the component own look. - `elevated`: surface + shadow, lifted off the content. - `glass`: translucent surface with backdrop blur. - `flat`: no background, border or shadow; it blends into the page. Used by `appearance` (normal look) and `stickyAppearance` (when stuck), so a bar can change skin as it pins.
    - **Definition:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — The component own look.
    - `elevated` — Surface with shadow: it lifts off the content.
    - `glass` — Translucent surface with backdrop blur (glass effect).
    - `flat` — No background, border or shadow: it blends into the page.

### `SiremPhone`

Selector: `sirem-phone-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/phone-field)

International phone field with country and dial code selector. - Includes all 245 countries and territories with their calling code...

#### Inputs

- **`value`** · `string | null`
    International phone in `+<dial><number>` format (two-way).
- **`country`** · `string | null`
    ISO code of the selected country (two-way). If `null`, uses the default.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`placeholder`** · `string` · _default `''`_
    Example text for the national number.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.
- **`readonly`** · `boolean` · _default `false`_
    Read-only: can be focused and copied, but not edited or switched to another country.
- **`defaultDialCode`** · `string | number` · _default `'57'`_
    Default dial code (accepts `57`, `'+57'` or `57`). Used while `country` has no explicitly selected country.
- **`defaultCountry`** · `string | null`
    Default country (ISO 3166-1 alpha-2, e.g. `CA`) to disambiguate countries sharing a dial code. Takes priority over `defaultDialCode`.
- **`searchPlaceholder`** · `string`
    Placeholder for the country search input. If omitted, uses i18n `form.phoneSearchCountry`.

### `SiremPopupCard`

Selector: `sirem-popup-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/popup-card)

Light floating card for map popups (GPS telemetry: speed, battery, last position…)…

#### Inputs

- **`title`** · `string` · _default `'Dispositivo'`_
    Device identifier (e.g. plate or short IMEI).
- **`rows`** · `SiremPopupRow[]` · _default `[]`_
    Rows `label → value`, with optional badge tone.
- **`closable`** · `boolean` · _default `true`_
    Shows the header close button.

#### Outputs

- **`closed`** · `void`
    Emitted when pressing close.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremPopupRow`** · _interface_
    Telemetry row key → value (speed, battery…).
    - **Fields:**
        - `label` · `string`
        - `value` · `string`
        - `tone?` · `SiremBadgeTone`
- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.

### `SiremRadioGroup`

Selector: `sirem-radio-group-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/radio-group)

Group of mutually exclusive options (person type, regime…).

#### Inputs

- **`value`** · `string | number | null`
    Selected option, with two-way binding.
- **`options`** · `SiremSelectOption[]` · _default `[]`_
    Group options (value and text).
- **`label`** · `string` · _default `''`_
    Group title; it is associated with the `fieldset` as a legend.
- **`hint`** · `string` · _default `''`_
    Help note under the group.
- **`groupName`** · `string` · _default `'sirem-radio'`_
    Name shared by the radios to group them in the DOM.
- **`orientation`** · `'horizontal' | 'vertical'` · _default `'horizontal'`_
    `horizontal` (row) or `vertical` (column).
    - **Values:**
      - `horizontal` — Options in a row. This is the default value.
      - `vertical` — Options in a column.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables all options.

#### Types & schemas

- **`SiremSelectOption`** · _interface_
    Dropdown option: internal value and visible text.
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`

### `SiremResize`

Selector: `sirem-resize` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/resize)

Resizable container driven by pointer or keyboard, with built-in variants and a fully customizable `custom` variant.

#### Inputs

- **`sizeMode`** · `SiremResizeSizeMode` · _default `'px'`_
    Measurement mode: `px` (pixels using `width`/`height`) or `grid` (cells using `columnSpan`/`rowSpan`).
    - **Values:**
      - `px` — Resizes in pixels using `width`/`height` and pixel limits. It is the default value.
      - `grid` — Resizes in grid cells using `columnSpan`/`rowSpan`; the host receives `grid-column: span N` and `grid-row: span M`.
- **`axis`** · `SiremResizeAxis` · _default `'both'`_
    Allowed axis: `both`, `x` (width/columns only) or `y` (height/rows only).
    - **Values:**
      - `both` — Allows changing width/columns and height/rows. It is the default value.
      - `x` — Horizontal only: width in px mode or columns in grid mode.
      - `y` — Vertical only: height in px mode or rows in grid mode.
- **`width`** · `number | null`
    Width in px; `null` lets the content/CSS determine it. Supports `[(width)]`. Applies in `sizeMode="px"`.
- **`height`** · `number | null`
    Height in px; `null` lets the content/CSS determine it. Supports `[(height)]`. Applies in `sizeMode="px"`.
- **`columnSpan`** · `number | null`
    Grid columns it occupies; applies in `sizeMode="grid"` and styles the host with `grid-column: span N`.
- **`rowSpan`** · `number | null`
    Grid rows it occupies; applies in `sizeMode="grid"` and styles the host with `grid-row: span M`.
- **`variant`** · `SiremResizeVariant` · _default `'card'`_
    Container visual style: `plain`, `outlined`, `card`, `soft`, `ghost` or `custom`.
    - **Values:**
      - `plain` — No background or border; padding only.
      - `outlined` — Surface with a strong border and no shadow.
      - `card` — Card with surface, soft border and shadow. It is the default value.
      - `soft` — Soft gray background with no border.
      - `ghost` — Almost invisible container: no background, border or padding; handles stay subtle and a dashed outline appears on hover or focus.
      - `custom` — No built-in styles: the consumer defines `containerClass`/`containerStyle`.
- **`activation`** · `SiremResizeActivation` · _default `'selected'`_
    When to show the controls: `always`, `hover`, `selected` (only while selected) or `click` (alias of `selected`).
    - **Values:**
      - `always` — Controls are always visible.
      - `hover` — Controls appear on hover or focus.
      - `selected` — Controls appear only while the item is selected. It is the default value.
      - `click` — Legacy alias of `selected`.
- **`active`** · `boolean` · _default `false`_
    Active state (two-way). In `activation="selected"`/`"click"`/`"always"` it toggles when clicking the container.
- **`selectionGroup`** · `string` · _default `'default'`_
    Single-selection group: activating another instance in the same group deactivates the previous one.
- **`handleVariant`** · `SiremResizeHandleVariant` · _default `'pill'`_
    Handle visual style: `dots`, `line`, `pill` or `custom`.
    - **Values:**
      - `dots` — Subtle dots on the edge or corner.
      - `line` — Thin bar (or diagonal on corners) for a minimalist look.
      - `pill` — Pill with background and border on corners and a bar on edges. It is the default value.
      - `custom` — Customizable handle using `handleTemplate`, `handleClass` or `handleStyle`.
- **`handles`** · `SiremResizeEdge[]` · _default `['se']`_
    Edges or corners showing a handle (e.g. `['se']` or `['e', 's', 'se']`).
- **`gridColumnWidth`** · `number` · _default `220`_
    Width of one grid column in px to convert dragging into columns (`sizeMode="grid"`).
- **`gridRowHeight`** · `number` · _default `140`_
    Height of one grid row in px to convert dragging into rows (`sizeMode="grid"`).
- **`gridGap`** · `number` · _default `0`_
    Gap between grid cells in px (`sizeMode="grid"`).
- **`minColumns`** · `number` · _default `1`_
    Minimum grid columns it can occupy (`sizeMode="grid"`).
- **`maxColumns`** · `number | null`
    Maximum grid columns it can occupy; `null` = no maximum (`sizeMode="grid"`).
- **`minRows`** · `number` · _default `1`_
    Minimum grid rows it can occupy (`sizeMode="grid"`).
- **`maxRows`** · `number | null`
    Maximum grid rows it can occupy; `null` = no maximum (`sizeMode="grid"`).
- **`minWidth`** · `number` · _default `120`_
    Minimum width in px (`sizeMode="px"`).
- **`minHeight`** · `number` · _default `80`_
    Minimum height in px (`sizeMode="px"`).
- **`maxWidth`** · `number | null`
    Maximum width in px; `null` = no maximum (`sizeMode="px"`).
- **`maxHeight`** · `number | null`
    Maximum height in px; `null` = no maximum (`sizeMode="px"`).
- **`aspectRatio`** · `number | null`
    Aspect ratio width/height to keep in `sizeMode="px"` (e.g. `16 / 9`).
- **`grid`** · `number | null`
    Grid snap step in px (`sizeMode="px"`); `null` = free movement.
- **`step`** · `number` · _default `8`_
    Increment in px (or cells) when resizing with the arrow keys.
- **`disabled`** · `boolean` · _default `false`_
    Disables resizing.
- **`containerClass`** · `string` · _default `''`_
    Extra CSS classes for the container (useful with `variant="custom"`).
- **`containerStyle`** · `SiremResizeStyle | null`
    Extra CSS styles for the container (useful with `variant="custom"`).
- **`handleClass`** · `string` · _default `''`_
    Extra CSS classes for each handle (useful with `handleVariant="custom"`).
- **`handleStyle`** · `SiremResizeStyle | null`
    Extra CSS styles for each handle (useful with `handleVariant="custom"`).
- **`handleTemplate`** · `TemplateRef<SiremResizeHandleContext> | null`
    Custom template for each handle content.

#### Outputs

- **`resizeStart`** · `SiremResizeInfo`
    Emitted when resizing starts.
    - **Returns:**
      - `width` · `number | null` — Current width in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `height` · `number | null` — Current height in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Grid columns occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `rowSpan` · `number | null` — Grid rows occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `edge` · `SiremResizeEdge` — Edge or corner being dragged.
- **`resizeMove`** · `SiremResizeInfo`
    Emitted on every size change.
    - **Returns:**
      - `width` · `number | null` — Current width in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `height` · `number | null` — Current height in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Grid columns occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `rowSpan` · `number | null` — Grid rows occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `edge` · `SiremResizeEdge` — Edge or corner being dragged.
- **`resizeEnd`** · `SiremResizeInfo`
    Emitted when resizing ends.
    - **Returns:**
      - `width` · `number | null` — Current width in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `height` · `number | null` — Current height in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
      - `columnSpan` · `number | null` — Grid columns occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `rowSpan` · `number | null` — Grid rows occupied in `sizeMode="grid"`, or `null` in pixel mode.
      - `edge` · `SiremResizeEdge` — Edge or corner being dragged.

#### Types & schemas

- **`SiremResizeSizeMode`** · _union_
    Resize measurement mode: free pixels or grid cells (columns/rows).
    - **Definition:** `'px' | 'grid'`
    - `px` — Resizes in pixels using `width`/`height` and pixel limits. It is the default value.
    - `grid` — Resizes in grid cells using `columnSpan`/`rowSpan`; the host receives `grid-column: span N` and `grid-row: span M`.
- **`SiremResizeAxis`** · _union_
    Allowed resize axis: both, horizontal only (width/columns) or vertical only (height/rows).
    - **Definition:** `'both' | 'x' | 'y'`
    - `both` — Allows changing width/columns and height/rows. It is the default value.
    - `x` — Horizontal only: width in px mode or columns in grid mode.
    - `y` — Vertical only: height in px mode or rows in grid mode.
- **`SiremResizeVariant`** · _union_
    Visual style of the resizable container.
    - **Definition:** `'plain' | 'outlined' | 'card' | 'soft' | 'ghost' | 'custom'`
    - `plain` — No background or border; padding only.
    - `outlined` — Surface with a strong border and no shadow.
    - `card` — Card with surface, soft border and shadow. It is the default value.
    - `soft` — Soft gray background with no border.
    - `ghost` — Almost invisible container: no background, border or padding; handles stay subtle and a dashed outline appears on hover or focus.
    - `custom` — No built-in styles: the consumer defines `containerClass`/`containerStyle`.
- **`SiremResizeActivation`** · _union_
    When to show the resize controls.
    - **Definition:** `'always' | 'hover' | 'selected' | 'click'`
    - `always` — Controls are always visible.
    - `hover` — Controls appear on hover or focus.
    - `selected` — Controls appear only while the item is selected. It is the default value.
    - `click` — Legacy alias of `selected`.
- **`SiremResizeHandleVariant`** · _union_
    Visual style of the resize handle.
    - **Definition:** `'dots' | 'line' | 'pill' | 'custom'`
    - `dots` — Subtle dots on the edge or corner.
    - `line` — Thin bar (or diagonal on corners) for a minimalist look.
    - `pill` — Pill with background and border on corners and a bar on edges. It is the default value.
    - `custom` — Customizable handle using `handleTemplate`, `handleClass` or `handleStyle`.
- **`SiremResizeEdge`** · _union_
    Edge or corner from which the container can be resized.
    - **Definition:** `'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'`
    - `n` — Top edge.
    - `s` — Bottom edge.
    - `e` — Right edge.
    - `w` — Left edge.
    - `ne` — Top-right corner.
    - `nw` — Top-left corner.
    - `se` — Bottom-right corner. It is the default option.
    - `sw` — Bottom-left corner.
- **`SiremResizeStyle`** · _alias_
    CSS property map for `containerStyle`/`handleStyle` (kebab-case or camelCase names).
    - **Definition:** `Record<string, string | number | null | undefined>`
- **`SiremResizeHandleContext`** · _interface_
    Context received by `handleTemplate` on each handle. Use `let-edge` (equivalent to `$implicit`) and optionally `let-width`/`let-height`/`let-resizing`.
    - **Fields:**
        - `edge` · `SiremResizeEdge` — Edge or corner of the current handle, explicit alias.
        - `width` · `number | null` — Current width in px or `null`.
        - `height` · `number | null` — Current height in px or `null`.
        - `resizing` · `boolean` — `true` while this handle is being dragged.
- **`SiremResizeInfo`** · _interface_
    Payload carried by resize events.
    - **Fields:**
        - `width` · `number | null` — Current width in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
        - `height` · `number | null` — Current height in px, or `null` if it is still automatic (or if `sizeMode="grid"`).
        - `columnSpan` · `number | null` — Grid columns occupied in `sizeMode="grid"`, or `null` in pixel mode.
        - `rowSpan` · `number | null` — Grid rows occupied in `sizeMode="grid"`, or `null` in pixel mode.
        - `edge` · `SiremResizeEdge` — Edge or corner being dragged.

### `SiremRichText`

Selector: `sirem-rich-text` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/rich-text)

Lightweight rich text editor (contenteditable + formatting bar). Returns HTML two-way; no external dependencies. Usage:

#### Inputs

- **`value`** · `string` · _default `''`_
    HTML of the content (two-way).
- **`label`** · `string` · _default `''`_
    Label visible above the editor.
- **`placeholder`** · `string` · _default `'Escribe aquí…'`_
    Help text while the content is empty.
- **`hint`** · `string` · _default `''`_
    Help note under the editor.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`minHeight`** · `number` · _default `140`_
    Minimum height of the area in px.

### `SiremSearchField`

Selector: `sirem-search-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/search-field)

Search field with magnifier and clear button (listing filters).

#### Inputs

- **`value`** · `string` · _default `''`_
    Search text, with two-way binding.
- **`label`** · `string` · _default `''`_
    Search field label (often accessible only).
- **`placeholder`** · `string`
    Placeholder text inside the field. If omitted, uses the `common.search` translation.
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.

### `SiremSearchPalette`

Selector: `sirem-search-palette` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/search-palette)

Global command palette style searcher (`sirem-search-palette`). Opens with `Ctrl+K` / `Cmd+K` from any view. Supports: - Custom icons and descriptions per item...

#### Inputs

- **`items`** · `SiremPaletteItem[]` · _default `[]`_
    Searchable entries (title, section, icon, route, description, sub-items).
- **`placeholder`** · `string`
    Search placeholder text. If omitted, uses the `searchPalette.placeholder` translation.
- **`open`** · `boolean` · _default `false`_
    Controls the visibility of the palette, with two-way binding.
- **`title`** · `string` · _default `''`_
    Optional title in the top title island.
- **`badges`** · `SiremPaletteBadge[]` · _default `[]`_
    Optional badges to display.
- **`badgePosition`** · `SiremPaletteBadgePosition` · _default `'above-input'`_
    Badge position ('above-title' | 'above-input' | 'below-input').
- **`description`** · `string` · _default `''`_
    Optional description shown right below the search input.
- **`messages`** · `Array<string | SiremPaletteMessage>` · _default `[]`_
    Optional messages or notices below the search input (plain text or SiremPaletteMessage).
- **`closeOnSelect`** · `SiremPaletteCloseOnSelect` · _default `true`_
    Controls whether the palette closes when picking an item or sub-item (click or Enter). `true` (default) closes, `false` keeps it open, or a function `(item, subItem?) => boolean` decides from the selected content.
- **`actionButton`** · `SiremPaletteActionButton | null`
    Optional action button next to the search input. Hidden when omitted or `null`. Configure `label`, `icon`, `variant`, `disabled`, etc.

#### Outputs

- **`selected`** · `SiremPaletteItem`
    Emitted with the chosen entry.
    - **Returns:**
      - `label` · `string` — Main text of the result.
      - `icon?` · `string` — Result icon (Flaticon UIcons class, e.g. 'fi fi-rr-user').
      - `description?` · `string` — Detailed description below the title.
      - `hint?` · `string` — Secondary context (route, type, site…).
      - `group?` · `string` — Section the result belongs to.
      - `subItems?` · `SiremPaletteSubItem[]` — Sub-items or secondary actions associated with the item.
      - `subItemsLayout?` · `SiremPaletteSubItemsLayout` — Layout of sub-items ('horizontal' by default or 'vertical'). In horizontal mode, the ← and → arrows navigate between sub-items of the active item.
      - `selectedSubItem?` · `SiremPaletteSubItem` — Actively selected sub-item upon confirmation.
      - `data?` · `unknown` — Arbitrary data associated with the item.
- **`subItemSelected`** · `unknown`
    Emitted when a sub-item is specifically selected.
- **`badgeActionPressed`** · `SiremPaletteBadgeActionEvent`
    Emitted when an action attached to a badge is pressed.
    - **Returns:**
      - `badge` · `SiremPaletteBadge` — Badge containing the action.
      - `action` · `SiremPaletteBadgeAction` — Pressed action.
      - `actionIndex` · `number` — Action index within the badge.
      - `badgeIndex` · `number` — Badge index within `badges`.
      - `event` · `MouseEvent` — Original click event.
- **`actionPressed`** · `SiremPaletteActionEvent`
    Emitted when the search action button is pressed.
    - **Returns:**
      - `button` · `SiremPaletteActionButton` — Configuration of the pressed button.
      - `query` · `string` — Current search text.
      - `items` · `SiremPaletteItem[]` — Filtered results visible at the moment of the click.
      - `event` · `MouseEvent` — Original click event.
- **`keyAction`** · `unknown`
    Emitted each time a key is pressed or released in the search input, along with the current query.

#### Types & schemas

- **`SiremPaletteItem`** · _interface_
    Selectable result of the palette (patient, invoice, plate, action…).
    - **Fields:**
        - `label` · `string` — Main text of the result.
        - `icon?` · `string` — Result icon (Flaticon UIcons class, e.g. 'fi fi-rr-user').
        - `description?` · `string` — Detailed description below the title.
        - `hint?` · `string` — Secondary context (route, type, site…).
        - `group?` · `string` — Section the result belongs to.
        - `subItems?` · `SiremPaletteSubItem[]` — Sub-items or secondary actions associated with the item.
        - `subItemsLayout?` · `SiremPaletteSubItemsLayout` — Layout of sub-items ('horizontal' by default or 'vertical'). In horizontal mode, the ← and → arrows navigate between sub-items of the active item.
        - `selectedSubItem?` · `SiremPaletteSubItem` — Actively selected sub-item upon confirmation.
        - `data?` · `unknown` — Arbitrary data associated with the item.
- **`SiremPaletteBadge`** · _interface_
    Badge configuration for the palette.
    - **Fields:**
        - `label` · `string` — Badge text.
        - `icon?` · `string` — Optional icon.
        - `variant?` · `'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'accent'` — Badge variant or style.
        - `data?` · `unknown` — Additional data.
        - `actions?` · `SiremPaletteBadgeAction[]` — Action buttons beside the badge (at most 3 are shown).
- **`SiremPaletteBadgePosition`** · _union_
    Badge layout within the palette.
    - **Definition:** `'above-title' | 'above-input' | 'below-input'`
    - `above-title`
    - `above-input`
    - `below-input`
- **`SiremPaletteMessage`** · _interface_
    Message or notice shown below the palette search input.
    - **Fields:**
        - `text` · `string` — Message text.
        - `variant?` · `'info' | 'success' | 'warning' | 'danger' | 'neutral'` — Visual tone.
        - `icon?` · `string` — Optional icon (Flaticon UIcons class).
        - `data?` · `unknown` — Extra data for the message.
- **`SiremPaletteCloseOnSelect`** · _alias_
    Close-on-select rule: global boolean or content-based function.
    - **Definition:** `boolean | ((item: SiremPaletteItem, subItem?: SiremPaletteSubItem) => boolean)`
- **`SiremPaletteActionButton`** · _interface_
    Configuration for the multi-purpose button next to the palette search input. It can be shown or hidden (omit `actionButton` or pass `null`), and its label, icon, variant and disabled state can be customized. Pressing it emits `actionPressed` with the current query and filtered results so the consumer can decide whether to apply filters, search, run an action or something else.
    - **Fields:**
        - `label` · `string` — Visible button text (and accessible text if `ariaLabel` is not set).
        - `icon?` · `string` — Optional icon (Flaticon UIcons class, e.g. 'fi fi-rr-search').
        - `ariaLabel?` · `string` — Accessible text/tooltip; defaults to `label`.
        - `iconOnly?` · `boolean` — Shows only the icon (when an icon is set); the text remains available through `label`/`ariaLabel`.
        - `variant?` · `SiremPaletteActionVariant` — Visual variant of the button ('secondary' by default).
        - `disabled?` · `boolean` — Disables the button: it ignores clicks and does not emit `actionPressed`.
        - `data?` · `unknown` — Additional data associated with the button.
- **`SiremPaletteSubItem`** · _interface_
    Sub-item or secondary action within a palette result.
    - **Fields:**
        - `id?` · `string | number` — Optional unique identifier.
        - `label` · `string` — Text of the sub-item.
        - `icon?` · `string` — Optional icon (Flaticon UIcons class, e.g. 'fi fi-rr-eye').
        - `description?` · `string` — Secondary or explanatory description.
        - `hint?` · `string` — Additional context or badge.
        - `data?` · `unknown` — Associated additional data.
- **`SiremPaletteSubItemsLayout`** · _union_
    Layout of sub-items within the item.
    - **Definition:** `'horizontal' | 'vertical'`
    - `horizontal`
    - `vertical`
- **`SiremPaletteBadgeActionEvent`** · _interface_
    Emitted when a badge action is pressed.
    - **Fields:**
        - `badge` · `SiremPaletteBadge` — Badge containing the action.
        - `action` · `SiremPaletteBadgeAction` — Pressed action.
        - `actionIndex` · `number` — Action index within the badge.
        - `badgeIndex` · `number` — Badge index within `badges`.
        - `event` · `MouseEvent` — Original click event.
- **`SiremPaletteBadgeAction`** · _interface_
    Optional action attached to a palette badge (up to 3 per badge).
    - **Fields:**
        - `label` · `string` — Accessible label/tooltip and visible text when the action has no `icon`.
        - `icon?` · `string` — Optional icon (Flaticon UIcons class, e.g. 'fi fi-rr-trash').
        - `data?` · `unknown` — Arbitrary data attached to the action.
        - `disabled?` · `boolean` — Disables the action button.
- **`SiremPaletteActionEvent`** · _interface_
    Event emitted when the palette action button is pressed.
    - **Fields:**
        - `button` · `SiremPaletteActionButton` — Configuration of the pressed button.
        - `query` · `string` — Current search text.
        - `items` · `SiremPaletteItem[]` — Filtered results visible at the moment of the click.
        - `event` · `MouseEvent` — Original click event.
- **`SiremPaletteActionVariant`** · _union_
    Visual variant of the palette action button.
    - **Definition:** `'primary' | 'secondary' | 'ghost'`
    - `primary`
    - `secondary`
    - `ghost`

### `SiremSegmented`

Selector: `sirem-segmented` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/segmented)

Segmented pill control (Bento reference): a group of mutually exclusive options where the active one is highlighted with a chip that **slides** to the chosen option…

#### Inputs

- **`items`** · `SiremSegmentedItem[] | null`
    Options to show. With `null` (default) the control is the fixed **Table ⇄ Cards** switch (`table` / `cards`).
- **`value`** · `string | null`
    Active value (two-way).
- **`size`** · `SiremSegmentedSize` · _default `'md'`_
    Height of the control: `sm`, `md` (default) or `lg`.
    - **Values:**
      - `sm` — Compact, 0.75 rem text. For bars and tables.
      - `md` — Base. It is the default value.
      - `lg` — Large, 0.9375 rem text and more air.
- **`tone`** · `'default' | 'accent'` · _default `'default'`_
    `accent` paints the active card with the lime accent.
    - **Values:**
      - `default` — Active chip in ink. It is the default value.
      - `accent` — Active chip with the lime accent.
- **`stretch`** · `boolean` · _default `false`_
    Takes up 100% of the width, spreading the options.
- **`ariaLabel`** · `string | null`
    Accessible name of the button group.

#### Types & schemas

- **`SiremSegmentedItem`** · _interface_
    Option of the segmented control.
    - **Fields:**
        - `value` · `string`
        - `label` · `string`
        - `icon?` · `string` — Optional icon CSS class (e.g. `fi fi-rr-grid`).
        - `hint?` · `string` — Small text under the label (e.g. the date in a day picker).
- **`SiremSegmentedSize`** · _union_
    Small text under the label (e.g. the date in a day picker).
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm` — Compact, 0.75 rem text. For bars and tables.
    - `md` — Base. It is the default value.
    - `lg` — Large, 0.9375 rem text and more air.

### `SiremSelect`

Selector: `sirem-select-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/select)

Dropdown selector (specialty, marital status, document type…) over a native `<select>`…

#### Inputs

- **`value`** · `string | number | null`
    Selected value, with two-way binding.
- **`options`** · `SiremSelectOption[]` · _default `[]`_
    Dropdown options (value and text).
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`placeholder`** · `string`
    Text displayed while there is no selection. If omitted, uses the `common.select` translation.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.

#### Types & schemas

- **`SiremSelectOption`** · _interface_
    Dropdown option: internal value and visible text.
    - **Fields:**
        - `value` · `string | number`
        - `label` · `string`

### `SiremSheet`

Selector: `sirem-sheet` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sheet)

Resizable bottom sheet with presets and full screen.

#### Inputs

- **`open`** · `boolean` · _default `false`_
    Open state (two-way).
- **`size`** · `SiremSheetSize` · _default `'md'`_
    Active default height (two-way).
    - **Values:**
      - `sm` — 42 % of the window height.
      - `md` — 62 % of the height. It is the default value.
      - `lg` — 85 % of the height.
      - `full` — 100 % of the height: full screen.
- **`title`** · `string | null`
    Header title and accessible name of the panel.
- **`subtitle`** · `string | null`
    Secondary line under the title.
- **`ariaLabel`** · `string | null` · _default `'Panel'`_
    Accessible name when there is no `title`.
- **`closable`** · `boolean` · _default `true`_
    Shows the close button.
- **`resizable`** · `boolean` · _default `true`_
    Allows dragging the drag handle to change the height.
- **`gestureResize`** · `boolean` · _default `false`_
    Allows changing the height with vertical gestures **inside the content** (mobile and mouse). Up expands to `full`; down shrinks, and only if the content is at the top (`scrollTop === 0`) so as not to steal the scroll. Disabled by default: the content scrolls normally.
- **`maximizable`** · `boolean` · _default `true`_
    Allows reaching full screen.
- **`minimizable`** · `boolean` · _default `true`_
    Allows shrinking. With `false` the sheet always stays at `full` and neither the drag handle nor the restore button is shown.
- **`backdropClose`** · `boolean` · _default `true`_
    Close on backdrop click.
- **`closeOnEscape`** · `boolean` · _default `true`_
    Close with `Escape`.
- **`defaultSize`** · `SiremSheetSize` · _default `'md'`_
    Size that «restore» returns to if no other has been chosen yet.
    - **Values:**
      - `sm` — 42 % of the window height.
      - `md` — 62 % of the height. It is the default value.
      - `lg` — 85 % of the height.
      - `full` — 100 % of the height: full screen.
- **`maxWidth`** · `string` · _default `'100%'`_
    Maximum width of the panel (any CSS unit).

#### Outputs

- **`closed`** · `void`
    Emitted when it closes, before the exit animation.
    - **Returns:** Emits no data: the event carries no payload.
- **`resized`** · `SiremSheetSize`
    Emitted with the new size when the height changes (drag handle, gesture or button).
    - **Values:**
      - `sm` — 42 % of the window height.
      - `md` — 62 % of the height. It is the default value.
      - `lg` — 85 % of the height.
      - `full` — 100 % of the height: full screen.

#### Types & schemas

- **`SiremSheetSize`** · _union_
    Default heights of the sheet.
    - **Definition:** `'sm' | 'md' | 'lg' | 'full'`
    - `sm` — 42 % of the window height.
    - `md` — 62 % of the height. It is the default value.
    - `lg` — 85 % of the height.
    - `full` — 100 % of the height: full screen.

### `SiremSidebar`

Selector: `sirem-sidebar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sidebar)

Hierarchical, collapsible and responsive side menu…

#### Inputs

- **`items`** · `SiremNavItem[]` · _required_
    Navigation tree (icons, children, permissions, separators…).
- **`permissions`** · `Set<string> | string[] | null`
    User permissions; items with missing `permission` are hidden.
- **`layout`** · `'vertical' | 'horizontal'` · _default `'vertical'`_
    Layout: classic side or top horizontal.
    - **Values:**
      - `vertical` — Side rail with items in a column.
      - `horizontal` — Top bar with the items in a row.
- **`fixed`** · `boolean` · _default `false`_
    Pins the bar on scroll (`position: sticky`).
- **`pinned`** · `boolean` · _default `false`_
    Keeps the vertical sidebar fixed full screen on desktop.
- **`centerNav`** · `boolean` · _default `false`_
    Vertically centers the navigation items when there is space.
- **`blur`** · `boolean` · _default `false`_
    Translucent background with blur (ideal with `fixed`).
- **`floating`** · `boolean` · _default `false`_
    Floating panel: separated from the edges with margin and radius (dashboard).
- **`collapsed`** · `boolean` · _default `false`_
    Full collapse (desktop): icons only. Ideal for maps.
- **`mobileOpen`** · `boolean` · _default `false`_
    Drawer on mobile.
- **`mobile`** · `boolean` · _default `false`_
    Forces mobile mode (off-canvas drawer/rail) even on a wide viewport; useful for previews or embedded previews. On narrow screens (<768 px) mobile mode is already enabled automatically.
- **`brand`** · `string` · _default `'SIREM UI'`_
    Brand name in the sidebar header.
- **`submenu`** · `SiremSubmenuConfig`
    Gesture and placement of submenus, per screen width band. - `[submenu]="{ trigger: 'hover' }"` → the same gesture in all bands. - `[submenu]="{ breakpoint: 1024, desktop: { trigger: 'hover' }, mobile: { trigger: 'click' } }"` → hover above 1024 px and click below. Unconfigured: `hover` on desktop, `click` on mobile and `breakpoint` 768.

#### Outputs

- **`itemPressed`** · `SiremNavItem`
    Emitted when pressing an item (for routes or telemetry).
    - **Returns:**
      - `label` · `string` — Item text.
      - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-users`).
      - `svg?` · `string` — Inline SVG (duotone/streamline). Takes precedence over `icon`.
      - `route?` · `string | any[]` — Angular route it navigates to.
      - `href?` · `string` — External link (`href`); alternative to `route` for URLs outside the app.
      - `img?` · `string` — Round image as icon (e.g. logo); takes precedence over `svg`/`icon`.
      - `badge?` · `string | number` — Text or number of the badge on the right.
      - `permission?` · `string` — Required permission; hidden if not in `permissions`.
      - `tooltip?` · `string` — Text of the floating tooltip on hover with the collapsed sidebar (icons only). Uses `label` by default.
      - `children?` · `SiremNavItem[]` — Subitems; with children the item becomes expandable.

#### Types & schemas

- **`SiremNavItem`** · _interface_
    Hierarchical navigation item of the sidebar / navbar.
    - **Fields:**
        - `label` · `string` — Item text.
        - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-users`).
        - `svg?` · `string` — Inline SVG (duotone/streamline). Takes precedence over `icon`.
        - `route?` · `string | any[]` — Angular route it navigates to.
        - `href?` · `string` — External link (`href`); alternative to `route` for URLs outside the app.
        - `img?` · `string` — Round image as icon (e.g. logo); takes precedence over `svg`/`icon`.
        - `badge?` · `string | number` — Text or number of the badge on the right.
        - `permission?` · `string` — Required permission; hidden if not in `permissions`.
        - `tooltip?` · `string` — Text of the floating tooltip on hover with the collapsed sidebar (icons only). Uses `label` by default.
        - `children?` · `SiremNavItem[]` — Subitems; with children the item becomes expandable.
- **`SiremSubmenuConfig`** · _interface_
    Configuration of the submenus of a navigation component. Each setting resolves with this priority: active band (`mobile`/`desktop`) → common value → default.
    - **Fields:**
        - `breakpoint?` · `number` — Width in px that separates the bands: `≤ breakpoint` is mobile. Default `768`.
        - `mobile?` · `SiremSubmenuBand` — Settings only on narrow screens (≤ `breakpoint`).
        - `desktop?` · `SiremSubmenuBand` — Settings only on wide screens (> `breakpoint`).
- **`SiremSubmenuBand`** · _interface_
    Submenu overlay settings for a specific width band.
    - **Fields:**
        - `trigger?` · `SiremOverlayTriggerType` — Event that opens the panel: `hover`, `click`, `dblclick`, `contextmenu`, `longpress` or `manual`.
        - `placement?` · `SiremOverlayPlacement` — Side of the item the panel opens from and its alignment (`bottom-start`, `right-start`…).
        - `offset?` · `number` — Spacing in px between the item and the panel.
        - `hoverDelayMs?` · `number` — Wait with the pointer over it before opening (`hover`).
        - `hoverHideDelayMs?` · `number` — Wait after leaving the panel before closing (`hover`); gives time to reach it.
- **`SiremOverlayTriggerType`** · _union_
    Event that opens the overlay.
    - **Definition:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — A single click. It is the default value and the most common one.
    - `dblclick` — Double click. Prevents opening the menu on the first press.
    - `contextmenu` — Right click. The panel appears under the pointer and the browser menu does not appear.
    - `longpress` — Hold for the duration of `siremOverlayLongPressMs`.
    - `hover` — The pointer enters and stays `siremOverlayHoverDelayMs` over the element.
    - `manual` — Ignores mouse events; it only responds to `[(open)]` from code.
- **`SiremOverlayPlacement`** · _alias_
    Allowed combination of side and alignment.
    - **Definition:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _union_
    Side of the trigger the panel opens from.
    - **Definition:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremSkeleton`

Selector: `sirem-skeleton` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/skeleton)

Loading skeleton (`sirem-skeleton`) to replace content while it arrives asynchronously. - `text`: several text lines (`lines`, 3 by default; the last one shorter)…

#### Inputs

- **`variant`** · `SiremSkeletonVariant` · _default `'text'`_
    Skeleton shape: `text` (default), `title`, `rect`, `circle` or `card`.
- **`width`** · `string | null`
    Optional CSS width (e.g. `'100%'`, `'12rem'`, `'3rem'`).
- **`height`** · `string | null`
    Optional CSS height for `rect`, `circle` and `card`.
- **`lines`** · `number` · _default `3`_
    Number of lines for `text` and `card`.
- **`radius`** · `string | null`
    Optional CSS radius; each variant defines its own by default.
- **`avatar`** · `boolean` · _default `true`_
    Shows the circular avatar in the `card` variant.
- **`animation`** · `SiremSkeletonAnimation` · _default `'shimmer'`_
    Animation: `shimmer` (default), `pulse` or `none`.
- **`label`** · `string` · _default `''`_
    Accessible label; defaults to i18n `common.loading`.
- **`decorative`** · `boolean` · _default `false`_
    Hides the status semantics (for grouped decorative skeletons).

#### Types & schemas

- **`SiremSkeletonVariant`** · _union_
    Loading skeleton shape.
    - **Definition:** `'text' | 'title' | 'rect' | 'circle' | 'card'`
    - `text`
    - `title`
    - `rect`
    - `circle`
    - `card`
- **`SiremSkeletonAnimation`** · _union_
    Skeleton animation.
    - **Definition:** `'shimmer' | 'pulse' | 'none'`
    - `shimmer`
    - `pulse`
    - `none`

### `SiremSortable`

Selector: `sirem-sortable` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sortable)

List, grid or board of items sortable by drag or keyboard.

#### Inputs

- **`layout`** · `SiremSortableLayout` · _default `'list'`_
    Layout: `list` (vertical list), `grid` (grid), `custom` (free grid + per-item styles) or `containers` (board with containers).
    - **Values:**
      - `list` — Vertical list of items.
      - `grid` — Configurable grid using `columns`, `gridTemplateColumns` or automatic minimum width.
      - `custom` — Fully free grid and styles: `gridTemplateRows`, `gridTemplateAreas`, `listStyle`, `itemClass` and `itemStyle`.
      - `containers` — Board with multiple containers; supports dragging within and between them.
- **`items`** · `T[]` · _default `[]`_
    Items of the list or grid; supports two-way `[(items)]`.
- **`containers`** · `SiremSortableContainer<T>[]` · _default `[]`_
    Containers for board mode (`layout="containers"`); supports two-way `[(containers)]`.
- **`variant`** · `SiremSortableVariant` · _default `'card'`_
    Visual style of each item.
    - **Values:**
      - `plain` — No background or border; only a background change on hover.
      - `outlined` — Surface with a strong border and no shadow.
      - `card` — Card with surface, soft border and shadow. It is the default value.
      - `soft` — Soft gray background with no border. It is the default value for containers.
- **`size`** · `SiremSortableSize` · _default `'md'`_
    Size of each item: `sm`, `md` or `lg`.
    - **Values:**
      - `sm` — Compact, ideal for dense lists.
      - `md` — Base size. It is the default value.
      - `lg` — Large, with more breathing room and larger text.
- **`containerVariant`** · `SiremSortableVariant` · _default `'soft'`_
    Visual style of each container in `containers` mode.
    - **Values:**
      - `plain` — No background or border; only a background change on hover.
      - `outlined` — Surface with a strong border and no shadow.
      - `card` — Card with surface, soft border and shadow. It is the default value.
      - `soft` — Soft gray background with no border. It is the default value for containers.
- **`containerItemLayout`** · `'list' | 'grid'` · _default `'list'`_
    Internal layout of items inside each container: `list` or `grid`.
    - **Values:**
      - `list` — Container items are stacked vertically.
      - `grid` — Container items are arranged in a grid.
- **`columns`** · `number | null`
    Fixed number of grid columns (single list/grid and containers).
- **`gridTemplateColumns`** · `string | null`
    Custom CSS `grid-template-columns` for the item grid (takes precedence over `columns`).
- **`gridTemplateRows`** · `string | null`
    Custom CSS `grid-template-rows` (applies in `layout="grid"` and `layout="custom"`).
- **`gridTemplateAreas`** · `string | null`
    Custom CSS `grid-template-areas`: defines named zones to arrange the grid as needed.
- **`gridAutoFlow`** · `string | null`
    CSS `grid-auto-flow` (`row`, `column`, `dense`, `row dense`, `column dense`…).
- **`gridAutoRows`** · `string | null`
    CSS `grid-auto-rows` for automatically generated rows.
- **`minItemWidth`** · `string` · _default `'12rem'`_
    Minimum width of each item when using the automatic grid.
- **`listClass`** · `string` · _default `''`_
    Extra CSS classes for the list/grid container (`layout` other than `containers`).
- **`listStyle`** · `SiremSortableStyle | null`
    Extra CSS styles for the list/grid container; supports any layout (grid, flex, columns…).
- **`itemClass`** · `SiremSortableItemClassFn<T>` · _default `() => ''`_
    Function returning extra CSS classes per item: `(item, index) => 'my-class'`.
- **`itemStyle`** · `SiremSortableItemStyleFn<T>` · _default `() => null`_
    Function returning extra CSS styles per item: `(item, index) => ({ 'grid-area': 'hero' })`.
- **`containerColumns`** · `number | null`
    Board columns in `containers` mode.
- **`containerGridTemplateColumns`** · `string | null`
    Custom CSS `grid-template-columns` for the container board.
- **`containerMinWidth`** · `string` · _default `'17rem'`_
    Minimum width of each container in `containers` mode.
- **`gap`** · `string` · _default `'0.75rem'`_
    Gap between items and containers (any CSS length).
- **`showHandle`** · `boolean` · _default `true`_
    Shows the built-in drag handle; when hidden, use the whole card or a custom handle with `siremSortableHandle`.
- **`handleOnly`** · `boolean` · _default `false`_
    Allows starting the drag only from a handle (`siremSortableHandle`/`data-sirem-sortable-handle`).
- **`activation`** · `SiremSortableActivation` · _default `'selected'`_
    When to show the controls: `always`, `hover`, `selected` (when selected), `click` (alias of `selected`) or `never`.
    - **Values:**
      - `always` — Controls are always visible.
      - `hover` — Controls appear on hover or focus.
      - `selected` — Controls appear only while the item is selected. It is the default value.
      - `click` — Legacy alias of `selected`.
      - `never` — Controls are never shown; the whole card can still be dragged or the keyboard used.
- **`activeKey`** · `unknown | null`
    Selected item (key from `trackBy` or index); `null` = none.
- **`selectionGroup`** · `string` · _default `'default'`_
    Single-selection group: activating another item or component in the same group deactivates the previous one.
- **`keyboard`** · `boolean` · _default `true`_
    Enables moving items with the arrow keys when focused.
- **`disabled`** · `boolean` · _default `false`_
    Disables reordering (both visual and keyboard).
- **`labelKey`** · `string | null`
    Object key used as the default label when `itemTemplate` is not provided.
- **`trackBy`** · `SiremSortableTrackFn<T>` · _default `defaultTrack`_
    Tracking function for `@for`; defaults to `item.id` or the index.
- **`itemTemplate`** · `TemplateRef<SiremSortableItemContext<T>> | null`
    Custom template for each item; receives `let-item`, `let-index` and `let-containerId`.
- **`containerHeaderTemplate`** · `TemplateRef<SiremSortableContainerHeaderContext<T>> | null`
    Custom template for each container header; receives `let-container`, `let-index` and `let-count`.
- **`ariaLabel`** · `string` · _default `'Elementos ordenables'`_
    Accessible label for the group or list.
- **`emptyText`** · `string` · _default `'Sin elementos.'`_
    Text shown when the list is empty.
- **`containerEmptyText`** · `string` · _default `'Arrastra elementos aquí.'`_
    Text shown when a container is empty.

#### Outputs

- **`reordered`** · `SiremSortableMoveEvent<T>`
    Emitted after reordering in `list`, `grid` or `custom` mode.
- **`containerMoved`** · `SiremSortableContainerMoveEvent<T>`
    Emitted after moving an item within or between containers.

#### Types & schemas

- **`SiremSortableLayout`** · _union_
    Layout of the `sirem-sortable` component.
    - **Definition:** `'list' | 'grid' | 'custom' | 'containers'`
    - `list` — Vertical list of items.
    - `grid` — Configurable grid using `columns`, `gridTemplateColumns` or automatic minimum width.
    - `custom` — Fully free grid and styles: `gridTemplateRows`, `gridTemplateAreas`, `listStyle`, `itemClass` and `itemStyle`.
    - `containers` — Board with multiple containers; supports dragging within and between them.
- **`SiremSortableContainer`** · _interface_
    Item container for `containers` mode (e.g. a board column).
    - **Fields:**
        - `id` · `string` — Unique identifier of the container.
        - `title?` · `string` — Title shown in the default header.
        - `description?` · `string` — Optional short description in the default header.
        - `items` · `T[]` — Items contained in the container.
- **`SiremSortableVariant`** · _union_
    Visual style of each sortable item or container.
    - **Definition:** `'plain' | 'outlined' | 'card' | 'soft'`
    - `plain` — No background or border; only a background change on hover.
    - `outlined` — Surface with a strong border and no shadow.
    - `card` — Card with surface, soft border and shadow. It is the default value.
    - `soft` — Soft gray background with no border. It is the default value for containers.
- **`SiremSortableSize`** · _union_
    Size (padding and typography) of sortable items.
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm` — Compact, ideal for dense lists.
    - `md` — Base size. It is the default value.
    - `lg` — Large, with more breathing room and larger text.
- **`SiremSortableStyle`** · _alias_
    CSS property map for `listStyle`/`itemStyle` (kebab-case or camelCase names).
    - **Definition:** `Record<string, string | number | null | undefined>`
- **`SiremSortableItemClassFn`** · _alias_
    Returns extra CSS classes for an item based on its data and position.
    - **Definition:** `(item: T, index: number) => string`
- **`SiremSortableItemStyleFn`** · _alias_
    Returns extra CSS styles for an item based on its data and position. In `layout="custom"` it can assign `grid-area`, `grid-column`, `grid-row`, etc.
    - **Definition:** `( item: T, index: number, ) => SiremSortableStyle | null`
- **`SiremSortableActivation`** · _union_
    When to show the sorting controls.
    - **Definition:** `'always' | 'hover' | 'selected' | 'click' | 'never'`
    - `always` — Controls are always visible.
    - `hover` — Controls appear on hover or focus.
    - `selected` — Controls appear only while the item is selected. It is the default value.
    - `click` — Legacy alias of `selected`.
    - `never` — Controls are never shown; the whole card can still be dragged or the keyboard used.
- **`SiremSortableTrackFn`** · _alias_
    Tracking function for `@for`; defaults to `item.id` or the index.
    - **Definition:** `(item: T, index: number) => unknown`
- **`SiremSortableItemContext`** · _interface_
    Context received by `itemTemplate` for each item. Use `let-item` (equivalent to `$implicit`) and optionally `let-index`/`let-containerId`.
    - **Fields:**
        - `item` · `T` — The current item, explicit alias.
        - `index` · `number` — Current position inside its list or container (0-based).
        - `containerId` · `string | null` — Container id in `containers` mode; `null` in a single list.
- **`SiremSortableContainerHeaderContext`** · _interface_
    Context received by `containerHeaderTemplate` in `containers` mode. Use `let-container` (equivalent to `$implicit`) and optionally `let-index`/`let-count`.
    - **Fields:**
        - `container` · `SiremSortableContainer<T>` — The current container, explicit alias.
        - `index` · `number` — Container position inside the board (0-based).
        - `count` · `number` — Number of items it currently contains.
- **`SiremSortableMoveEvent`** · _interface_
    `reordered` event when dropping or moving an item with the keyboard in list/grid mode.
    - **Fields:**
        - `item` · `T` — Item that was moved.
        - `fromIndex` · `number` — Previous position (0-based).
        - `toIndex` · `number` — New position (0-based).
        - `items` · `T[]` — Full reordered array.
- **`SiremSortableContainerMoveEvent`** · _interface_
    `containerMoved` event when moving an item within or between containers.
    - **Fields:**
        - `item` · `T` — Item that was moved.
        - `fromContainerId` · `string` — Source container id.
        - `fromIndex` · `number` — Previous position inside the source container (0-based).
        - `toContainerId` · `string` — Target container id.
        - `toIndex` · `number` — New position inside the target container (0-based).
        - `containers` · `SiremSortableContainer<T>[]` — Full updated containers structure.

### `SiremSparkline`

Selector: `sirem-sparkline` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sparkline)

Axis-less mini chart (sparkline) for KPIs inside a card. - `variant="bar"` (default): pill-style bars, ideal for the Bento. - `variant="line"`: smooth polyline, for trends…

#### Inputs

- **`data`** · `number[]` · _required_
    Series of values (positive).
- **`variant`** · `SiremSparklineVariant` · _default `'bar'`_
    Bars (default) or line.
    - **Values:**
      - `bar` — Vertical bars.
      - `line` — Line with filled area.
- **`tone`** · `SiremSparklineTone` · _default `'neutral'`_
    Color of the highlighted value.
    - **Values:**
      - `neutral` — Neutral, no brand color.
      - `accent` — Brand accent (lime).
      - `sage` — Sage green, for calm trends.
      - `danger` — Red, for drops or alerts.
- **`highlight`** · `number | null`
    Highlighted index; `null` leaves them all dim.
- **`height`** · `number` · _default `40`_
    Height in px.
- **`label`** · `string | null`
    Accessible label; without it the chart is decorative.

#### Types & schemas

- **`SiremSparklineVariant`** · _union_
    Sparkline shape (area, line or bars).
    - **Definition:** `'bar' | 'line'`
    - `bar` — Vertical bars.
    - `line` — Line with filled area.
- **`SiremSparklineTone`** · _union_
    Semantic color of the sparkline.
    - **Definition:** `'neutral' | 'accent' | 'sage' | 'danger'`
    - `neutral` — Neutral, no brand color.
    - `accent` — Brand accent (lime).
    - `sage` — Sage green, for calm trends.
    - `danger` — Red, for drops or alerts.

### `SiremSpinner`

Selector: `sirem-spinner` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/spinner)

Loading indicator (`sirem-spinner`) with visual variants and optional label. - `variant`: `ring` (spinning ring, default), `dots` (bouncing dots), `bars` (pulsing bars) or `pulse` (pulsing dot)…

#### Inputs

- **`variant`** · `SiremSpinnerVariant` · _default `'ring'`_
    Visual variant: `ring` (default), `dots`, `bars` or `pulse`.
- **`size`** · `SiremSpinnerSize` · _default `'md'`_
    Size: `sm`, `md` (default) or `lg`.
- **`tone`** · `SiremSpinnerTone` · _default `'default'`_
    Indicator color tone.
- **`label`** · `string` · _default `''`_
    Visible text next to the indicator; when omitted only "Loading…" is announced.

#### Types & schemas

- **`SiremSpinnerVariant`** · _union_
    Loading indicator type.
    - **Definition:** `'ring' | 'dots' | 'bars' | 'pulse'`
    - `ring`
    - `dots`
    - `bars`
    - `pulse`
- **`SiremSpinnerSize`** · _union_
    Loading indicator size.
    - **Definition:** `'sm' | 'md' | 'lg'`
    - `sm`
    - `md`
    - `lg`
- **`SiremSpinnerTone`** · _union_
    Loading indicator color tone.
    - **Definition:** `'default' | 'accent' | 'success' | 'warning' | 'danger'`
    - `default`
    - `accent`
    - `success`
    - `warning`
    - `danger`

### `SiremStatCard`

Selector: `sirem-stat-card` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/stat-card)

KPI card (total patients, month's billing, overdue receivables…). - `variant="soft"` (default): the usual light card. - `variant="tint"`: pastel background of the `color` tone with the icon in a chip…

#### Inputs

- **`label`** · `string` · _required_
    Metric title (e.g. “Active patients”).
- **`value`** · `string | number` · _required_
    Main value, already formatted (`'1.248'`, `'98 %'`…).
- **`delta`** · `number | null`
    Percentage variation; null hides it.
- **`deltaLabel`** · `string` · _default `'vs. periodo anterior'`_
    Text accompanying the variation (`+12.4 % vs. previous period`). Empty leaves only the percentage.
- **`size`** · `'md' | 'sm'` · _default `'md'`_
    `md` (default) or `sm`: compact, for KPI rows.
    - **Values:**
      - `md` — Base size. It is the default value.
      - `sm` — Compact, for KPI rows.
- **`variant`** · `SiremStatVariant` · _default `'soft'`_
    `soft` (light), `tint` (pastel) or `solid` (full colour).
    - **Values:**
      - `soft` — Light card, white with border. Default value.
      - `tint` — Pastel background of the `color` tone, with the icon in a chip.
      - `solid` — Solid color with white text, for strong accents.
- **`surface`** · `SiremSurface` · _default `'solid'`_
    Solid surface (default) or translucent.
    - **Values:**
      - `solid` — Opaque surface.
      - `glass` — Translucent surface with blur.
- **`color`** · `'brand' | 'accent' | 'info' | 'success' | 'warning' | 'danger'` · _default `'brand'`_
    Color for `variant="solid"` or `variant="tint"`.
    - **Values:**
      - `brand` — Brand color. This is the default value.
      - `accent` — Lime accent.
      - `info` — Informative, blue tint.
      - `success` — Success, sage green.
      - `warning` — Warning, amber.
      - `danger` — Error, red.

### `SiremStreamlineIcon`

Selector: `sirem-streamline-icon` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/streamline-icon)

Streamline icon (inline SVG registered by name). Designed for Streamline Ultimate Duotone: it respects the two layers of the SVG (fill `opacity="0.2"` + solid shape) and inherits `currentColor`…

#### Inputs

- **`name`** · `string | null`
    Name registered via `provideStreamlineIcons()`.
- **`svg`** · `string | null`
    Direct SVG (takes precedence over `name`).
- **`size`** · `number` · _default `24`_
    Icon size in px.
- **`label`** · `string | null`
    Accessible name; without it the icon is decorative (`aria-hidden`).

### `SiremSwitch`

Selector: `sirem-switch-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/switch)

Boolean switch (Xubio sync, active state…).

#### Inputs

- **`checked`** · `boolean` · _default `false`_
    Enabled state, with two-way binding.
- **`label`** · `string` · _default `''`_
    Switch text.
- **`description`** · `string` · _default `''`_
    Secondary line under the label.
- **`disabled`** · `boolean` · _default `false`_
    Disables the switch.

### `SiremTextarea`

Selector: `sirem-textarea-field` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/textarea)

Multiline text area (observations, clinical notes…).

#### Inputs

- **`value`** · `string | null`
    Area text, with two-way binding.
- **`label`** · `string` · _default `''`_
    Label visible above the control.
- **`placeholder`** · `string` · _default `''`_
    Help text that appears while the field is empty.
- **`hint`** · `string` · _default `''`_
    Help note under the field; replaced by `error` when present.
- **`error`** · `string` · _default `''`_
    Error message. With text, the field is marked in red and announced.
- **`rows`** · `number` · _default `3`_
    Number of visible lines (initial height).
- **`required`** · `boolean` · _default `false`_
    Marks the field as required (`aria-required` and visual indicator).
- **`disabled`** · `boolean` · _default `false`_
    Disables the control: it cannot be focused or edited.

### `SiremTimeline`

Selector: `sirem-timeline` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/timeline)

Timeline (`sirem-timeline`) for histories, traceability and steps. Variants: - `vertical` (default): vertical line on the left with tone-colored dots…

#### Inputs

- **`items`** · `SiremTimelineItem[]` · _default `[]`_
    Milestones to display (title, description, time, tone, icon and badge).
- **`variant`** · `SiremTimelineVariant` · _default `'vertical'`_
    Visual variant: `vertical` (default), `alternating`, `horizontal`, `compact` or `cards`.
- **`ariaLabel`** · `string | null`
    Optional accessible name for the milestone list.

#### Types & schemas

- **`SiremTimelineItem`** · _interface_
    A milestone of the timeline.
    - **Fields:**
        - `title` · `string` — Milestone title.
        - `description?` · `string` — Optional description below the title.
        - `time?` · `string` — Milestone date or time (free text).
        - `tone?` · `SiremBadgeTone` — Color semantics for the dot and badge.
        - `icon?` · `string` — Optional icon inside the dot (Flaticon UIcons class, e.g. `fi fi-rr-check`).
        - `badge?` · `string` — Optional badge/status text to the right of the title.
        - `badgeTone?` · `SiremBadgeTone` — Badge color semantics; inherits `tone` when omitted.
- **`SiremTimelineVariant`** · _union_
    Visual variant and layout of the timeline.
    - **Definition:** `'vertical' | 'alternating' | 'horizontal' | 'compact' | 'cards'`
    - `vertical`
    - `alternating`
    - `horizontal`
    - `compact`
    - `cards`
- **`SiremBadgeTone`** · _union_
    Color semantics of the badge.
    - **Definition:** `'neutral' | 'info' | 'accent' | 'success' | 'warning' | 'danger'`
    - `neutral` — No color semantics. For informative labels.
    - `info` — Informative, with brand blue tint.
    - `accent` — Brand accent (lime). It stands out without state semantics.
    - `success` — Correct or confirmed.
    - `warning` — Pending or with attention.
    - `danger` — Error, expired or blocked.

### `SiremTopbar`

Selector: `sirem-topbar` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/topbar)

Top bar: hamburger (mobile), workspace on the left, global search (Ctrl+K), special actions and full screen. The user menu is projected into `slot="user"`.

#### Inputs

- **`spaceLabel`** · `string` · _default `'Mi espacio'`_
    Current workspace or site. Emits `spacePressed` to open its picker.
- **`spaceAriaLabel`** · `string` · _default `'workspace'`_
    Workspace text when it is not shown as a button (mobile).
- **`pageTitle`** · `string` · _default `''`_
    Title of the current page (chip next to the workspace).
- **`pageSupTitle`** · `string` · _default `''`_
    Subtitle of the page chip (optional, in small caps).
- **`stickyAppearance`** · `'auto' | SiremTopbarAppearance` · _default `'auto'`_
    Appearance **while the `siremSticky` directive keeps it pinned**. `auto` (default) keeps the one from `appearance`; `elevated`, `glass` or `flat` change the skin when it pins.
- **`blur`** · `boolean` · _default `false`_
    Translucent background with backdrop blur (ideal with `siremSticky`).
- **`transparent`** · `boolean` · _default `false`_
    Transparent background: the app shell shows through the bar. It can be combined with `blur` (transparent + `backdrop-filter`, the classic glass header) or with `floating`/`appearance="cards"`.
- **`shadowOnScroll`** · `boolean` · _default `false`_
    Shows the shadow while scrolling (`shadowOnScroll`): the bar gains elevation as content passes underneath (useful with `siremSticky`).
- **`showSpace`** · `boolean` · _default `true`_
    Shows the workspace/branch button.
- **`floating`** · `boolean` · _default `false`_
    Floating bar: it separates from the edges with margin and radius, with a transparent background (the shell is visible; border + blur give legibility). The left margin can be set by the shell with `--sirem-topbar-inset-left`.
- **`appearance`** · `SiremTopbarAppearance` · _default `'default'`_
    Overall look: `default`, `cards`, `elevated`, `glass` or `flat`.
    - **Values:**
      - `default` — Continuous bar across the full width. This is the default.
      - `cards` — Floating pieces: search box and actions as cards.
      - `elevated` — Surface with shadow: the bar lifts off the content.
      - `glass` — Translucent surface with backdrop blur (glass effect).
      - `flat` — No background, border or shadow: it blends into the page.
- **`searchAlign`** · `SiremTopbarSearchAlign` · _default `'start'`_
    Alignment of the search box; `center` keeps it centered in the bar.
    - **Values:**
      - `start` — Aligned to the start, next to the rest of the elements.
      - `center` — Centered in the bar.
- **`searchPlaceholder`** · `string` · _default `'Buscar pacientes, facturas, placas…'`_
    Muted text of the search box.
- **`searchHighlight`** · `string` · _default `''`_
    Part of the placeholder shown in bold.
- **`searchHint`** · `string` · _default `'Ctrl K'`_
    Suggested key; an empty string hides it.
- **`showFullscreen`** · `boolean` · _default `true`_
    Shows the fullscreen button.
- **`showMenu`** · `boolean` · _default `true`_
    Shows the menu (hamburger) button in responsive mode (< 768 px); on desktop it is always hidden by CSS. Set it to `false` if the mobile menu is opened by another shell control, so you don't leave a button without an action.
- **`showSpaceDot`** · `boolean` · _default `true`_
    Shows the decorative dot next to the workspace.
- **`showSpaceChevron`** · `boolean` · _default `true`_
    Shows the workspace arrow (indicates it opens a selector).

#### Outputs

- **`menuPressed`** · `void`
    Emitted when pressing the menu button (opens the sidebar on mobile).
    - **Returns:** Emits no data: the event carries no payload.
- **`searchPressed`** · `void`
    Emitted when pressing the search box (opens the search palette).
    - **Returns:** Emits no data: the event carries no payload.
- **`spacePressed`** · `void`
    Emitted when pressing the workspace (opens its selector).
    - **Returns:** Emits no data: the event carries no payload.
- **`fullscreenPressed`** · `void`
    Emitted when pressing the fullscreen button.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremTopbarAppearance`** · _alias_
    Overall bar styling (including the `sticky` looks).
    - **Definition:** `'cards' | SiremStickyAppearance`
- **`SiremTopbarSearchAlign`** · _union_
    How the search box is aligned inside the bar.
    - **Definition:** `'start' | 'center'`
    - `start` — Aligned to the start, next to the rest of the elements.
    - `center` — Centered in the bar.
- **`SiremStickyAppearance`** · _union_
    Appearance a bar (topbar, navbar or page-header) can adopt: - `default`: the component own look. - `elevated`: surface + shadow, lifted off the content. - `glass`: translucent surface with backdrop blur. - `flat`: no background, border or shadow; it blends into the page. Used by `appearance` (normal look) and `stickyAppearance` (when stuck), so a bar can change skin as it pins.
    - **Definition:** `'default' | 'elevated' | 'glass' | 'flat'`
    - `default` — The component own look.
    - `elevated` — Surface with shadow: it lifts off the content.
    - `glass` — Translucent surface with backdrop blur (glass effect).
    - `flat` — No background, border or shadow: it blends into the page.

### `SiremUserMenu`

Selector: `sirem-user-menu` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/user-menu)

Profile dropdown menu (user data + actions). Actions can be declared with `groups` (grouped and with icons) or projected freely; any click inside the panel closes it. Usage:

#### Inputs

- **`userName`** · `string` · _required_
    User's name; source of the avatar initials.
- **`userDetail`** · `string` · _default `''`_
    Secondary line under the name (position, site…).
- **`avatarSrc`** · `string | null`
    Profile photo URL; if missing, the initials are used.
- **`avatarBg`** · `string` · _default `''`_
    Background color of the initials (optional; uses the primary by default).
- **`avatarText`** · `string` · _default `''`_
    Forced avatar text (e.g. initials `JP` from a short name); if empty they are derived from `userName`.
- **`groups`** · `SiremUserMenuGroup[]` · _default `[]`_
    Action groups with icons (alternative to projecting content).

#### Outputs

- **`actionPressed`** · `SiremUserMenuAction`
    Emitted with the chosen menu action.
    - **Returns:**
      - `label` · `string` — Text of the action.
      - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-user`).
      - `svg?` · `string` — Inline SVG (duotone / streamline). Takes precedence over `icon`.
      - `danger?` · `boolean` — Marks the action as dangerous (e.g. log out).
      - `disabled?` · `boolean` — Disables the action.
      - `value?` · `any` — Free-form data returned in `actionPressed`.

#### Types & schemas

- **`SiremUserMenuGroup`** · _interface_
    Optional group of actions (with title and automatic separator).
    - **Fields:**
        - `title?` · `string`
        - `actions` · `SiremUserMenuAction[]`
- **`SiremUserMenuAction`** · _interface_
    Action of the user menu.
    - **Fields:**
        - `label` · `string` — Text of the action.
        - `icon?` · `string` — CSS class of the icon (e.g. `fi fi-rr-user`).
        - `svg?` · `string` — Inline SVG (duotone / streamline). Takes precedence over `icon`.
        - `danger?` · `boolean` — Marks the action as dangerous (e.g. log out).
        - `disabled?` · `boolean` — Disables the action.
        - `value?` · `any` — Free-form data returned in `actionPressed`.

## Directives

Standalone directives applied to existing elements.

### `SiremAutofocusDirective`

Selector: `[siremAutofocus]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/autofocus)

Focuses the host element when it comes into view. Usage:

#### Inputs

- **`siremAutofocus`** · `boolean` · _default `true`_
    Enables/disables autofocus (default true).
- **`siremAutofocusDelay`** · `number` · _default `0`_
    Delay in ms before focusing (default 0).

### `SiremClickOutsideDirective`

Selector: `[siremClickOutside]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/click-outside)

Emits when the user clicks outside the host element. Ideal for closing menus, palettes and dropdowns. Usage:

#### Outputs

- **`siremClickOutside`** · `PointerEvent`
    Emitted with the `PointerEvent` when clicked outside the host.
    - **Returns:** Native pointer event.

### `SiremMaskDirective`

Selector: `input[siremMask]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/mask)

Mask directive for `<input>` text fields (`siremMask`). Supports structured masks with wildcard tokens (`00/00/0000`, `(000) 000-0000`) or regular expressions (`/^[0-9]*$/`).

#### Inputs

- **`siremMask`** · `SiremMaskPattern | null`
    Mask pattern (string with tokens, RegExp, or configuration).
- **`siremMaskUnmask`** · `boolean` · _default `false`_
    Emits clean value without fixed separator characters.
- **`siremMaskTokens`** · `Record<string, RegExp>`
    Map of additional or replacement tokens.

#### Outputs

- **`maskedChange`** · `string`
    Emits value with mask format applied.
- **`rawChange`** · `string`
    Emits raw/clean value without literal mask characters.

#### Types & schemas

- **`SiremMaskPattern`** · _alias_
    Mask pattern: tokenized string, RegExp, or advanced configuration.
    - **Definition:** `string | RegExp | SiremMaskConfig`
- **`SiremMaskConfig`** · _interface_
    Advanced mask configuration for inputs.
    - **Fields:**
        - `pattern` · `string | RegExp` — Mask pattern with tokens (e.g. '00/00/0000', '(000) 000-0000') or RegExp.
        - `tokens?` · `Record<string, RegExp>` — Custom map of wildcard tokens to RegExp.
        - `unmask?` · `boolean` — If true, the value without fixed characters is synchronized.

### `SiremNumbersOnlyDirective`

Selector: `input[siremNumbersOnly]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/numbers-only)

Restricts an `<input>` to digits (optionally one decimal). Useful for documents, phones and numeric values. Usage:

#### Inputs

- **`siremNumbersAllowDecimal`** · `boolean` · _default `false`_
    Allows a decimal point (default false).

### `SiremOverlayTrigger`

Selector: `[siremOverlay]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/overlay)

Opens an overlay (context menu, option list, detail card, sidebar/navbar sub-items) in an **upper layer**, so no ancestor `overflow: hidden` clips it.

#### Inputs

- **`siremOverlay`** · `TemplateRef<unknown> | null`
    Template with the panel content. `null` disables the directive.
- **`siremOverlayData`** · `unknown`
    Context that the template receives when instantiated.
- **`siremOverlayTrigger`** · `SiremOverlayTriggerType` · _default `'click'`_
    Event that opens the panel.
    - **Values:**
      - `click` — A single click. It is the default value and the most common one.
      - `dblclick` — Double click. Prevents opening the menu on the first press.
      - `contextmenu` — Right click. The panel appears under the pointer and the browser menu does not appear.
      - `longpress` — Hold for the duration of `siremOverlayLongPressMs`.
      - `hover` — The pointer enters and stays `siremOverlayHoverDelayMs` over the element.
      - `manual` — Ignores mouse events; it only responds to `[(open)]` from code.
- **`siremOverlayPlacement`** · `SiremOverlayPlacement` · _default `'bottom-start'`_
    Desired side and alignment.
    - **Values:**
      - `top` — Above the trigger, centered.
      - `top-start` — Above, aligned to its start.
      - `top-end` — Above, aligned to its end.
      - `bottom` — Below the trigger, centered.
      - `bottom-start` — Below, aligned to its start. Default value.
      - `bottom-end` — Below, aligned to its end.
      - `left` — To the left, vertically centered.
      - `right` — To the right, vertically centered.
      - `inline-start` — At the start of the line: left in LTR, right in RTL.
      - `inline-end` — At the end of the line: right in LTR, left in RTL.
- **`siremOverlayOffset`** · `number` · _default `8`_
    Spacing in px from the trigger.
- **`siremOverlayViewportPadding`** · `number` · _default `8`_
    Margin the panel always leaves against the viewport edges.
- **`siremOverlayLongPressMs`** · `number` · _default `500`_
    Milliseconds to hold (`longpress`).
- **`siremOverlayHoverDelayMs`** · `number` · _default `250`_
    Wait with the pointer over it before opening (`hover`).
- **`siremOverlayHoverHideDelayMs`** · `number` · _default `200`_
    Wait after the pointer leaves the trigger before closing (`hover`). Gives time to enter the panel, which lives outside the element.
- **`siremOverlayClickDelayMs`** · `number` · _default `0`_
    Delay before opening with `click`; useful as a debounce. `0` opens right away.
- **`siremOverlayFlip`** · `boolean` · _default `true`_
    Flips to the opposite side when the preferred one does not fit.
- **`siremOverlayShift`** · `boolean` · _default `true`_
    Offsets on the cross axis so it does not invade the opposite border.
- **`siremOverlayMatchTriggerWidth`** · `boolean` · _default `false`_
    Matches the panel width to the trigger (combos and selectors).
- **`siremOverlayCloseOnOutsideClick`** · `boolean` · _default `true`_
    Closes on click outside the panel.
- **`siremOverlayCloseOnEscape`** · `boolean` · _default `true`_
    Closes with the Escape key.
- **`siremOverlayRepositionOnScroll`** · `boolean` · _default `true`_
    Repositions on scroll or resize; with `false`, it closes.
- **`siremOverlayLockScroll`** · `boolean` · _default `false`_
    Locks global page scrolling while the panel is open.
- **`siremOverlayMaxHeight`** · `number | null, unknown`
    Preferred maximum panel height in px (bounded if it does not fit).
- **`siremOverlayPreventOverlap`** · `boolean` · _default `true`_
    Prevents the overlay from invading or mounting on top of the trigger box.
- **`open`** · `boolean` · _default `false`_
    Opening state, controllable with two-way binding.

#### Outputs

- **`opened`** · `void`
    Emitted when the panel opens.
    - **Returns:** Emits no data: the event carries no payload.
- **`closed`** · `void`
    Emitted when the panel closes.
    - **Returns:** Emits no data: the event carries no payload.

#### Types & schemas

- **`SiremOverlayTriggerType`** · _union_
    Event that opens the overlay.
    - **Definition:** `'click' | 'dblclick' | 'contextmenu' | 'longpress' | 'hover' | 'manual'`
    - `click` — A single click. It is the default value and the most common one.
    - `dblclick` — Double click. Prevents opening the menu on the first press.
    - `contextmenu` — Right click. The panel appears under the pointer and the browser menu does not appear.
    - `longpress` — Hold for the duration of `siremOverlayLongPressMs`.
    - `hover` — The pointer enters and stays `siremOverlayHoverDelayMs` over the element.
    - `manual` — Ignores mouse events; it only responds to `[(open)]` from code.
- **`SiremOverlayPlacement`** · _alias_
    Allowed combination of side and alignment.
    - **Definition:** `SiremOverlaySide | 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end' | 'left-start' | 'left-center' | 'left-end' | 'right-start' | 'right-center' | 'right-end'`
- **`SiremOverlaySide`** · _union_
    Side of the trigger the panel opens from.
    - **Definition:** `'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'`
    - `top`
    - `bottom`
    - `left`
    - `right`
    - `inline-start`
    - `inline-end`

### `SiremSticky`

Selector: `[siremSticky]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/sticky)

Turns any element or component into **sticky** (`position: sticky`), either open or bounded by a limit…

#### Inputs

- **`siremSticky`** · `boolean` · _default `true`_
    Enables pinning (`position: sticky`).
- **`siremStickyOffset`** · `number` · _default `0`_
    Gap to the top edge of the scroll container, in px.
- **`siremStickyLimit`** · `number | null, unknown`
    Maximum pinned travel, in px, before releasing. `null` (default) = no limit. Example: `[siremStickyLimit]="160"`.
- **`siremStickyBoundary`** · `SiremStickyBoundary | null`
    Element whose **bottom edge** limits pinning: the piece detaches up to it and then follows it. Accepts an element, `ElementRef` or CSS selector (`'#fin'`). `null` (default) = no component limit.
- **`siremStickyZIndex`** · `number` · _default `30`_
    `z-index` while pinned.

#### Outputs

- **`siremStickyChange`** · `boolean`
    Emitted when it pins (`true`) and releases (`false`).

#### Types & schemas

- **`SiremStickyBoundary`** · _alias_
    Element that limits pinning (or a CSS selector that resolves it).
    - **Definition:** `HTMLElement | ElementRef<HTMLElement> | string`

### `SiremTooltipDirective`

Selector: `[siremTooltip]` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/tooltip)

Dark floating tooltip with an arrow (Bento reference). It appears on hover or when the element is focused and is announced to screen readers via `aria-describedby` + `role="tooltip"`…

#### Inputs

- **`siremTooltip`** · `string | null`
    Balloon text. `null`/empty shows nothing.
- **`siremTooltipPlacement`** · `SiremTooltipPlacement` · _default `'top'`_
    Side of the element where it is placed.
    - **Values:**
      - `top` — Above the element.
      - `bottom` — Below the element.
      - `left` — To the left.
      - `right` — To the right.
- **`siremTooltipDelay`** · `number` · _default `120`_
    Appearance delay in ms (0 = immediate).
- **`siremTooltipDisabled`** · `boolean` · _default `false`_
    Disables the tooltip without removing the attribute.

#### Types & schemas

- **`SiremTooltipPlacement`** · _union_
    Side the tooltip appears on.
    - **Definition:** `'top' | 'bottom' | 'left' | 'right'`
    - `top` — Above the element.
    - `bottom` — Below the element.
    - `left` — To the left.
    - `right` — To the right.

## Pipes

Standalone template pipes.

### `SiremAgePipe`

Selector: `pipe siremAge` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/age)

Computes the age in years from an ISO birth date. Usage: `{{ '1990-05-01' | siremAge }}` → `35 años`

#### Parameters

- **`value`** · `string | Date | null | undefined` · _required_
    Birth date, in ISO `yyyy-MM-dd` or as `Date`.

### `SiremMoneyPipe`

Selector: `pipe siremMoney` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/money)

Formats a value as es-CO currency without decimals. Usage: `{{ 250000 | siremMoney }}` → `$ 250.000`

#### Parameters

- **`value`** · `number | string | null | undefined` · _required_
    Amount, as a number or text (`'250000'`).
- **`currencyCode`** · `string` · _default `'COP'`_
    ISO 4217 currency of the format (`COP` by default).

### `SiremPhonePipe`

Selector: `pipe siremPhone` · [Demo](https://deorta-dev.github.io/ng-sirem-ui/demo/phone)

Formats a 10-digit Colombian phone into 3-3-4 blocks. Usage: `{{ '3001112233' | siremPhone }}` → `300 111 2233`

#### Parameters

- **`value`** · `string | number | null | undefined` · _required_
    10-digit phone; separators are ignored.

### `SiremTranslatePipe`

Selector: `pipe siremTranslate`

Reactive pipe to translate SIREM UI internationalization keys. Usage:

#### Parameters

- **`key`** · `SiremI18nKey | string` · _required_
    Parameter of `transform`.
- **`params?`** · `Record<string, string | number>`
    Parameter of `transform`.
- **`fallback?`** · `string`
    Parameter of `transform`.

## HTTP interceptors

`HttpInterceptorFn` functions registered with
`provideHttpClient(withInterceptors([...]))`.

### `siremAuthInterceptor`

Adds `Authorization: Bearer <token>` to every request when the configured
provider returns a token. Configure it with
`provideSiremAuth(() => string | null)` (no token by default).

```ts
providers: [
  provideHttpClient(withInterceptors([siremAuthInterceptor])),
  provideSiremAuth(() => localStorage.getItem('token')),
]
```

### `siremBaseUrlInterceptor`

Prefixes relative requests (`/api/...`) with the base URL; absolute URLs
(`http…`) pass through untouched. It is the natural companion of the
`optionsEndpoint` remote fields. Configure it with
`provideSiremApiUrl('https://api.sirem.com')`.

```ts
providers: [
  provideHttpClient(withInterceptors([siremBaseUrlInterceptor])),
  provideSiremApiUrl('https://api.sirem.com'),
]
```

## Development

Repo commands (library + demo):

```bash
npm start            # demo catalogue → http://localhost:4200
npm run build:lib    # ng build deorta-sirem-ui → dist/
npm run build        # library + demo
npm test             # vitest (library + demo)
```

## Publishing to npm

```bash
npm login            # once per machine (browser; OTP if 2FA is on)
npm run publish:lib  # build, bump the version (patch) and publish dist/
```

`publish:lib` bumps the version automatically before publishing (`0.1.2` →
`0.1.3`). If the build or the publish fails, the version is restored, so no
number is wasted. To choose the bump:

```bash
npm run publish:lib -- minor        # 0.1.2 → 0.2.0
npm run publish:lib -- major        # 0.1.2 → 1.0.0
npm run publish:lib -- 1.0.0-rc.1   # exact version
npm run publish:lib -- --dry-run    # rehearsal: builds, does not publish
npm run publish:lib -- --no-bump    # republish the current version
```

Shortcuts `npm run publish:lib:minor` and `npm run publish:lib:major` are also
available. The script creates no commit or tag: after publishing, commit the
library `package.json` (and tag `vX.Y.Z` if you use tags).

The package is published as `@deorta-dev/ng-sirem-ui` and contains the library only
(`dist/deorta-sirem-ui`), not the demo. It ships the token stylesheet at
`src/lib/theme/sirem-theme.css` (short alias: `@deorta-dev/ng-sirem-ui/theme.css`);
Angular, `codemirror`, `rxjs` and `echarts` are `peerDependencies`, so a
consumer only installs the package plus its peers. To inspect the tarball
before publishing: `npm run pack:lib`.

## Attribution

When you ship an app using the library: `Uicons by [Flaticon](https://www.flaticon.com/uicons)` plus the Streamline credit required by the set you use (see `docs/STREAMLINE.md`).
