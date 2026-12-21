#!/usr/bin/env python3
"""
Genera la referencia completa de la librería en dos idiomas:

- `README.md`     (inglés)
- `README.es.md`  (español)

La fuente de verdad es el JSDoc del código, ya extraído por
`tools/generate-api-glossary.py`: de ahí salen resumen, propiedades, tipos,
valores, esquemas de salida e interfaces. El inglés se resuelve con
`tools/readme-en.json` (mapa «texto original → traducción»); si falta una
traducción se avisa por consola y se deja el texto original.

Uso: `python3 tools/generate-readmes.py`
"""

from __future__ import annotations

import importlib.util
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOOLS = ROOT / "tools"
DEMO_PAGES = ROOT / "projects" / "demo" / "src" / "app" / "pages"
DEMO_URL = "https://deorta-dev.github.io/ng-sirem-ui"
# Artefactos que se muestran dentro de la página demo de otro componente.
DEMO_ALIASES = {"collapsible-group": "collapsible"}


def load_module(name: str, path: pathlib.Path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader
    spec.loader.exec_module(module)
    return module


glossary = load_module("glossary", TOOLS / "generate-api-glossary.py")

EN_MAP: dict[str, str] = {}
EN_PATH = TOOLS / "readme-en.json"
if EN_PATH.exists():
    EN_MAP = json.loads(EN_PATH.read_text(encoding="utf-8"))

MISSING: set[str] = set()


def tr(lang: str, text: str | None) -> str:
    """Traduce un texto del JSDoc. En inglés cae al original si no hay mapa."""
    if not text:
        return ""
    if lang == "es":
        return text
    done = EN_MAP.get(text)
    if done:
        return done
    MISSING.add(text)
    return text


def kind_label(lang: str, kind: str) -> str:
    return {
        "es": {"Input": "entrada", "Output": "salida", "Method": "método", "Pipe": "parámetro"},
        "en": {"Input": "input", "Output": "output", "Method": "method", "Pipe": "parameter"},
    }[lang].get(kind, kind)


def type_label(lang: str, kind: str) -> str:
    return {
        "es": {"interface": "interfaz", "union": "unión", "alias": "alias"},
        "en": {"interface": "interface", "union": "union", "alias": "alias"},
    }[lang].get(kind, kind)


PROSE = {
    "es": {
        "title": "@deorta-dev/ng-sirem-ui",
        "tagline": "Librería Angular de componentes SIREM",
        "badge_kofi": "[![Ko-fi](https://img.shields.io/badge/Ko--fi-Apoyar%20el%20proyecto-F16061?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/deortadev)",
        "intro": (
            "Librería de componentes **Angular 21 standalone** con **Tailwind CSS v4**, "
            "iconos Flaticon UIcons, iconos duotone (Phosphor) y registro de iconos "
            "Streamline Ultimate Duotone. Incluye modo claro/oscuro por tokens y un "
            "catálogo de demo con una página en vivo por componente (`npm start`)."
        ),
        "install": "Instalación",
        "demo_live": "🌐 **Demo en vivo:** https://deorta-dev.github.io/ng-sirem-ui/",
        "release_title": "Novedades 0.5.0",
        "release_body": (
            "- **Phone field (`sirem-phone-field`):** campo de teléfono internacional con "
            "245 países e indicativos, búsqueda por nombre/ISO/indicativo, i18n y valor E.164.\n"
            "- **Search palette (`sirem-search-palette`):** botón de acción multipropósito "
            "opcional y deshabilitable (`actionButton` / `actionPressed`) y adaptación al "
            "viewport móvil con teclado.\n"
            "- **Overlays y teclado móvil:** `sirem-overlay-*` y los paneles de inputs/menús "
            "siguen `visualViewport`, se reubican y hacen scroll dentro del área visible.\n"
            "- **Segmented (`sirem-segmented`):** scroll horizontal cuando las opciones no "
            "caben, con rueda/trackpad/gesto táctil y `stretch` adaptativo.\n"
            "- **Countdown (`sirem-countdown`):** cuenta regresiva por duración o fecha "
            "objetivo con indicador lineal, circular o solo dígitos y estado crítico.\n"
            "- **Skeleton y Spinner:** `sirem-skeleton` (`text`, `title`, `rect`, `circle`, "
            "`card`; shimmer/pulse) y `sirem-spinner` (`ring`, `dots`, `bars`, `pulse`).\n"
            "- **Timeline (`sirem-timeline`):** nuevas variantes `alternating`, `horizontal`, "
            "`compact` y `cards`, con iconos y badges.\n"
            "- Incluye las novedades de `0.4.0`: badges accionables, mensajes y cierre "
            "configurable en la paleta.\n\n"
            "Detalle completo en [CHANGELOG.md](./CHANGELOG.md)."
        ),
        "consume": "Consumir en otro proyecto",
        "consume_note": (
            "La librería no empaqueta CSS: el consumidor define los tokens SIREM. "
            "Snippet mínimo en el `styles.css` de la app:"
        ),
        "tokens": "Tokens semánticos",
        "tokens_note": (
            "Los estilos de la librería usan **solo** tokens `--sirem-*`. La forma más "
            "corta de tenerlos todos (con su variante oscura) es importar el fichero de tema:"
        ),
        "dark": "Modo oscuro",
        "dark_note": (
            "Se activa con `document.documentElement.dataset.theme = 'dark'` "
            "(`light` por defecto). Cada `--sirem-*` tiene override en "
            "`:root[data-theme='dark']`; los radios no dependen del tema."
        ),
        "i18n": "Internacionalización y personalización de textos",
        "i18n_note": (
            "SIREM UI detecta automáticamente el idioma configurado en el navegador del usuario "
            "(`navigator.language`) y lo establece por defecto, guardando las selecciones en "
            "`localStorage`. Todos los componentes con textos internos se adaptan reactivamente.\n\n"
            "### 1. Configuración global y nuevos idiomas (`app.config.ts`)\n\n"
            "```ts\n"
            "import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';\n\n"
            "providers: [\n"
            "  provideSiremI18n({\n"
            "    defaultLang: 'es',       // Fallback inicial si no se detecta idioma\n"
            "    autoDetect: true,        // Detectar automáticamente el idioma del navegador\n"
            "    storageKey: 'sirem-lang', // Clave donde se guarda en localStorage\n"
            "    dictionaries: {\n"
            "      // Sobreescribir textos o registrar nuevos idiomas (pt, fr, etc.):\n"
            "      pt: {\n"
            "        'common.save': 'Salvar',\n"
            "        'common.cancel': 'Cancelar',\n"
            "        'common.search': 'Pesquisar…',\n"
            "        'common.noResults': 'Nenhum resultado',\n"
            "      },\n"
            "    },\n"
            "  }),\n"
            "];\n"
            "```\n\n"
            "### 2. Personalización a nivel de componente\n\n"
            "Cada componente permite sobreescribir sus textos mediante inputs (máxima prioridad):\n\n"
            "- `<sirem-search-field [placeholder]=\"'Buscar por nombre o cédula…'\" />`\n"
            "- `<sirem-empty-state [title]=\"'No se encontraron pacientes'\" />`\n"
            "- `<sirem-confirm-dialog [confirmLabel]=\"'Sí, eliminar'\" [cancelLabel]=\"'Volver'\" />`\n"
            "- `<sirem-dynamic-form [submitLabel]=\"'Crear cita'\" [cancelLabel]=\"'Descartar'\" />`\n"
            "- `<sirem-data-table [emptyText]=\"'No hay movimientos para este periodo'\" ... />`\n\n"
            "### 3. Conmutar idioma en la interfaz y traducir con Pipe\n\n"
            "- **Selector de idioma listo para usar:** `<sirem-lang-toggle />` (conmuta entre ES / EN y guarda en el navegador).\n"
            "- **Servicio programático:** Inyecta `SiremI18nService` y llama a `i18n.setLang('en')` o `i18n.registerDictionary('de', { ... })`.\n"
            "- **Pipe de traducción:** `{{ 'common.save' | siremTranslate }}` o `{{ 'searchPalette.noResults' | siremTranslate:{ query: q } }}`."
        ),
        "reference": "Referencia de la API",
        "reference_note": (
            "Todas las propiedades documentadas de cada artefacto: tipo, valor por "
            "defecto, para qué sirve, valores admitidos y qué devuelve cada salida. "
            "Debajo aparecen los esquemas, tipos e interfaces que usa cada uno."
        ),
        "selector": "Selector",
        "demo": "Demo",
        "page": "Página",
        "inputs": "Entradas",
        "outputs": "Salidas",
        "methods": "Métodos",
        "params": "Parámetros",
        "types": "Tipos y esquemas",
        "default": "por defecto",
        "required": "obligatorio",
        "optional": "opcional",
        "values": "Valores",
        "returns": "Devuelve",
        "fields": "Campos",
        "definition": "Definición",
        "no_docs": "Sin documentación.",
        "develop": "Desarrollo",
        "develop_note": "Comandos del repo (librería + demo):",
        "publish": """## Publicar en npm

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
pares. Para revisar el contenido antes de publicar: `npm run pack:lib`.""",
        "sponsorship": "☕ Apoyar el proyecto y patrocinar características",
        "sponsorship_note": (
            "SIREM UI es software libre e independiente. Si te ahorra tiempo de desarrollo, "
            "lo usas en tus aplicaciones o quieres impulsar nuevas características:\n\n"
            "- ☕ **Invitar a un café**: Apoya el mantenimiento continuo y la actualización de dependencias en [Ko-fi](https://ko-fi.com/deortadev).\n"
            "- ⚡ **Priorizar un Issue o Bug**: Indica el enlace de tu issue en la nota de donación para revisión prioritaria.\n"
            "- 🎨 **Patrocinar un Componente**: ¿Necesitas un componente o variante específica para tu empresa? "
            "Financia su desarrollo en Ko-fi para incluirlo con prioridad en el próximo release con créditos y mención oficial.\n"
            "- 🚀 **Proponer componente prioritario**: [Abrir issue de componente patrocinado](https://github.com/Deorta-Dev/ng-sirem-ui/issues/new?template=feature_sponsored.yml).\n\n"
            "[👉 Donar / Patrocinar en Ko-fi (ko-fi.com/deortadev)](https://ko-fi.com/deortadev)"
        ),
        "attribution": "Atribución",
        "attribution_note": (
            "Al publicar una app que use la librería: "
            "`Uicons by [Flaticon](https://www.flaticon.com/uicons)` y el crédito a "
            "Streamline según la licencia del set usado (ver `docs/STREAMLINE.md`)."
        ),
        "groups": {"component": "Componentes", "directive": "Directivas", "pipe": "Pipes"},
        "contents": "Contenido",
        "group_note": {
            "component": "Componentes standalone con selector `sirem-*`.",
            "directive": "Directivas standalone que se aplican a elementos existentes.",
            "pipe": "Pipes standalone para plantillas.",
        },
        "interceptors": """## Interceptores HTTP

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
""",
        "lang_link": "🇬🇧 [English version](./README.md)",
    },
    "en": {
        "title": "@deorta-dev/ng-sirem-ui",
        "tagline": "SIREM Angular component library",
        "badge_kofi": "[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support%20the%20project-F16061?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/deortadev)",
        "intro": (
            "**Angular 21 standalone** component library built with **Tailwind CSS v4**, "
            "Flaticon UIcons, duotone icons (Phosphor) and a registry for Streamline "
            "Ultimate Duotone icons. Light/dark theming is driven by design tokens, and "
            "every component ships with a live demo page (`npm start`)."
        ),
        "install": "Install",
        "demo_live": "🌐 **Live demo:** https://deorta-dev.github.io/ng-sirem-ui/",
        "release_title": "What's new in 0.5.0",
        "release_body": (
            "- **Phone field (`sirem-phone-field`):** international phone field with 245 "
            "countries and dial codes, search by name/ISO/dial code, i18n and E.164 value.\n"
            "- **Search palette (`sirem-search-palette`):** optional disableable multi-purpose "
            "action button (`actionButton` / `actionPressed`) and mobile keyboard/visual "
            "viewport adaptation.\n"
            "- **Mobile overlays & keyboard:** `sirem-overlay-*` and input option/menu panels "
            "follow `visualViewport`, reposition and scroll inside the visible area.\n"
            "- **Segmented (`sirem-segmented`):** horizontal scrolling when options overflow, "
            "with wheel/trackpad/touch and adaptive `stretch`.\n"
            "- **Countdown (`sirem-countdown`):** countdown by duration or target date/time "
            "with linear, circular or digits-only indicator and critical state.\n"
            "- **Skeleton & Spinner:** `sirem-skeleton` (`text`, `title`, `rect`, `circle`, "
            "`card`; shimmer/pulse) and `sirem-spinner` (`ring`, `dots`, `bars`, `pulse`).\n"
            "- **Timeline (`sirem-timeline`):** new `alternating`, `horizontal`, `compact` "
            "and `cards` variants with icons and badges.\n"
            "- Includes the `0.4.0` highlights: actionable badges, messages and configurable "
            "close behavior in the palette.\n\n"
            "Full details in [CHANGELOG.md](./CHANGELOG.md)."
        ),
        "consume": "Using it in another project",
        "consume_note": (
            "The library ships no CSS: the consuming app defines the SIREM tokens. "
            "Minimal `styles.css`:"
        ),
        "tokens": "Semantic tokens",
        "tokens_note": (
            "Library styles use **only** `--sirem-*` tokens. The shortest way to get "
            "them all (including the dark overrides) is importing the theme file:"
        ),
        "dark": "Dark mode",
        "dark_note": (
            "Enabled with `document.documentElement.dataset.theme = 'dark'` "
            "(`light` by default). Every `--sirem-*` token is overridden under "
            "`:root[data-theme='dark']`; radii do not depend on the theme."
        ),
        "i18n": "Internationalization & Text Customization",
        "i18n_note": (
            "SIREM UI automatically detects the user's browser language (`navigator.language`) "
            "and sets it as default, persisting user choices in `localStorage`. All components with "
            "internal labels reactively update.\n\n"
            "### 1. Global configuration & new languages (`app.config.ts`)\n\n"
            "```ts\n"
            "import { provideSiremI18n } from '@deorta-dev/ng-sirem-ui';\n\n"
            "providers: [\n"
            "  provideSiremI18n({\n"
            "    defaultLang: 'en',       // Initial fallback\n"
            "    autoDetect: true,        // Automatically detect browser language\n"
            "    storageKey: 'sirem-lang', // localStorage key\n"
            "    dictionaries: {\n"
            "      // Override existing strings or register new languages (pt, fr, etc.):\n"
            "      pt: {\n"
            "        'common.save': 'Salvar',\n"
            "        'common.cancel': 'Cancelar',\n"
            "        'common.search': 'Pesquisar…',\n"
            "        'common.noResults': 'Nenhum resultado',\n"
            "      },\n"
            "    },\n"
            "  }),\n"
            "];\n"
            "```\n\n"
            "### 2. Component-level customization\n\n"
            "Every component allows overriding its text labels via inputs (highest precedence):\n\n"
            "- `<sirem-search-field [placeholder]=\"'Search by name or ID…'\" />`\n"
            "- `<sirem-empty-state [title]=\"'No patients found'\" />`\n"
            "- `<sirem-confirm-dialog [confirmLabel]=\"'Yes, delete'\" [cancelLabel]=\"'Go back'\" />`\n"
            "- `<sirem-dynamic-form [submitLabel]=\"'Create appointment'\" [cancelLabel]=\"'Discard'\" />`\n"
            "- `<sirem-data-table [emptyText]=\"'No records found for this period'\" ... />`\n\n"
            "### 3. Language switcher & translation pipe\n\n"
            "- **Ready-to-use toggle component:** `<sirem-lang-toggle />` (toggles between ES / EN and persists preference).\n"
            "- **Programmatic service:** Inject `SiremI18nService` and call `i18n.setLang('es')` or `i18n.registerDictionary('de', { ... })`.\n"
            "- **Reactive translation pipe:** `{{ 'common.save' | siremTranslate }}` or `{{ 'searchPalette.noResults' | siremTranslate:{ query: q } }}`."
        ),
        "reference": "API reference",
        "reference_note": (
            "Every documented member of every artifact: type, default value, what it is "
            "for, accepted values and what each output emits. The schemas, types and "
            "interfaces each artifact uses are listed underneath."
        ),
        "selector": "Selector",
        "demo": "Demo",
        "page": "Page",
        "inputs": "Inputs",
        "outputs": "Outputs",
        "methods": "Methods",
        "params": "Parameters",
        "types": "Types & schemas",
        "default": "default",
        "required": "required",
        "optional": "optional",
        "values": "Values",
        "returns": "Returns",
        "fields": "Fields",
        "definition": "Definition",
        "no_docs": "Not documented.",
        "develop": "Development",
        "develop_note": "Repo commands (library + demo):",
        "publish": """## Publishing to npm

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
before publishing: `npm run pack:lib`.""",
        "sponsorship": "☕ Support the project & Sponsor features",
        "sponsorship_note": (
            "SIREM UI is independent open-source software. If it saves you development time, "
            "powers your applications, or you want to request new features:\n\n"
            "- ☕ **Buy a coffee**: Support ongoing maintenance and dependency upgrades on [Ko-fi](https://ko-fi.com/deortadev).\n"
            "- ⚡ **Priority Issue / Bugfix**: Include your GitHub issue link in your donation note for fast-track review.\n"
            "- 🎨 **Sponsor a Component**: Need a custom component or variant tailored for your company? "
            "Sponsor its development on Ko-fi to prioritize it for the upcoming release with official credits.\n"
            "- 🚀 **Request prioritized feature**: [Open sponsored feature issue](https://github.com/Deorta-Dev/ng-sirem-ui/issues/new?template=feature_sponsored.yml).\n\n"
            "[👉 Donate / Sponsor on Ko-fi (ko-fi.com/deortadev)](https://ko-fi.com/deortadev)"
        ),
        "attribution": "Attribution",
        "attribution_note": (
            "When you ship an app using the library: "
            "`Uicons by [Flaticon](https://www.flaticon.com/uicons)` plus the Streamline "
            "credit required by the set you use (see `docs/STREAMLINE.md`)."
        ),
        "groups": {"component": "Components", "directive": "Directives", "pipe": "Pipes"},
        "contents": "Contents",
        "group_note": {
            "component": "Standalone components with a `sirem-*` selector.",
            "directive": "Standalone directives applied to existing elements.",
            "pipe": "Standalone template pipes.",
        },
        "interceptors": """## HTTP interceptors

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
""",
        "lang_link": "🇪🇸 [Versión en español](./README.es.md)",
    },
}

CONSUME_SNIPPET = {
    "es": """```bash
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
```""",
    "en": """```bash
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
```""",
}

DEV_COMMANDS = {
    "es": """```bash
npm start            # catálogo de demo → http://localhost:4200
npm run build:lib    # ng build deorta-sirem-ui → dist/
npm run build        # librería + demo
npm test             # vitest (librería + demo)
```""",
    "en": """```bash
npm start            # demo catalogue → http://localhost:4200
npm run build:lib    # ng build deorta-sirem-ui → dist/
npm run build        # library + demo
npm test             # vitest (library + demo)
```""",
}


def group_of(section: dict) -> str:
    selector = section.get("selector") or ""
    if selector.startswith("pipe "):
        return "pipe"
    if "[" in selector:
        return "directive"
    return "component"


def demo_slug(section: dict) -> str | None:
    """Slug de la página demo del artefacto, si existe."""
    slug = section.get("slug")
    if not slug:
        return None
    slug = DEMO_ALIASES.get(slug, slug)
    return slug if (DEMO_PAGES / f"{slug}-demo").exists() else None


def demo_link(section: dict, lang: str) -> str | None:
    slug = demo_slug(section)
    if not slug:
        return None
    return f"[{PROSE[lang]['demo']}]({DEMO_URL}/demo/{slug})"


def demo_name(section: dict) -> str:
    """Nombre de la galería; enlaza a su demo en vivo si existe la página."""
    name = f"`{section['name']}`"
    slug = demo_slug(section)
    return f"[{name}]({DEMO_URL}/demo/{slug})" if slug else name


def bullet_values(lines: list[str], values, lang: str, indent: str, label: str | None = None):
    items = [v for v in (values or []) if v]
    if not items:
        return
    if label:
        lines.append(f"{indent}- **{label}:**")
        indent = indent + "  "
    for value in items:
        text = tr(lang, value.get("description"))
        if text:
            lines.append(f"{indent}- `{value['value']}` — {text}")
        else:
            lines.append(f"{indent}- `{value['value']}`")


def bullet_fields(lines: list[str], fields, lang: str, indent: str, label: str | None = None):
    items = [f for f in (fields or []) if f]
    if not items:
        return
    if label:
        lines.append(f"{indent}- **{label}:**")
        indent = indent + "  "
    for field in items:
        name = field["name"] + ("?" if field.get("optional") else "")
        text = tr(lang, field.get("description"))
        tail = f" — {text}" if text else ""
        lines.append(f"{indent}- `{name}` · `{field['type']}`{tail}")


def render_entry(lines: list[str], entry: dict, lang: str):
    parts = [f"`{entry['type']}`"]
    extra = []
    if entry.get("default") is not None:
        extra.append(f"{PROSE[lang]['default']} `{entry['default']}`")
    if entry.get("required"):
        extra.append(PROSE[lang]["required"])
    head = f"- **`{entry['name']}`** · {' · '.join(parts)}"
    if extra:
        head += f" · _{', '.join(extra)}_"
    lines.append(head)

    description = tr(lang, entry.get("description"))
    if description:
        lines.append(f"    {description}")

    bullet_values(lines, entry.get("values"), lang, "    ", PROSE[lang]["values"])
    bullet_fields(lines, entry.get("returns"), lang, "    ", PROSE[lang]["returns"])

    returns_text = tr(lang, entry.get("returnsText"))
    if returns_text:
        lines.append(f"    - **{PROSE[lang]['returns']}:** {returns_text}")


def render_type(lines: list[str], type_info: dict, lang: str):
    lines.append(
        f"- **`{type_info['name']}`** · _{type_label(lang, type_info['kind'])}_"
    )
    description = tr(lang, type_info.get("description"))
    if description:
        lines.append(f"    {description}")
    if type_info.get("definition"):
        lines.append(f"    - **{PROSE[lang]['definition']}:** `{type_info['definition']}`")
    bullet_values(lines, type_info.get("values"), lang, "    ")
    if type_info.get("fields"):
        lines.append(f"    - **{PROSE[lang]['fields']}:**")
        for field in type_info["fields"]:
            name = field["name"] + ("?" if field.get("optional") else "")
            text = tr(lang, field.get("description"))
            tail = f" — {text}" if text else ""
            lines.append(f"        - `{name}` · `{field['type']}`{tail}")

def render_section(section: dict, lang: str) -> list[str]:
    lines: list[str] = [f"### `{section['name']}`", ""]
    meta = []
    if section.get("selector"):
        meta.append(f"{PROSE[lang]['selector']}: `{section['selector']}`")
    link = demo_link(section, lang)
    if link:
        meta.append(link)
    if meta:
        lines.append(" · ".join(meta))
        lines.append("")
    if section.get("summary"):
        lines.append(tr(lang, section["summary"]))
        lines.append("")

    entries = section["entries"]
    is_pipe = group_of(section) == "pipe"

    if is_pipe:
        lines.append(f"#### {PROSE[lang]['params']}")
        lines.append("")
        for entry in entries:
            render_entry(lines, entry, lang)
        lines.append("")
    else:
        for kind, title in (
            ("Input", PROSE[lang]["inputs"]),
            ("Output", PROSE[lang]["outputs"]),
            ("Method", PROSE[lang]["methods"]),
        ):
            group = [e for e in entries if e["kind"] == kind]
            if not group:
                continue
            lines.append(f"#### {title}")
            lines.append("")
            for entry in group:
                render_entry(lines, entry, lang)
            lines.append("")

    if section.get("types"):
        lines.append(f"#### {PROSE[lang]['types']}")
        lines.append("")
        for type_info in section["types"]:
            render_type(lines, type_info, lang)
        lines.append("")

    return lines


def build(lang: str) -> str:
    sections = glossary.extract()
    prose = PROSE[lang]
    lines: list[str] = [
        f"# {prose['title']}",
        "",
        f"**{prose['tagline']}** · {prose['lang_link']}",
        "",
        prose["badge_kofi"],
        "",
        prose["intro"],
        "",
        prose["demo_live"],
        "",
        "## " + prose["release_title"],
        "",
        prose["release_body"],
        "",
        "## " + prose["install"],
        "",
        "### " + prose["consume"],
        "",
        prose["consume_note"],
        "",
        CONSUME_SNIPPET[lang],
        "",
        "### " + prose["tokens"],
        "",
        prose["tokens_note"],
        "",
        "```css",
        "@import '@deorta-dev/ng-sirem-ui/src/lib/theme/sirem-theme.css';",
        "```",
        "",
        "### " + prose["dark"],
        "",
        prose["dark_note"],
        "",
        "### " + prose["i18n"],
        "",
        prose["i18n_note"],
        "",
        "## " + prose["sponsorship"],
        "",
        prose["sponsorship_note"],
        "",
        "## " + prose["reference"],
        "",
        prose["reference_note"],
        "",
    ]

    grouped: dict[str, list[dict]] = {"component": [], "directive": [], "pipe": []}
    for section in sections:
        grouped[group_of(section)].append(section)
    for group in grouped.values():
        group.sort(key=lambda s: s["name"])

    lines.append("### " + prose["contents"])
    lines.append("")
    for key, items in grouped.items():
        if not items:
            continue
        lines.append(f"- **{prose['groups'][key]}**")
        for section in items:
            anchor = section["name"].lower().replace(" ", "-")
            lines.append(f"    - [`{section['name']}`](#{anchor})")
    lines.append("")

    for key, items in grouped.items():
        if not items:
            continue
        lines.append("## " + prose["groups"][key])
        lines.append("")
        lines.append(prose["group_note"][key])
        lines.append("")
        for section in items:
            lines.extend(render_section(section, lang))

    lines.append(prose["interceptors"].rstrip())
    lines.append("")
    lines += [
        "## " + prose["develop"],
        "",
        prose["develop_note"],
        "",
        DEV_COMMANDS[lang],
        "",
    ]
    lines.append(prose["publish"].rstrip())
    lines.append("")
    lines += [
        "## " + prose["attribution"],
        "",
        prose["attribution_note"],
        "",
    ]
    return "\n".join(lines).rstrip() + "\n"


PACKAGE_README = ROOT / "projects" / "deorta-sirem-ui" / "README.md"
CATALOG_TS = ROOT / "projects" / "demo" / "src" / "app" / "data" / "catalog.ts"
GALLERY_START = "<!-- galeria:start -->"
GALLERY_END = "<!-- galeria:end -->"


def gallery_summary(text: str | None, limit: int = 180) -> str:
    """Resume el JSDoc en una sola línea apta para una celda de tabla."""
    if not text:
        return ""
    text = text.replace("|", "\\|")
    # Las listas inline del JSDoc (" - `vertical`: …", " - Con …") rompen la celda.
    parts = re.split(r"\s-\s", text)
    text = parts[0]
    cut = len(parts) > 1
    # El bloque de ejemplo que sigue a "Uso:" no viaja en la galería.
    text, removed = re.subn(r"\s*Uso:?\s*$", "", text, flags=re.I)
    cut = cut or bool(removed)
    if text.endswith(":"):
        text = text[:-1].rstrip()
        cut = True
    if len(text) > limit:
        text = text[:limit].rsplit(" ", 1)[0].rstrip(" .,;:")
        cut = True
    text = text.rstrip()
    return text.rstrip(" .;,") + ("…" if cut else "")


def parse_catalog() -> list[dict[str, str]]:
    """Lee las entradas de `catalog.ts` (slug, nombre, selector, sección…)."""
    if not CATALOG_TS.exists():
        return []
    src = CATALOG_TS.read_text(encoding="utf-8")
    pattern = re.compile(
        r"\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)',\s*selector:\s*'([^']+)',"
        r"\s*category:\s*'([^']+)',\s*description:\s*'([^']+)'"
        r"(?:,\s*section:\s*'([^']+)')?",
        re.S,
    )
    return [
        {
            "slug": m.group(1),
            "name": m.group(2),
            "selector": m.group(3),
            "category": m.group(4),
            "description": m.group(5),
            "section": m.group(6) or "componentes",
        }
        for m in pattern.finditer(src)
    ]


def build_gallery() -> str:
    """Galería del README de npm: artefactos de la librería + páginas demo."""
    sections = glossary.extract()
    groups: dict[str, list[dict]] = {"component": [], "directive": [], "pipe": []}
    for section in sections:
        groups[group_of(section)].append(section)

    titles = {
        "component": ("Componentes", "Componente"),
        "directive": ("Directivas", "Directiva"),
        "pipe": ("Pipes", "Pipe"),
    }

    lines: list[str] = []
    for key in ("component", "directive", "pipe"):
        items = sorted(groups[key], key=lambda s: s["name"].lower())
        if not items:
            continue
        title, column = titles[key]
        lines += [
            f"### {title}",
            "",
            f"| {column} | Selector | Para qué sirve |",
            "|---|---|---|",
        ]
        for section in items:
            selector = (section.get("selector") or "").replace("pipe ", "")
            lines.append(
                f"| {demo_name(section)} | `{selector}` | "
                f"{gallery_summary(section.get('summary'))} |"
            )
        lines.append("")

    pages = [entry for entry in parse_catalog() if entry["section"] == "paginas"]
    if pages:
        lines += [
            "### Páginas de ejemplo",
            "",
            "Composiciones completas del catálogo (solo con componentes SIREM); "
            f"puedes abrirlas en el [demo en vivo]({DEMO_URL}/):",
            "",
            "| Página | Qué muestra |",
            "|---|---|",
        ]
        for entry in sorted(pages, key=lambda e: e["name"].lower()):
            lines.append(
                f"| [{entry['name']}]({DEMO_URL}/demo/{entry['slug']}) | "
                f"{gallery_summary(entry['description'])} |"
            )
        lines.append("")

    return "\n".join(lines).rstrip()


def update_package_readme() -> int:
    """Rellena la galería del README que se publica en npm."""
    if not PACKAGE_README.exists():
        return 0
    text = PACKAGE_README.read_text(encoding="utf-8")
    if GALLERY_START not in text or GALLERY_END not in text:
        print(f"Aviso: {PACKAGE_README} no tiene los marcadores de galería")
        return 0
    block = f"{GALLERY_START}\n{build_gallery()}\n{GALLERY_END}"
    text = re.sub(
        re.escape(GALLERY_START) + r".*?" + re.escape(GALLERY_END),
        lambda _: block,
        text,
        flags=re.S,
    )
    PACKAGE_README.write_text(text, encoding="utf-8", newline="")
    total = len(glossary.extract()) + len(
        [entry for entry in parse_catalog() if entry["section"] == "paginas"]
    )
    print(f"{PACKAGE_README.relative_to(ROOT)} -> galería de {total} entradas")
    return 1


def main() -> int:
    es = build("es")
    (ROOT / "README.es.md").write_text(es, encoding="utf-8", newline="")
    en = build("en")
    (ROOT / "README.md").write_text(en, encoding="utf-8", newline="")
    update_package_readme()

    missing = len(MISSING)
    print(f"README.es.md -> {len(es.splitlines())} líneas")
    print(f"README.md    -> {len(en.splitlines())} líneas")
    print(f"Traducciones que faltan: {missing}")
    for text in sorted(MISSING)[:20]:
        print("  -", text[:110])
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
