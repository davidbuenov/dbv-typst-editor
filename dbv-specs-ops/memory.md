# 🧠 Memory & Context

> **Frontera de uso:** `task.md` → progreso operativo y siguiente paso. `memory.md` → decisiones, lecciones y razonamiento.
>
> *Instrucción para la IA: léelo entero al empezar. El texto completo de cada `ADR-…` está en `memory.archive.md`: búscalo por su identificador antes de reabrir una decisión.*

## 🎯 Contexto Activo

- **Estado (2026-12-20):** v0.16.0 publicada en GitHub, Microsoft Store y Homebrew (`SPECIFICATIONS.md` §5s, RF-130 a RF-141).
- **Dos ordenadores (Windows y Mac):** GitHub es la única fuente de verdad; `git pull` al empezar, sin rutas absolutas en el repositorio, releases siempre desde el PC (`ADR-WORKFLOW-001`).
- **IA canónica:** los ficheros compartidos con `dbv-tauri-starter` se cambian allí y se traen; aquí solo se adaptan `aiApp.js`, `chatPanel.js`, `translations.js`, `agentError.js` y `autonomy.js`.

## 🏗️ Log de Decisiones Técnicas (ADR Ligero)

### Vigentes de la última versión

- **ADR-V0160-001 (2026-12-19) — alcance de v0.16.0.** Ligaduras apagadas de fábrica: un editor enseña lo que se escribe. Cinco niveles de autonomía, con «Preguntar al modificar» de fábrica; el usuario los eligió frente a tres. Arch por receta en la Release; el AUR no bloquea. Accesibilidad: objetivo cero, y la IA no descarta fallos por su cuenta. Se conserva el selector de temas propio. Un `.typ` de un proyecto reconocido abre su carpeta.
- **ADR-V0160-002 (2026-12-19) — plan de v0.16.0.** Los cambios automáticos se compilan una vez al acabar el turno, no por permiso. Zoom con `setZoom` propio. Las carpetas generales (Descargas, Documentos…) no se abren solas. En Linux, Tauri lleva escrita la ruta `/usr/lib/DBV Typst Editor`: la receta no puede mover los recursos. El `.deb` no asocia los `.typ`; la receta sí. Riesgo aceptado: en el nivel Total una orden no se puede acotar.
- **ADR-V0151-001 y 002 (2026-11-22) — v0.15.1.** Los menús de macOS se describen desde el DOM y los pinta Rust; el estado se republica con un `MutationObserver`. La variante `template.<idioma>/` sustituye por completo a `template/`.
- **ADR-V0150-001 y 002 (2026-11-11) — v0.15.0.** `typst_lezer()` se sustituye por sus piezas (traía colores fijos y un segundo recorrido del árbol por tecla). Vim se carga bajo demanda en un `Compartment`. Los colores de los temas viven en `tokens.css` y `theme.js`.

### Índice de las anteriores

- (2026-10-04) ADR-V0140-004: los agentes piden instalar paquetes; siempre decide el usuario en un diálogo (detalle en memory.archive.md)
- (2026-10-04) ADR-V0140-003: el servidor MCP es el propio ejecutable con `--mcp` → sin sidecar ni crate nuevo (detalle en memory.archive.md)
- (2026-10-04) ADR-V0140-001 y 002: la IA nunca toca la red, solo da identificadores validados; las conexiones locales, sin red; tope de 8 192 tokens en locales (detalle en memory.archive.md)
- (2026-10-03) ADR-V0130-005 y 006: razonamiento apagado por defecto; con un `.typ` suelto la IA no ve la carpeta (detalle en memory.archive.md)
- (2026-10-02) ADR-V0130-001 a 004: IA opcional; Ollama por su API nativa, porque la compatible recorta en silencio; las claves no salen de Rust; traducciones de la IA aparte por el peso inicial (detalle en memory.archive.md)
- (2026-09-29) ADR-V0121-001: el esquema sale del motor en proceso; se retira el conmutador de motor, no el clásico (detalle en memory.archive.md)
- (2026-09-28) ADR-V0120-001 y 002: el documento principal se guarda en el manifiesto, también en proyectos ajenos; snippets en `.vscode/`; se compilan las pestañas de fondo sin guardar (detalle en memory.archive.md)
- (2026-09-26) ADR-V0110-001: el conflicto externo se decide por contenido, no por tiempo; las referencias se actualizan solas al mover (detalle en memory.archive.md)
- (2026-09-22) ADR-V0100-001 y 002: el guardado automático nunca abre diálogos; retirar el motor clásico ahorra poco (detalle en memory.archive.md)
- (2026-09-20) ADR-MOTOR-001 y 002: vista previa en proceso con Typst como librería → única vía a la posición exacta; `evict(2)`, techo de 3 GB, posiciones en UTF-16 (detalle en memory.archive.md)
- (2026-09-20) ADR-WINDOWS-001: Windows, solo por Microsoft Store (detalle en memory.archive.md)
- (2026-09-19) ADR-V080-001: Tinymist arranca según el tamaño del documento; la réplica temporal se acota por tipo y bytes (detalle en memory.archive.md)
- (2026-09-14) ADR-V070-001 y ADR-DECISION-001 a 007: editor de ecuaciones propio, compilado con el sidecar; rombos sin Fletcher; secuencias como formulario (`chronos`); Gantty por trabajar con fechas; Kanban y DOT por separado (detalle en memory.archive.md)
- (2026-09-11) ADR-V060-001: un `/spec` se congela en una pasada, con la deuda dentro (detalle en memory.archive.md)
- (2026-09-11) ADR-GITHUB-001: con GitHub solo se clona por URL → sin custodiar credenciales (detalle en memory.archive.md)
- (2026-09-11) ADR-JOGS-001: JavaScript con `jogs` (WASM), sin Node (detalle en memory.archive.md)
- (2026-09-11) ADR-UNIVERSE-001 y 002: catálogo revisado más búsqueda en el completo, marcado «Comunidad»; la red pasa por Rust (detalle en memory.archive.md)
- (2026-09-11) ADR-BIBLIOGRAFIA-001: `hayagriva`, el mismo motor que usa Typst (detalle en memory.archive.md)
- (2026-09-11) ADR-DIAGRAMA-001: editor en SVG propio; se reabre por un comentario JSON en el CeTZ (detalle en memory.archive.md)
- (2026-09-11) ADR-RELEASE-002: macOS se firma solo si existen los secretos `APPLE_*` (detalle en memory.archive.md)
- (2026-09-09) ADR-LANZADOR-001 y ADR-VENTANA-001: la galería es la única entrada a crear documentos; la chincheta no se recuerda (detalle en memory.archive.md)
- (2026-09-08) ADR-SYNC-001: sincronización por anclas, hoy solo en el motor clásico (detalle en memory.archive.md)
- (2026-09-08) ADR-DOCS-001: changelog en español e inglés, en el mismo commit (detalle en memory.archive.md)
- (2026-09-07) ADR-PANDOC-001 y (2026-09-06) ADR-LATEX-001: sin plantillas Pandoc; migrar desde LaTeX, aplazado (detalle en memory.archive.md)
- (2026-09-05) ADR-ACTUALIZADOR-001: la clave de firma la genera el usuario; nunca se comprueba al arrancar (detalle en memory.archive.md)
- (2026-09-05) ADR-FUENTES-001: `fonts/` del proyecto se pasa al compilador en toda invocación (detalle en memory.archive.md)
- (2026-09-05) ADR-EDITOR-001 y 002: CodeMirror 6, no Monaco; barra de inserción desde la v0.2 (detalle en memory.archive.md)

## ⚠️ Lecciones Aprendidas

*Lo que obliga a hacer cada una; el caso que la originó está en `memory.archive.md`.*

**Verificar de verdad**
- Los tests en verde no ven la ventana real: toda interfaz nueva se prueba a mano antes de darla por hecha.
- Un instalador solo vale si se ejecuta la aplicación instalada. Vigilar también el tamaño del paquete.
- Un spike o un fixture mínimo no representa un proyecto real: probar con `testfiles/` y con un libro grande.
- Contrastar la documentación con el binario, la API o la URL real antes de construir encima.
- «Ya estaba hecho»: comprobarlo en el código.
- Un fallo silencioso se ataja con un test. Un test que acepta dos mensajes distintos no prueba nada.

**Rutas, procesos y sistema**
- `dunce` no quita `\\?\UNC\`: usar siempre `src-tauri/src/paths.rs`. Para probar la red, `\\127.0.0.1\C$`, no `localhost`.
- `Path::is_dir()` sigue enlaces: en recorridos recursivos, `symlink_metadata` y tope de profundidad.
- Al acotar un coste, acotar tipo, bytes y profundidad: un `.typ` suelto en Descargas arrastraba 59 GB.
- Los sidecars se empaquetan sin el sufijo del target. `os error 2` sin formato de Typst es que no arranca el proceso.
- Toda llamada nueva a `appWindow.*` necesita su permiso en `capabilities/main.json`.
- AppImage: revisar permisos dentro del squashfs; con `APPIMAGE_EXTRACT_AND_RUN=1` ignora las opciones del runtime.

**Interfaz y editor**
- Comprobar la forma de lo importado, no solo que exista (`verify:frontend`).
- Al centralizar una decisión, buscar antes a todos sus consumidores (vista previa, esquema, exportación).
- Lo que tarda (Tinymist en un libro, páginas sin pintar) necesita un aviso inmediato.
- Para elegir de una lista conocida, `<select>`: un `<datalist>` solo enseña lo que coincide con lo escrito.

**IA**
- Una herramienta que falla en silencio es peor que una con error: el modelo dirá que lo hizo.
- Una capacidad que se guarda se decide con un error inequívoco, no con cualquier 400.
- Los campos opacos del proveedor (`thought_signature`) se devuelven tal cual.
- Un turno tiene que poder detenerse en cualquier momento, también antes de que el agente abra su sesión.
- Un cambio de prompt se mide antes y después. Una evaluación larga guarda tras cada tarea y tiene tiempo límite.

**Publicar y trabajar en Windows**
- La CI no corre en macOS: un test de rutas debe pasar también con la carpeta alcanzada por un enlace (`/var` en Mac). No publicar el borrador hasta que estén Linux **y** macOS; si falta uno, `release-macos.yml` con `draft=false` lo añade y después se relanza `update-homebrew-tap.yml`.
- La versión vive en cinco sitios, incluido `package-lock.json`. Antes de empaquetar, buscar cada novedad del changelog en la ayuda y las guías: en la 0.16.0 faltaban Cursor y OpenCode. Si una versión no llega a la Store, las novedades de la siguiente cubren las dos.
- Python dentro de un heredoc de bash corrompe las barras invertidas: para código con escapes, la herramienta de edición.
- Una prueba de shell mal escapada confirma cosas falsas: mirar qué recibió el proceso.

## 🚫 Rejection Memory (Caminos Descartados)

*Es evidencia, no una orden: si el contexto cambia, se reabre explicándolo. El número no se reutiliza.*

- **REJECTED-01** (2026-12-19) · Ámbito: sincronizar con `dbv-tauri-starter` — Intento: `sync-ai.mjs --apply` directo → Motivo: borraría `ai_check_proposal`, `ai_release` y `acp_running` → En su lugar: lo propio en ficheros aparte y `--check` antes.
- **REJECTED-02** (2026-12-19) · Ámbito: ventana de Tauri — Intento: `dragDropEnabled: false` → Motivo: dejaría de abrir documentos al arrastrarlos → En su lugar: adjuntar con 📎 o `Ctrl+V`.
- **REJECTED-03** (2026-09-04) · Ámbito: editor — Intento: Monaco → Motivo: 2–5 MB y poco ligero → En su lugar: CodeMirror 6 (ADR-EDITOR-001).
- **REJECTED-04** (2026-09-07) · Ámbito: plantillas — Intento: sustituir las variables de Pandoc → Motivo: daría un PDF vacío sin explicar por qué → En su lugar: el error de Typst, y quizá una pista (ADR-PANDOC-001).
- **REJECTED-05** (2026-09-20) · Ámbito: sincronización — Intento: anclas más densas o incrustar `tinymist preview` → Motivo: sin posición por palabra, o sustituye toda la vista previa → En su lugar: motor en proceso (ADR-MOTOR-001).
- **REJECTED-06** (2026-09-22) · Ámbito: motor clásico — Intento: retirarlo → Motivo: unas 1 700 líneas menos, mismo binario y se pierde el respaldo → En su lugar: se queda (ADR-V0100-002).
- **REJECTED-07** (2026-12-19) · Ámbito: zoom de la interfaz — Intento: `zoomHotkeysEnabled` → Motivo: compite con los atajos del editor → En su lugar: `setZoom` propio.

## 🗺️ Mapa de Relaciones

- **Producto:** entorno de escritorio para Typst orientado a documento y proyecto, no un editor de código.
- **Edición:** CodeMirror 6 (`src/editor/`) y Tinymist por LSP (`lspClient.js`, `tinymist.rs`).
- **Compilación:** `typst_engine/` — en proceso para la vista previa y el esquema; sidecar `typst` para exportar y de respaldo.
- **IA:** `src/ai/` y `src-tauri/src/ai/` — modelos directos (bucle en el frontend, red en Rust) y agentes por ACP; servidor MCP con `--mcp`.
- **Proyecto:** carpeta con `settings/dbv-project.toml`; `.dbvt` (zip) para compartir. Plantillas en `templates/` y Typst Universe.
- Detalle en `docs/ARCHITECTURE.md`.

---

## 🧹 Política de Mantenimiento

Por encima de ~16 KB o en un `/ship` Major: los ADR antiguos pasan a una línea y su texto, al final de `memory.archive.md`. La Rejection Memory no se archiva.
