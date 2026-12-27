#!/usr/bin/env python3
"""
Genera `projects/demo/src/app/data/demo-api.generated.ts` a partir del código
de la librería, extrayendo las API públicas (input/model/output) de cada
componente, directiva y pipe junto con su JSDoc.

No inventa nada: tipo, valor por defecto y descripción salen del propio
código. Lo que no puede deducirse (qué hace *cada valor* de una unión) queda
como bloque `VALUES` curado a mano, y solo se aplica a los tipos conocidos.
"""
from __future__ import annotations
import re
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
LIB = ROOT / "projects/deorta-sirem-ui/src/lib"
OUT = ROOT / "projects/demo/src/app/data/demo-api.generated.ts"

# --------------------------------------------------------------------------
# Qué hace cada valor, para los tipos que se repiten en la librería.
# Solo entra aquí lo que se conoce con certeza; el resto queda sin `values`.
# --------------------------------------------------------------------------
VALUES: dict[str, list[tuple[str, str]]] = {
    "SiremButtonVariant": [
        ("primary", "Acción principal. Fondo de marca con el texto de contraste del tema."),
        ("accent", "Acento de marca (lima). Acción destacada sin ser la principal."),
        ("secondary", "Acción secundaria. Fondo de superficie con borde."),
        ("success", "Confirmación o resultado correcto."),
        ("warning", "Aviso o estado que requiere atención."),
        ("ghost", "Sin fondo ni borde; solo al pasar el cursor cobra fondo."),
        ("danger", "Acción destructiva o error."),
    ],
    "SiremButtonSize": [
        ("sm", "Compacto, 2rem de alto. Para barras, cabeceras y tablas."),
        ("md", "Base, 2.5rem. Igual de alto que los campos del formulario."),
        ("lg", "Amplio, 3rem. Para acciones destacadas."),
    ],
    "SiremCardPadding": [
        ("none", "Sin relleno. Para tablas, imágenes o mapas que tocan el borde."),
        ("sm", "Relleno corto, 0.75rem / 1rem. Para cabeceras y pies."),
        ("md", "Relleno base, 1rem / 1.25rem. Es el valor por defecto."),
        ("lg", "Relleno amplio, 1.5rem / 2rem. Para poco contenido y mucho aire."),
    ],
    "SiremCardPart": [
        ("header", "Zona de título y subtítulo."),
        ("body", "Zona principal del contenido proyectado."),
        ("footer", "Zona de acciones del pie."),
    ],
    "SiremOverlayPlacement": [
        ("top", "Encima del disparador, centrado."),
        ("top-start", "Encima, alineado a su inicio."),
        ("top-end", "Encima, alineado a su final."),
        ("bottom", "Debajo del disparador, centrado."),
        ("bottom-start", "Debajo, alineado a su inicio. Valor por defecto."),
        ("bottom-end", "Debajo, alineado a su final."),
        ("left", "A la izquierda, centrado verticalmente."),
        ("right", "A la derecha, centrado verticalmente."),
        ("inline-start", "Al inicio de la línea: izquierda en LTR, derecha en RTL."),
        ("inline-end", "Al final de la línea: derecha en LTR, izquierda en RTL."),
    ],
    "SiremBadgeTone": [
        ("neutral", "Sin semántica de color. Para etiquetas informativas."),
        ("info", "Informativo, con tinte azul de marca."),
        ("accent", "Acento de marca (lima). Destaca sin semántica de estado."),
        ("success", "Correcto o confirmado."),
        ("warning", "Pendiente o con atención."),
        ("danger", "Error, vencido o bloqueado."),
    ],
    "SiremStatVariant": [
        ("soft", "Tarjeta clara, blanco con borde. Valor por defecto."),
        ("tint", "Fondo pastel del tono de `color`, con el icono en chip."),
        ("solid", "Color pleno con texto blanco, para acentos fuertes."),
    ],
    "SiremOverlayTriggerType": [
        ("click", "Un clic. Es el valor por defecto y el mas habitual."),
        ("dblclick", "Doble clic. Evita abrir el menu a la primera pulsacion."),
        ("contextmenu", "Clic derecho. El panel sale bajo el puntero y el menu del navegador no aparece."),
        ("longpress", "Mantener pulsado el tiempo de `siremOverlayLongPressMs`."),
        ("hover", "El puntero entra y permanece `siremOverlayHoverDelayMs` sobre el elemento."),
        ("manual", "Ignora los eventos del raton; solo responde a `[(open)]` desde codigo."),
    ],
    "SiremSurface": [("solid", "Superficie opaca."), ("glass", "Superficie translúcida con desenfoque.")],
    "SiremAvatarSize": [
        ("xs", "Muy pequeño, 1.5 rem. Para listas densas."),
        ("sm", "Pequeño, 2 rem. Para filas de tabla."),
        ("md", "Base, 2.5 rem. Es el valor por defecto."),
        ("lg", "Grande, 3.5 rem. Para fichas de perfil."),
    ],
    "SiremPresenceTone": [
        ("success", "En línea o disponible."),
        ("warning", "Ocupado o con aviso."),
        ("danger", "Ausente o no disponible."),
        ("neutral", "Sin semántica (estado desconocido)."),
        ("null", "Sin punto de estado. Es el valor por defecto."),
    ],
    "SiremDateChipSize": [
        ("md", "Base. Es el valor por defecto."),
        ("lg", "Destacado: más alto y con el día en cuerpo grande."),
    ],
    "SiremSegmentedSize": [
        ("sm", "Compacto, texto de 0.75 rem. Para barras y tablas."),
        ("md", "Base. Es el valor por defecto."),
        ("lg", "Amplio, texto de 0.9375 rem y más aire."),
    ],
    "SiremModalSize": [
        ("sm", "28 rem de ancho máximo. Confirmaciones."),
        ("md", "36 rem. Formularios cortos. Es el valor por defecto."),
        ("lg", "48 rem. Contenido amplio o tablas."),
        ("xl", "64 rem. Vistas muy densas."),
    ],
    "SiremSheetSize": [
        ("sm", "42 % del alto de la ventana."),
        ("md", "62 % del alto. Es el valor por defecto."),
        ("lg", "85 % del alto."),
        ("full", "100 % del alto: pantalla completa."),
    ],
    "SiremInputType": [
        ("text", "Texto libre. Es el valor por defecto."),
        ("number", "Numérico: usa `min`/`max` y el teclado numérico."),
        ("email", "Correo: teclado y validación del navegador."),
        ("password", "Contraseña: el texto se oculta."),
        ("tel", "Teléfono: teclado numérico."),
        ("url", "Dirección web con validación básica."),
    ],
    "SiremCodeLanguage": [
        ("html", "Marcado HTML (útil para ejemplos de componentes)."),
        ("typescript", "TypeScript. Es el valor por defecto."),
        ("javascript", "JavaScript."),
        ("json", "JSON, con plegado de claves."),
        ("css", "Hojas de estilo."),
    ],
    "SiremNavbarLayout": [
        ("vertical", "Rail lateral con los ítems en columna."),
        ("horizontal", "Barra superior con los ítems en fila."),
        ("minibar", "Rail estrecho: solo iconos, con tooltip."),
        ("floating", "Pieza flotante separada de los bordes."),
    ],
    "SiremCollapsibleVariant": [
        ("card", "Con marco, fondo de tarjeta y cabecera dividida."),
        ("plain", "Sin marco: solo la cabecera y el cuerpo."),
    ],
    "SiremCalendarSize": [
        ("small", "Compacto, para popups y tarjetas."),
        ("medium", "Base, como un calendario de escritorio."),
        ("large", "Grande, tipo Google Calendar."),
    ],
    "SiremCalendarVariant": [
        ("card", "Con marco, fondo y cabecera. Es el valor por defecto."),
        ("plain", "Sin marco ni fondo y con los días en círculo."),
    ],
    "SiremTopbarAppearance": [
        ("default", "Barra continua de lado a lado. Es el valor por defecto."),
        ("cards", "Piezas flotantes: buscador y acciones como tarjetas."),
        ("elevated", "Superficie con sombra: la barra se despega del contenido."),
        ("glass", "Superficie translúcida con desenfoque (efecto cristal)."),
        ("flat", "Sin fondo, borde ni sombra: se funde con la página."),
    ],
    "SiremStickyAppearance": [
        ("default", "El aspecto propio del componente."),
        ("elevated", "Superficie con sombra: se despega del contenido."),
        ("glass", "Superficie translúcida con desenfoque (efecto cristal)."),
        ("flat", "Sin fondo, borde ni sombra: se funde con la página."),
    ],
    "SiremTopbarSearchAlign": [
        ("start", "Alineado al inicio, junto al resto de elementos."),
        ("center", "Centrado en la barra."),
    ],
    "SiremSparklineVariant": [
        ("bar", "Barras verticales."),
        ("line", "Línea con área rellena."),
    ],
    "SiremSparklineTone": [
        ("neutral", "Neutro, sin color de marca."),
        ("accent", "Acento de marca (lima)."),
        ("sage", "Verde salvia, para tendencias tranquilas."),
        ("danger", "Rojo, para caídas o alertas."),
    ],
    "SiremColumnKind": [
        ("text", "Texto tal cual. Es el valor por defecto."),
        ("number", "Numérico, con separador de miles."),
        ("currency", "Importe en la divisa indicada por la columna."),
        ("date", "Fecha formateada."),
        ("badge", "Etiqueta con el tono de la columna."),
        ("avatar", "Nombre con avatar."),
    ],
    "SiremFieldType": [
        ("text", "Texto libre. Es el valor por defecto."),
        ("number", "Numérico."),
        ("email", "Correo electrónico."),
        ("password", "Contraseña."),
        ("tel", "Teléfono."),
        ("textarea", "Texto largo en varias líneas."),
        ("select", "Lista estricta: solo admite un valor de `options`."),
        ("date", "Fecha."),
        ("switch", "Interruptor booleano."),
        ("checkbox", "Casilla booleana."),
        ("radio", "Opción única."),
        ("image", "Subida de imagen."),
        ("search", "Buscador con filtrado."),
    ],
    "SiremAgendaMode": [
        ("day", "Un día, con las horas en columnas."),
        ("week", "La semana completa, con los 7 días."),
        ("month", "Rejilla del mes."),
        ("list", "Lista cronológica sin rejilla."),
    ],
    "SiremAgendaSticky": [
        ("none", "Sin nada fijo al hacer scroll."),
        ("toolbar", "La barra de herramientas queda fija."),
        ("days", "La fila de días queda fija."),
        ("both", "Barra y días quedan fijos."),
    ],
    "SiremInvoiceStatus": [
        ("draft", "Borrador: aún editable."),
        ("issued", "Emitida: deja de ser editable."),
        ("void", "Anulada."),
    ],
    "SiremModalActionsAlign": [
        ("start", "Botones a la izquierda."),
        ("center", "Botones centrados."),
        ("end", "Botones a la derecha. Es el valor por defecto."),
        ("stretch", "Botones repartidos a lo ancho del pie."),
    ],
    "SiremTooltipPlacement": [
        ("top", "Encima del elemento."),
        ("bottom", "Debajo del elemento."),
        ("left", "A la izquierda."),
        ("right", "A la derecha."),
    ],
    # Uniones literales sin alias; se documentan por su texto exacto.
    "'primary' | 'danger'": [
        ("primary", "Acción principal. Es el valor por defecto."),
        ("danger", "Acción destructiva, en rojo."),
    ],
    "'left' | 'right'": [
        ("left", "Entra desde el borde izquierdo."),
        ("right", "Entra desde el borde derecho. Es el valor por defecto."),
    ],
    "'horizontal' | 'vertical'": [
        ("horizontal", "Opciones en fila. Es el valor por defecto."),
        ("vertical", "Opciones en columna."),
    ],
    "'vertical' | 'horizontal'": [
        ("vertical", "Rail lateral con los ítems en columna."),
        ("horizontal", "Barra superior con los ítems en fila."),
    ],
    "'md' | 'sm'": [
        ("md", "Tamaño base. Es el valor por defecto."),
        ("sm", "Compacto, para filas de KPIs."),
    ],
    "'canvas' | 'svg'": [
        ("svg", "Nítido a cualquier zoom y legible en tests. Es el valor por defecto."),
        ("canvas", "Mejor con miles de puntos, a costa de nitidez."),
    ],
    "'default' | 'accent'": [
        ("default", "Ficha activa en tinta. Es el valor por defecto."),
        ("accent", "Ficha activa con el acento lima."),
    ],
    "'none' | 'sm' | 'md'": [
        ("none", "Sin relleno: el contenido va a sangre."),
        ("sm", "Relleno corto."),
        ("md", "Relleno base. Es el valor por defecto."),
    ],
    "'default' | 'brand' | 'sage' | 'accent' | 'muted'": [
        ("default", "Superficie normal. Es el valor por defecto."),
        ("brand", "Color de marca con texto de contraste."),
        ("sage", "Tinte salvia, para bloques secundarios."),
        ("accent", "Tinte lima suave, para el bloque protagonista."),
        ("muted", "Gris de panel, para datos neutros."),
    ],
    "SiremSortableLayout": [
        ("list", "Lista vertical de elementos."),
        ("grid", "Cuadrícula configurable con `columns`, `gridTemplateColumns` o ancho mínimo automático."),
        ("custom", "Grid y estilos totalmente libres: `gridTemplateRows`, `gridTemplateAreas`, `listStyle`, `itemClass` e `itemStyle`."),
        ("containers", "Tablero con varios contenedores; admite arrastrar dentro y entre ellos."),
    ],
    "SiremSortableVariant": [
        ("plain", "Sin fondo ni borde; solo un cambio de fondo al pasar el cursor."),
        ("outlined", "Superficie con borde marcado, sin sombra."),
        ("card", "Tarjeta con superficie, borde suave y sombra. Es el valor por defecto."),
        ("soft", "Fondo gris suave sin borde. Es el valor por defecto de los contenedores."),
    ],
    "SiremSortableSize": [
        ("sm", "Compacto, ideal para listas densas."),
        ("md", "Tamaño base. Es el valor por defecto."),
        ("lg", "Amplio, con más aire y texto más grande."),
    ],
    "'list' | 'grid'": [
        ("list", "Los elementos del contenedor se apilan en vertical."),
        ("grid", "Los elementos del contenedor se reparten en cuadrícula."),
    ],
    "SiremResizeVariant": [
        ("plain", "Sin fondo ni borde; solo relleno interior."),
        ("outlined", "Superficie con borde marcado, sin sombra."),
        ("card", "Tarjeta con superficie, borde suave y sombra. Es el valor por defecto."),
        ("soft", "Fondo gris suave sin borde."),
        ("ghost", "Contenedor casi imperceptible: sin fondo, borde ni relleno; las asas se suavizan y aparece un contorno discontinuo al pasar el cursor o enfocar."),
        ("custom", "Sin estilos propios: el consumidor define `containerClass`/`containerStyle`."),
    ],
    "SiremResizeSizeMode": [
        ("px", "Redimensiona en píxeles usando `width`/`height` y los límites en px. Es el valor por defecto."),
        ("grid", "Redimensiona en celdas de grid usando `columnSpan`/`rowSpan`; el host recibe `grid-column: span N` y `grid-row: span M`."),
    ],
    "SiremResizeAxis": [
        ("both", "Permite cambiar ancho/columnas y alto/filas. Es el valor por defecto."),
        ("x", "Solo horizontal: ancho en modo px o columnas en modo grid."),
        ("y", "Solo vertical: alto en modo px o filas en modo grid."),
    ],
    "SiremResizeActivation": [
        ("always", "Los controles están siempre visibles."),
        ("hover", "Los controles aparecen al pasar el cursor o enfocar."),
        ("selected", "Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto."),
        ("click", "Alias heredado de `selected`."),
    ],
    "SiremSortableActivation": [
        ("always", "Los controles están siempre visibles."),
        ("hover", "Los controles aparecen al pasar el cursor o enfocar."),
        ("selected", "Los controles aparecen solo mientras el elemento está seleccionado. Es el valor por defecto."),
        ("click", "Alias heredado de `selected`."),
        ("never", "Los controles nunca se muestran; se puede arrastrar toda la tarjeta o usar el teclado."),
    ],
    "SiremResizeHandleVariant": [
        ("dots", "Puntos discretos sobre el borde o la esquina."),
        ("line", "Barra fina (o diagonal en esquinas) para un acabado minimalista."),
        ("pill", "Pastilla con fondo y borde en las esquinas y barra en los bordes. Es el valor por defecto."),
        ("custom", "Asa personalizable con `handleTemplate`, `handleClass` o `handleStyle`."),
    ],
    "SiremResizeEdge": [
        ("n", "Borde superior."),
        ("s", "Borde inferior."),
        ("e", "Borde derecho."),
        ("w", "Borde izquierdo."),
        ("ne", "Esquina superior derecha."),
        ("nw", "Esquina superior izquierda."),
        ("se", "Esquina inferior derecha. Es la opción por defecto."),
        ("sw", "Esquina inferior izquierda."),
    ],
    "'grid' | 'custom'": [
        ("grid", "Los elementos del contenedor se reparten en cuadrícula."),
        ("custom", "Grid libre con estilos por elemento."),
    ],
    "'dots' | 'line' | 'pill' | 'custom'": [
        ("dots", "Puntos discretos."),
        ("line", "Línea fina."),
        ("pill", "Pastilla con fondo y borde."),
        ("custom", "Asa personalizada."),
    ],
    "'brand' | 'accent' | 'info' | 'success' | 'warning' | 'danger'": [
        ("brand", "Color de marca. Es el valor por defecto."),
        ("accent", "Acento lima."),
        ("info", "Informativo, tinte azul."),
        ("success", "Éxito, verde salvia."),
        ("warning", "Aviso, ámbar."),
        ("danger", "Error, rojo."),
    ],
}

# Qué emite cada Output cuyo tipo no es un objeto con esquema propio (interfaz).
# Los objetos con interfaz se resuelven solos (ver `parse_interfaces`).
RETURNS: dict[str, str] = {
    "SiremButton.finished": "Valor que devuelve `action` al completarse.",
    "SiremButton.failed": "Error con el que falla `action`.",
    "SiremCardList.itemPressed": "Objeto de la fila pulsada, tal cual (sus claves).",
    "SiremChart.ready": "Instancia de ECharts (`setOption`, `resize`, `dispose`…).",
    "SiremDataTable.rowClicked": "Objeto de la fila pulsada, tal cual (sus claves).",
    "SiremClickOutsideDirective.siremClickOutside": "Evento nativo del puntero.",
    "SiremDynamicForm.submitted": "`values` del formulario, ya validado.",
    "SiremDynamicForm.valueChanged": "`values` actuales del formulario.",
    "SiremAgenda.dayPressed": "Día pulsado, a medianoche local.",
    "SiremCalendar.dayPressed": "Fecha ISO `yyyy-MM-dd` del día pulsado.",
}

# Uniones literales que se traducen a un tipo con descripción conocida.
TYPE_ALIAS: dict[str, str] = {
    "'solid' | 'glass'": "SiremSurface",
    "'soft' | 'tint' | 'solid'": "SiremStatVariant",
    "'none' | 'sm' | 'md' | 'lg'": "SiremCardPadding",
    "string | number | null": "string | number | null",
    "TemplateRef<unknown> | null": "TemplateRef<unknown> | null",
    "SiremCardPadding | null": "SiremCardPadding | null",
}

# JSDoc de un solo bloque: no puede cruzar otro `/**` ni otro `*/`.
DOC = r"(?P<doc>\s*/\*\*(?:[^*]|\*(?!/))*\*/\s*)?"
DECL = re.compile(
    DOC + r"readonly\s+(?P<name>\w+)\s*=\s*(?P<kind>input|model|output)\b(?P<rest>[^;]*);",
    re.S,
)
TYPE_ARGS = re.compile(r"^<(?P<type>.*?)>\s*\(", re.S)


def split_top_level(s: str) -> list[str]:
    """Parte por comas de primer nivel (respeta (), [], {}, <> y cadenas)."""
    parts, buf, depth = [], [], 0
    quote = None
    for ch in s:
        if quote:
            buf.append(ch)
            if ch == quote:
                quote = None
            continue
        if ch in "\"'`":
            quote = ch
            buf.append(ch)
        elif ch in "([{<":
            depth += 1
            buf.append(ch)
        elif ch in ")]}>":
            depth -= 1
            buf.append(ch)
        elif ch == "," and depth == 0:
            parts.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
    if buf:
        parts.append("".join(buf))
    return [p.strip() for p in parts]


def clean_type(raw: str) -> str:
    t = re.sub(r"\s+", " ", raw or "").strip()
    if t.startswith("required<") and t.endswith(">"):
        t = t[len("required<"):-1]
    return TYPE_ALIAS.get(t, t)


def infer_type(default: str | None, has_transform: bool, transform_hint: str = "") -> str:
    """
    Muchos `input(...)` no declaran tipo explícito. Se infiere del valor por
    defecto, que es la única fuente real disponible sin análisis de tipos.
    Si hay `transform`, manda su tipo (`numberAttribute` → number,
    `booleanAttribute` → boolean).
    """
    if transform_hint:
        return transform_hint
    if has_transform:
        return "boolean"
    if default is None:
        return "unknown"
    d = default.strip()
    if d in ("true", "false"):
        return "boolean"
    if re.fullmatch(r"-?\d+(\.\d+)?", d):
        return "number"
    if (d.startswith("'") and d.endswith("'")) or (d.startswith('"') and d.endswith('"')):
        inner = d[1:-1]
        if "|" in inner:
            parts = [p.strip().strip("'\"") for p in inner.split("|")]
            return " | ".join(dict.fromkeys(parts))
        return "string"
    if d == "[]":
        return "unknown[]"
    if d.startswith("new Set") or d.startswith("new Map"):
        return d.split("(")[0].split()[1]
    if d.startswith("{"):
        return "Record<string, unknown>"
    return "unknown"


def jsdoc_to_text(doc: str | None) -> str:
    if not doc:
        return ""
    body = re.sub(r"^\s*/\*\*|\*/\s*$", "", doc.strip(), flags=re.S)
    out: list[str] = []
    for line in body.splitlines():
        line = re.sub(r"^\s*\*", "", line).strip()
        if line and not line.startswith("@"):
            out.append(line)
    return " ".join(out).replace("\\|", "|")


def slug_from_selector(selector: str) -> str:
    """
    Deriva el slug de la página de demo a partir del selector.

    Hay que casar con los slugs del catálogo, que no siempre coinciden con el
    selector: `sirem-input-field` -> `input`, `[siremClickOutside]` ->
    `click-outside`, `input[siremNumbersOnly]` -> `numbers-only`.
    """
    m = re.search(r"sirem([A-Za-z0-9_-]*)", selector, re.I)
    raw = m.group(1) if m else selector
    raw = re.sub(r"^[-_]", "", raw)
    # camelCase -> kebab-case (`ClickOutside` -> `click-outside`).
    s = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", raw)
    s = re.sub(r"[^A-Za-z0-9-]+", "-", s).strip("-").lower()
    # Los campos se llaman `x-field` en el selector pero `x` en el catálogo.
    s = re.sub(r"-(field|directive|viewport|panel|container)$", "", s)
    return s


# Clases cuyo slug no se puede deducir de forma fiable del selector.
SLUG_ALIASES: dict[str, list[str]] = {
    # El viewport se explica junto a la directiva, en /demo/overlay.
    "SiremOverlayViewport": ["overlay"],
    # Campos que en el catálogo conservan el sufijo `-field` (el pipe
    # `siremPhone` ya ocupa el slug `phone`).
    "SiremSearchField": ["search-field"],
    "SiremPhone": ["phone-field"],
}


def summarize(text: str, limit: int = 220) -> str:
    """Primera frase del JSDoc de la clase, sin ejemplos de código."""
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"@example.*", "", text, flags=re.S)
    # Se queda con la introducción: fuera los bloques que ya se muestran
    # aparte (encabezados `## …`, listas de API tras «Selector:»).
    text = re.split(r"\s##\s", text)[0]
    text = re.split(r"\sSelector:\s", text)[0]
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return ""
    # Se corta en el primer punto si el resumen no es enorme.
    if len(text) > limit:
        cut = text[:limit].rsplit(". ", 1)[0]
        text = (cut or text[:limit]).rstrip(" .") + "…"
    return text


def first_arg(call_args: str) -> str | None:
    """Primer argumento de la llamada, sin las opciones `{ transform: … }`."""
    args = split_top_level(call_args)
    if not args:
        return None
    first = args[0]
    if first.startswith("{"):  # solo opciones: no hay valor por defecto
        return None
    return first


def extract_declarations(src: str) -> list[dict]:
    """Extrae los `input` / `model` / `output` públicos de un componente."""
    entries: list[dict] = []
    for m in DECL.finditer(src):
        name = m.group("name")
        if name.startswith("_"):
            continue
        rest = m.group("rest") or ""
        is_required = bool(re.match(r"\s*\.\s*required", rest))
        after_kind = re.sub(r"^\s*\.\s*required\b", "", rest)

        tm = TYPE_ARGS.match(after_kind)
        explicit_type = clean_type(tm.group("type")) if tm else ""
        call = after_kind[tm.end() - 1:] if tm else after_kind
        if not call.lstrip().startswith("("):
            call = ""
        default = None
        if call and not is_required:
            default = first_arg(call.strip()[1:-1] if call.strip().endswith(")") else "")
            if default in ("null", "undefined", ""):
                default = None

        has_transform = "transform:" in call
        transform_hint = ""
        transform_match = re.search(r"transform:\s*(\w+)", call)
        if transform_match:
            transform_name = transform_match.group(1)
            if "number" in transform_name:
                transform_hint = "number"
            elif "boolean" in transform_name:
                transform_hint = "boolean"
        typ = explicit_type or infer_type(default, has_transform, transform_hint)
        values = [{"value": v, "description": d} for v, d in VALUES.get(typ, [])] or None

        entries.append(
            {
                "name": name,
                "kind": "Output" if m.group("kind") == "output" else "Input",
                "type": typ or "unknown",
                "default": default,
                "description": jsdoc_to_text(m.group("doc")) or "Sin documentacion.",
                "values": values,
                "required": is_required,
            }
        )
    return entries


TRANSFORM = re.compile(
    r"(?P<doc>\s*/\*\*(?:[^*]|\*(?!/))*\*/\s*)?"
    r"transform\s*(?:<[^>]*>)?\s*\((?P<args>[^)]*)\)\s*(?::\s*(?P<ret>[^={;]+))?",
    re.S,
)
PARAM = re.compile(
    r"(?P<name>\w+)\s*(?P<opt>\?)?\s*(?::\s*(?P<type>.*?))?\s*(?:=\s*(?P<def>.+))?$",
    re.S,
)


def parse_param_docs(doc: str | None) -> dict[str, str]:
    """
    Descripciones `@param` de un JSDoc, indexadas por nombre. Admite que la
    descripción siga en las líneas siguientes.
    """
    if not doc:
        return {}
    body = re.sub(r"^\s*/\*\*|\*/\s*$", "", doc.strip(), flags=re.S)
    out: dict[str, str] = {}
    current: str | None = None
    buf: list[str] = []
    for line in body.splitlines():
        line = re.sub(r"^\s*\*", "", line).strip()
        m = re.match(r"@param\s+(\w+)\s*(.*)", line)
        if m:
            if current:
                out[current] = " ".join(buf).strip()
            current, buf = m.group(1), [m.group(2)]
        elif line.startswith("@") and current:
            out[current] = " ".join(buf).strip()
            current, buf = None, []
        elif current is not None:
            buf.append(line)
    if current:
        out[current] = " ".join(buf).strip()
    return {k: v for k, v in out.items() if v}


def extract_pipe_transform(src: str) -> list[dict]:
    """
    El API de un pipe es `transform()`. Se documenta el método y cada uno de
    sus parámetros, en lugar de inputs (los pipes no los tienen). Si el JSDoc
    del método trae `@param`, esa es la descripción; si no, una genérica.
    """
    m = TRANSFORM.search(src)
    if not m:
        return []
    param_docs = parse_param_docs(m.group("doc"))
    params: list[dict] = []
    for raw in split_top_level(m.group("args")):
        if not raw:
            continue
        pm = PARAM.match(raw.strip())
        if not pm:
            continue
        typ = clean_type(pm.group("type") or "")
        default = (pm.group("def") or "").strip() or None
        if default in ("null", "undefined", ""):
            default = None
        if not typ:
            typ = infer_type(default, False)
        description = param_docs.get(pm.group("name")) or (
            f"Parametro de `transform`. Valor por defecto: {default}."
            if default
            else "Parametro de `transform`."
        )
        params.append(
            {
                "name": pm.group("name") + ("?" if pm.group("opt") else ""),
                "kind": "Method",
                "type": typ,
                "default": default,
                "description": description,
                "values": [{"value": v, "description": d} for v, d in VALUES.get(typ, [])]
                or None,
                "required": not pm.group("opt") and default is None,
            }
        )
    return params


# --------------------------------------------------------------------------
# Esquemas de los objetos que viajan en inputs/outputs: `export interface`.
# --------------------------------------------------------------------------
IFACE = re.compile(r"\bexport\s+interface\s+(?P<name>\w+)\b[^{]*\{")
MEMBER_DOC = re.compile(r"^\s*/\*\*(?P<doc>(?:[^*]|\*(?!/))*)\*/\s*", re.S)


def find_block_end(src: str, open_at: int) -> int:
    """Índice del `}` que cierra el bloque abierto en `open_at`."""
    depth = 0
    quote = None
    for i in range(open_at, len(src)):
        ch = src[i]
        if quote:
            if ch == quote:
                quote = None
            continue
        if ch == "/" and src.startswith("/*", i):
            end = src.find("*/", i + 2)
            i = len(src) if end < 0 else end + 2
            continue
        if ch in "\"'`":
            quote = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return i
    return len(src)


def split_members(body: str) -> list[str]:
    """Parte por `;` o `,` de primer nivel, sin tocar comentarios ni cadenas."""
    parts: list[str] = []
    buf: list[str] = []
    depth = 0
    quote = None
    i = 0
    while i < len(body):
        ch = body[i]
        if quote:
            buf.append(ch)
            if ch == quote:
                quote = None
            i += 1
            continue
        if body.startswith("/*", i):
            end = body.find("*/", i + 2)
            end = len(body) if end < 0 else end + 2
            buf.append(body[i:end])
            i = end
            continue
        if body.startswith("//", i):
            end = body.find("\n", i + 2)
            end = len(body) if end < 0 else end
            buf.append(body[i:end])
            i = end
            continue
        if ch in "\"'`":
            quote = ch
            buf.append(ch)
        elif ch in "([{<":
            depth += 1
            buf.append(ch)
        elif ch in ")]}>":
            depth -= 1
            buf.append(ch)
        elif ch in ";," and depth == 0:
            parts.append("".join(buf))
            buf = []
        else:
            buf.append(ch)
        i += 1
    parts.append("".join(buf))
    return parts


def parse_members(body: str) -> list[dict]:
    """Campos de una interfaz: nombre, tipo, opcionalidad y JSDoc."""
    fields: list[dict] = []
    for raw in split_members(body):
        dm = MEMBER_DOC.match(raw)
        doc = jsdoc_to_text("/**" + dm.group("doc") + "*/") if dm else ""
        if dm:
            raw = raw[dm.end():]
        raw = re.sub(r"/\*.*?\*/", "", raw, flags=re.S)
        raw = re.sub(r"//[^\n]*", "", raw).strip()
        if not raw:
            continue
        m = re.match(
            r"(?:readonly\s+)?(?P<name>\w+)(?P<opt>\?)?\s*:\s*(?P<type>.+)$", raw, re.S
        )
        if not m:
            continue
        fields.append(
            {
                "name": m.group("name"),
                "type": re.sub(r"\s+", " ", m.group("type")).strip(),
                "optional": bool(m.group("opt")),
                "description": doc,
            }
        )
    return fields


def parse_interfaces(src: str) -> dict[str, list[dict]]:
    """Todas las interfaces exportadas del fichero, por nombre."""
    out: dict[str, list[dict]] = {}
    for m in IFACE.finditer(src):
        end = find_block_end(src, m.end() - 1)
        out[m.group("name")] = parse_members(src[m.end():end])
    return out


ALIAS_HEAD = re.compile(r"\bexport\s+type\s+(?P<name>\w+)\b(?:\s*<[^>]*>)?\s*=\s*")
LITERAL = re.compile(r"'(?:[^'\\]|\\.)*'|null|undefined")


def doc_above(src: str, name: str) -> str:
    """JSDoc inmediatamente anterior a `interface Name` / `type Name`."""
    decl = re.search(r"\b(?:interface|type)\s+" + re.escape(name) + r"\b", src)
    if not decl:
        return ""
    last = None
    for dm in re.finditer(r"/\*\*(?:[^*]|\*(?!/))*\*/", src):
        if dm.end() <= decl.start():
            last = dm
        else:
            break
    return jsdoc_to_text(last.group(0)) if last else ""


def scan_until_semicolon(src: str, start: int) -> str:
    """Texto de una definición de tipo hasta el `;` de primer nivel."""
    depth = 0
    quote = None
    i = start
    while i < len(src):
        ch = src[i]
        if quote:
            if ch == quote:
                quote = None
            i += 1
            continue
        if src.startswith("/*", i):
            end = src.find("*/", i + 2)
            i = len(src) if end < 0 else end + 2
            continue
        if src.startswith("//", i):
            end = src.find("\n", i + 2)
            i = len(src) if end < 0 else end
            continue
        if ch in "\"'`":
            quote = ch
        elif ch in "([{<":
            depth += 1
        elif ch in ")]}>":
            if depth > 0:
                depth -= 1
        elif ch == ";" and depth == 0:
            return src[start:i]
        i += 1
    return src[start:i]


def parse_aliases(src: str) -> dict[str, dict]:
    """Alias `export type` del fichero: definición y si es unión de literales."""
    out: dict[str, dict] = {}
    for m in ALIAS_HEAD.finditer(src):
        definition = re.sub(r"\s+", " ", scan_until_semicolon(src, m.end())).strip()
        definition = definition.lstrip("|").strip()
        pieces = [p.strip() for p in definition.split("|") if p.strip()]
        is_union = bool(pieces) and all(LITERAL.fullmatch(p) for p in pieces)
        out[m.group("name")] = {"definition": definition, "union": is_union}
    return out


def collect_types() -> dict[str, dict]:
    """
    Registro de esquemas/tipos de la librería: interfaces (con sus campos) y
    alias `export type` (con su definición y, si son uniones, sus valores).
    """
    types: dict[str, dict] = {}
    for path in sorted(LIB.rglob("*.ts")):
        if path.name.endswith(".spec.ts"):
            continue
        src = path.read_text(encoding="utf-8")

        for name, fields in parse_interfaces(src).items():
            types[name] = {
                "name": name,
                "kind": "interface",
                "description": doc_above(src, name),
                "fields": fields,
            }

        for name, alias in parse_aliases(src).items():
            values = None
            if alias["union"]:
                curated = {v: d for v, d in VALUES.get(name, [])}
                values = []
                for piece in [p.strip() for p in alias["definition"].split("|")]:
                    value = piece[1:-1] if piece.startswith("'") else piece
                    values.append({"value": value, "description": curated.get(value, "")})
            types[name] = {
                "name": name,
                "kind": "union" if alias["union"] else "alias",
                "description": doc_above(src, name),
                "definition": alias["definition"],
                "values": values,
            }
    return types


def collect_section_types(entries: list[dict], registry: dict[str, dict]) -> list[dict]:
    """Tipos usados por un artefacto (entradas, salidas y sus campos)."""
    queue: list[str] = []
    for entry in entries:
        queue.append(entry["type"])
        for field in entry.get("returns", []):
            queue.append(field["type"])

    seen: set[str] = set()
    found: list[dict] = []
    while queue:
        raw = queue.pop(0)
        for name in re.findall(r"\bSirem\w+", raw):
            if name in seen or name not in registry:
                continue
            seen.add(name)
            info = registry[name]
            found.append(info)
            for field in info.get("fields", []):
                queue.append(field["type"])
            if info.get("definition"):
                queue.append(info["definition"])
    return found


def base_type(typ: str) -> str:
    """Tipo sin `| null`/`| undefined` ni `[]` final."""
    t = re.sub(r"\s*\|\s*(null|undefined)\b", "", typ)
    t = re.sub(r"\[\]$", "", t.strip())
    return t.strip()


def attach_return(entry: dict, cls: str, schemas: dict[str, list[dict]]) -> None:
    """Añade a un Output el esquema de su carga útil (o su descripción)."""
    fields = schemas.get(base_type(entry["type"]))
    if fields:
        entry["returns"] = fields
        return
    text = RETURNS.get(f"{cls}.{entry['name']}")
    if not text and entry["type"].strip() == "void":
        text = "No emite datos: el evento no lleva carga útil."
    if text:
        entry["returnsText"] = text


def extract() -> list[dict]:
    sections: list[dict] = []
    registry = collect_types()
    schemas = {n: t["fields"] for n, t in registry.items() if t.get("fields")}
    for path in sorted(LIB.rglob("*.ts")):
        if path.name.endswith(".spec.ts"):
            continue
        src = path.read_text(encoding="utf-8")

        anchor = None
        kind = None
        for marker, k in (("@Component", "Component"), ("@Directive", "Directive"), ("@Pipe", "Pipe")):
            m = re.search(re.escape(marker) + r"\(\{", src)
            if m:
                anchor, kind = m, k
                break
        if not anchor:
            continue

        window = src[anchor.start(): anchor.start() + 800]
        if kind == "Pipe":
            sel = re.search(r"name:\s*'([^']+)'", window)
            cls_m = re.search(r"export class (\w+)", src)
        else:
            sel = re.search(r"selector:\s*'([^']+)'", window)
            cls_m = re.search(r"export class (\w+)", src)
        if not sel or not cls_m:
            continue

        raw_sel = sel.group(1)
        cls = cls_m.group(1)
        # El JSDoc de la clase es el último bloque de comentario que termina
        # antes de `export class` (el decorador `@Component`/`@Pipe` va en medio).
        class_at = re.search(r"export class " + re.escape(cls) + r"\b", src)
        summary = ""
        if class_at:
            last = None
            for dm in re.finditer(r"/\*\*(?:[^*]|\*(?!/))*\*/", src):
                if dm.end() <= class_at.start():
                    last = dm
                else:
                    break
            if last:
                summary = jsdoc_to_text(last.group(0))
        if kind == "Pipe":
            # El API de un pipe es su metodo `transform`, no un `input`.
            entries = extract_pipe_transform(src)
        else:
            entries = extract_declarations(src)
            for entry in entries:
                if entry["kind"] == "Output":
                    attach_return(entry, cls, schemas)

        if entries:
            slugs = SLUG_ALIASES.get(cls) or [slug_from_selector(raw_sel)]
            section = {
                "name": cls,
                "selector": f"pipe {raw_sel}" if kind == "Pipe" else raw_sel,
                "slug": slugs[0],
                "extraSlugs": slugs[1:],
                "summary": summarize(summary),
                "types": collect_section_types(entries, registry) if kind != "Pipe" else [],
                "entries": entries,
            }
            sections.append(section)
    return sections


def ts_str(s: str) -> str:
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"


def ts_emit(sections: list[dict]) -> str:
    lines = [
        "/**",
        " * GLOSARIO DE API — ARCHIVO GENERADO. No editar a mano.",
        " *",
        " * Se regenera con:  python3 tools/generate-api-glossary.py",
        " *",
        " * Extrae de cada componente, directiva y pipe de la librería sus",
        " * `input` / `model` / `output` con su tipo, valor por defecto y el",
        " * JSDoc que los precede. Lo que no puede deducirse del código (qué",
        " * hace *cada* valor de una unión) lo aporta el bloque `VALUES` del",
        " * generador, y solo para los tipos conocidos.",
        " */",
        "import type { GlossarySection } from '../shared/demo-glossary/demo-glossary';",
        "",
        "export const API_SECTIONS: GlossarySection[] = [",
    ]
    for s in sections:
        lines.append("  {")
        lines.append(f"    name: {ts_str(s['name'])},")
        lines.append(f"    selector: {ts_str(s['selector'])},")
        lines.append(f"    slug: {ts_str(s['slug'])},")
        for extra in s.get("extraSlugs", []):
            lines.append(f"    extraSlugs: [{ts_str(extra)}],")
        if s.get("summary"):
            lines.append(f"    summary: {ts_str(s['summary'])},")
        if s.get("types"):
            lines.append("    types: [")
            for t in s["types"]:
                lines.append("      {")
                lines.append(f"        name: {ts_str(t['name'])},")
                lines.append(f"        kind: {ts_str(t['kind'])},")
                if t.get("description"):
                    lines.append(f"        description: {ts_str(t['description'])},")
                if t.get("definition"):
                    lines.append(f"        definition: {ts_str(t['definition'])},")
                if t.get("values"):
                    lines.append("        values: [")
                    for v in t["values"]:
                        lines.append(
                            f"          {{ value: {ts_str(v['value'])},"
                            f" description: {ts_str(v['description'])} }},"
                        )
                    lines.append("        ],")
                if t.get("fields"):
                    lines.append("        fields: [")
                    for f in t["fields"]:
                        lines.append("          {")
                        lines.append(f"            name: {ts_str(f['name'])},")
                        lines.append(f"            type: {ts_str(f['type'])},")
                        if f.get("optional"):
                            lines.append("            optional: true,")
                        if f.get("description"):
                            lines.append(f"            description: {ts_str(f['description'])},")
                        lines.append("          },")
                    lines.append("        ],")
                lines.append("      },")
            lines.append("    ],")
        lines.append("    entries: [")
        for e in s["entries"]:
            lines.append("      {")
            lines.append(f"        name: {ts_str(e['name'])},")
            lines.append(f"        kind: {ts_str(e['kind'])},")
            lines.append(f"        type: {ts_str(e['type'])},")
            if e["default"] is not None:
                lines.append(f"        default: {ts_str(e['default'])},")
            lines.append(f"        description: {ts_str(e['description'])},")
            if e["required"]:
                lines.append("        required: true,")
            if e["values"]:
                lines.append("        values: [")
                for v in e["values"]:
                    lines.append(
                        f"          {{ value: {ts_str(v['value'])},"
                        f" description: {ts_str(v['description'])} }},"
                    )
                lines.append("        ],")
            if e.get("returnsText"):
                lines.append(f"        returnsText: {ts_str(e['returnsText'])},")
            if e.get("returns"):
                lines.append("        returns: [")
                for f in e["returns"]:
                    lines.append("          {")
                    lines.append(f"            name: {ts_str(f['name'])},")
                    lines.append(f"            type: {ts_str(f['type'])},")
                    if f.get("optional"):
                        lines.append("            optional: true,")
                    if f.get("description"):
                        lines.append(f"            description: {ts_str(f['description'])},")
                    lines.append("          },")
                lines.append("        ],")
            lines.append("      },")
        lines.append("    ],")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    return "\n".join(lines)


if __name__ == "__main__":
    sections = extract()
    OUT.write_text(ts_emit(sections), encoding="utf-8")
    total = sum(len(s["entries"]) for s in sections)
    with_values = sum(1 for s in sections for e in s["entries"] if e["values"])
    print(f"Escritos {len(sections)} artefactos / {total} propiedades -> {OUT.name}")
    print(f"Con valores documentados: {with_values}/{total}")
    nodoc = sum(
        1 for s in sections for e in s["entries"] if e["description"].startswith("Sin ")
    )
    print(f"Sin documentacion propia: {nodoc}")
    outputs = [(s, e) for s in sections for e in s["entries"] if e["kind"] == "Output"]
    with_payload = sum(1 for _, e in outputs if e.get("returns") or e.get("returnsText"))
    print(f"Outputs con carga util descrita: {with_payload}/{len(outputs)}")
    with_types = [s for s in sections if s.get("types")]
    refs = [t for s in with_types for t in s["types"]]
    unique = {t["name"] for t in refs}
    print(
        f"Esquemas/tipos: {len(unique)} unicos, {len(refs)} referencias"
        f" en {len(with_types)} artefactos"
    )
    unnamed = sorted({t["name"] for t in refs if not t.get("description")})
    print(f"Tipos sin descripcion: {len(unnamed)} {unnamed}")
