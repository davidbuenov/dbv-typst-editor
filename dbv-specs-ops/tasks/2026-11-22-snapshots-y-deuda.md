# Snapshots de contexto anteriores, deuda técnica y reglas

> Detalle archivado de `task.md` el 2026-12-20, sin cambios en el texto. Las casillas reflejan el momento en que se escribió; lo que sigue vivo está en `../task.md`.

* **Estado (histórico)**: **`v0.6.0` PUBLICADA DEL TODO (2026-09-13)** — https://github.com/davidbuenov/dbv-typst-editor/releases/tag/v0.6.0, con los 7 artefactos completos (Linux `.AppImage`/`.deb`, macOS `.dmg`/`.app.tar.gz` sin firmar, Windows `.exe`/`.sig`, `latest.json`). `/test` → `/code-simplify` (9 bugs Críticos corregidos) → `/ship` → release de GitHub publicada, todo en la misma sesión a petición explícita del usuario. De paso: corregido un bug real en `release-macos.yml` (el paso de firma intentaba importar un certificado vacío con los secretos `APPLE_*` sin configurar — separado en dos steps mutuamente excluyentes) y subido a mano el `.exe`/`.sig` que le faltaba a la Release `v0.5.0` desde su publicación. Suite en verde: **405 Vitest · 226 Rust · `verify:frontend` 11/11 · `verify:layout` 15/15 · `verify:templates` 40/40 · `verify:typst` 8/8.**
* **v0.6.0 trae 9 RF (RF-31 a RF-39)** — ver Fase 12/13/16 y "CÓMO RETOMAR" más abajo: editor WYSIWYG de diagramas (sustituye a RF-23), menú Herramientas, clonar repo por URL, Universe Browser completo, bibliografía visual con `hayagriva`, empaquetado macOS (firma pendiente de la cuenta de Apple Developer del usuario), auto-actualizador, runner de JavaScript con `jogs`, y RF-39 (pegar imagen del portapapeles). Validados en ventana real por el usuario durante la pasada manual (catorce rondas, 2026-09-11/12). Ver `ADR-V060-001`, `ADR-GITHUB-001`, `ADR-JOGS-001` en `memory.md`.
* **Regla nueva fijada en `.claude/commands/ship.md` (2026-09-13):** cada `/ship` de este proyecto genera `notasActualizacionStore_vX.Y.Z.md` SIEMPRE, exista o no intención inmediata de publicar en la Store — se había olvidado para v0.6.0 y se corrigió a petición del usuario.
* **v0.6.0 enviada a Microsoft Store el 2026-09-13, sin incidencias en el envío** (confirmado por el usuario) — pendiente de que Microsoft complete la certificación y la publique. Ver `docs/MICROSOFT_STORE.md` §5, punto 2.
* **v0.6.0 CERRADA DEL TODO.** Nada pendiente de código ni de infraestructura — lo único abierto son dos acciones externas del usuario, sin bloquear nada: (1) anotar aquí el resultado de la certificación de Microsoft Store cuando llegue; (2) avisar cuando tenga la cuenta de Apple Developer para activar la firma de `release-macos.yml` (hoy publica sin firmar a propósito, ver `docs/NATIVE_APPS_RELEASE_CI.md` §8).
* **v0.7.0 completa TODO el ciclo salvo tag/push/instaladores, el 2026-09-15 — ver "CÓMO RETOMAR" más abajo.** 13 RF (RF-40 a RF-52.1): `/spec` (v1.8→v1.9→v1.10) → `/plan` → `/build` → `/test` → `/code-simplify` (0 hallazgos Críticos en dos pasadas) → `/ship` (versión bumpeada a 0.7.0, CHANGELOG cerrado, README actualizado con sección nueva de Agradecimientos, `walkthrough.md` y `notasActualizacionStore_v0.7.0.md` generados). Verificación final: **572 Vitest · 237 Rust · `verify:frontend` 11/11 · `verify:layout` 16/16**. Lo que en el `/spec` original (v1.8) había quedado como RF-50 condicional se activó sin condición al día siguiente (RF-50 Kanban + RF-51 DOT/Graphviz, `ADR-DECISION-006`), y RF-52/RF-52.1 (ayuda contextual + enlaces a documentación externa) se añadieron el mismo día tras probarlo en vivo (`ADR-DECISION-007`). **Pendiente, por instrucción explícita del usuario de hacerlo junto con él a la vuelta: crear el tag `v0.7.0`, `git push` (commits + tag), y generar los instaladores de Windows firmados.**
* **📌 Recogido en RF-131 (v0.16.0); aquí solo hay una ventana, así que no hace falta cerrar las demás ni `allow-close`.** Nota original (anotada 2026-11-16 desde `dbv-md-reader`, a petición del usuario): Archivo ▸ Salir. En `dbv-md-reader` 0.20.0 (commit `9e16f68`) es la última entrada de Archivo, con `Ctrl+Q` en Windows/Linux (en macOS ya lo da el `⌘Q` del menú nativo). Cierra TODAS las ventanas: primero confirma los cambios sin guardar de la ventana actual, después pide `close()` a las demás (cada una confirma lo suyo con su `onCloseRequested`) y cierra la actual con `destroy()` para no preguntar dos veces. Necesita el permiso `core:window:allow-close`. Referencia: `exitApplication()` en `dbv-md-reader/src/app.js` y el banco `scripts/e2e/exit.e2e.mjs`.

## 🔄 Context Snapshot / Snapshot de Contexto

> ### 👉 RETOMAR AQUÍ (2026-11-22, tarde): `v0.15.1` con `/ship` hecho en el PC (unida a `master`, push y tag según el registro de abajo)
>
> **Para retomar (pendiente del usuario):**
> 1. Instalar y probar `src-tauri\target\msix\dbv-typst-editor_0.15.1.0.msixbundle` (**78,96 MB**, verificado) y subirlo a Partner Center con `notasActualizacionStore_v0.15.1.md` + `descripcionStore_{es,en}.md` (la 0.15.0 ya está en la Store).
> 2. Probar a mano en la ventana real: RF-126 (app en inglés → «Academic paper») y RF-129 (exportar PDF con una plantilla con funciones).
> 3. Desplegar `davidbuenov.com` con DBV Control Center (la ficha `web/_projects/dbv-typst-editor.md` queda editada sin commit, ya en `v0.15.1`).
> 4. En el Mac: confirmar RF-125.11 (menús en la barra). Si falla algo, `/maintain` o 0.15.2.
> 5. **Backlog:** «Archivo ▸ Salir»; `temp/tinymist-estilos-compartidos.md`. (Los manuales PDF y la insignia de versión de la web ya van en `v0.15.1`; `src/app/landingVersion.test.js` los vigila en cada release.)
>
> ### (anterior) 2026-11-22, para el PC: v0.15.1 con `/build`, `/test` y `/code-simplify` CERRADOS en la rama `release/0.15.1` — luego `/ship` en el PC
>
> **En el PC, antes de nada:**
> 1. `git fetch && git switch release/0.15.1 && git pull`.
> 2. **Igualar Rust con el Mac: 1.100.0** (Mac: `rustc 1.100.0 (0ef1bc386 2026-11-09)`, Homebrew). En el PC: `rustup update stable` y comprobar `rustc --version` → 1.100.0 o superior. Con Rust más antiguo `cargo clippy` no ve los mismos avisos (en el Mac quedan en 0). El CI usa `dtolnay/rust-toolchain@stable`, ya al día.
> 3. `npm ci`, y compilar: `cargo build` en `src-tauri` — **es la primera compilación de la rama `cfg(windows)` de RF-127** (`raw_arg` en `reveal_in_file_manager`), que desde el Mac no se pudo compilar.
> 4. Tanda completa: `npx vitest run` (1 611), `cargo test` (655 en el Mac; en Windows cambian los `cfg`), `cargo clippy --all-targets` (0 avisos), `verify:frontend|layout|templates|typst`.
> 5. **Prueba manual RF-127.5:** «Mostrar en el explorador» sobre un `.typ` dentro de una carpeta con espacios → Explorer abre esa carpeta con el fichero seleccionado; y sobre una carpeta → la abre por dentro.
> 6. Prueba rápida de RF-126 en Windows: app en inglés → nuevo «Academic paper» → proyecto en inglés (`style.typ`, etiquetas del asistente en inglés).
> 6b. Prueba de RF-129: exportar a PDF un proyecto con una plantilla que tenga funciones `{ … }` (o el del usuario, si lo manda) → sin errores `<dbv-sync>`.
> 7. `/ship` de 0.15.1: subir versión, cerrar la sección en los DOS changelogs, agradecimientos YA puestos en los dos README (sección «v0.15.1»: Eduardo Martos Naya por RF-129 y `@minhtanz1` por el Issue #5), responder y cerrar el Issue #5, `notasActualizacionStore_v0.15.1.md`, y luego Store.
>
> **2026-11-22, en el PC — `/test` y `/code-simplify` HECHOS (sin commitear aún):** Rust 1.100.0; `cargo build` de la rama `cfg(windows)` OK; Vitest 1 611, Rust 648, clippy 0, `verify:frontend` 12/12, `verify:templates` 65/65, `verify:typst` 8/8, `verify:layout` 20/20. RF-127 comprobado contra el Explorer real (ruta con espacios, carpeta, raíz `D:\`). RF-126 en inglés: las 5 plantillas se crean y compilan con el Typst real. Hallazgos: el test de RF-129 fallaba en Windows por CRLF (arreglado) y faltaba un test que exportara de verdad (añadido; falla si se reintroduce el bug de `shadow.rs`). `/code-simplify`: 0 Críticos, 0 Importantes, 0 cambios de código. Un test de Vitest falló UNA vez en 7 pasadas completas (no se pudo identificar; 6/7 y las 3 últimas seguidas en verde). **Trampa de Windows:** lanzar Vitest desde un cwd con la unidad en minúscula (`d:\…`) hace fallar TODOS los ficheros («Cannot read properties of undefined (reading 'config')»); usar `D:\…`. Pendiente: pruebas a mano en la app (RF-126 y RF-129 con la GUI), luego `/ship`.
>
> **Sin confirmar todavía por el usuario en el Mac (RF-125.11):** los tres menús en la barra, apagados sin proyecto, casillas de Preferencias, atajos, ⌘, (despliega Preferencias), cambio de idioma en caliente y editores de Herramientas centrados. Si al volver al Mac algo falla, es un `/maintain` sobre 0.15.1 o un 0.15.2.
>
> *(Historial)* `/build` de v0.15.1 cerrado el mismo día:
>
> Especificación en `SPECIFICATIONS.md` §5r (RF-125 a RF-128) y `ADR-V0151-001`. Referencia para portar RF-125: `dbv-md-reader`, commit `2d4b11a` (`src/nativemenu.js`, `src/headermenu.js`, `src-tauri/src/native_menu.rs`, `set_native_menu` en `lib.rs`). La verificación manual es en el Mac para RF-125 y en el PC para RF-127; el `/ship` se hace en el PC.
>
> ### 👉 RETOMAR AQUÍ (2026-11-11): `v0.15.0` PUBLICADA EN GIT (`/ship` cerrado) — pendiente externo de Store y web
>
> **Para retomar (pendiente del usuario tras `/ship`):**
> 1. Instalar y probar localmente `src-tauri\target\msix\dbv-typst-editor_0.15.0.0.msixbundle` (guía de 2 minutos en `notasActualizacionStore_v0.15.0.md`) y subirlo a Partner Center con `descripcionStore_{es,en}.md`.
> 2. Desplegar `davidbuenov.com` con DBV Control Center (la ficha `web/_projects/dbv-typst-editor.md` queda editada sin commit).
> 3. **Backlog futuro (prioridad baja):** valorar en un ciclo futuro la propuesta `temp/tinymist-estilos-compartidos.md` (`sys.inputs` / `pinMain` en proyectos con estilos compartidos).
>
> ### (anterior) v0.14.0 PUBLICADA en GitHub (2026-10-04, tag `v0.14.0`) — pendiente externo de Store/web
>
> **Para retomar (pendiente externo de la 0.14.0):** el usuario instala el `.msixbundle` (`src-tauri\target\msix\dbv-typst-editor_0.14.0.0.msixbundle`), pasa la guía de
> `notasActualizacionStore_v0.14.0.md` (incluido el criterio (c) del MCP: el alias desde una terminal ajena) y lo sube a Partner Center; despliega la web con DBV Control Center.
> Si el alias falla, el MCP de Windows pasa a la 0.14.1 (`ADR-V0140-003`). Siguiente ciclo: lo que salga de la prueba real.
>
> **Estado anterior:** todo commiteado y empujado a `origin/master` con el tag `v0.14.0`. Sin seguimiento (ajenos): `memory.md` y `task.md` de la RAÍZ. El repo `web` tiene la ficha del proyecto editada sin commit.
>
> ### (anterior) `/build` pendiente — 2026-10-04, tarde
>
> `/spec` y `/plan` hechos y aprobados; siguiente era `/build` desde S145.
>
> ### (anterior) `/plan` de v0.14.0 hecho, pendiente de aprobación
>
> Plan en `implementation_plan.md` (local, ignorado por git; el de la 0.13.1 está copiado en el directorio temporal de
> la sesión). Fase 68 de este fichero y `ADR-V0140-002`. Dieciséis slices; el MCP (S157–S160) va el último con puerta de
> salida. Para construir hace falta: aprobar D1–D11, una clave de API para las evals y probar el `.msixbundle` del spike.
>
> ### (anterior) `/spec` de v0.14.0 «AI Native» CERRADO
>
> `SPECIFICATIONS.md` v1.19, §5p (RF-107 a RF-117, RNF-IA.9), `ADR-V0140-001` en `memory.md`, Fase 67 de este fichero.
> Solo documentación: no hay código nuevo ni commit (`SPECIFICATIONS.md`, `memory.md` y `task.md` modificados, y
> `memory.md`/`task.md` siguen sin seguimiento de git, como antes). El `/plan` debe resolver las preguntas abiertas
> del final de §5p y mide primero el tope de salida con `qwen3:8b`.
>
> ### (anterior) 2026-10-04: v0.13.1 PUBLICADA en GitHub (Latest); falta solo la Store
>
> Release publicada: https://github.com/davidbuenov/dbv-typst-editor/releases/tag/v0.13.1 (notas ES + EN;
> `.AppImage`, `.zsync`, `.deb`, `.dmg` y `.app.tar.gz`, las cinco descargas con 200). Push de `master` y del tag
> `v0.13.1` hecho a petición del usuario; CI, Release Linux y Release macOS en verde; el Cask de Homebrew se
> actualizó solo a la 0.13.1 con los `sha256` iguales a los `digest` de GitHub. Suites: 1339 Vitest · 504 Rust ·
> `verify:frontend` 12/12 · `verify:layout` 20/20; mutación 39/39 + 10/10.
>
> **Pendiente del usuario:** subir el `.msixbundle` a Partner Center
> (`src-tauri/target/msix/dbv-typst-editor_0.13.1.0.msixbundle`, 77,61 MB) con las notas y las «Novedades» de
> `notasActualizacionStore_v0.13.1.md` (la Store viene de la 0.12.1: el texto cubre la 0.13.0 y la 0.13.1);
> instalar antes el paquete con el certificado de pruebas y seguir la guía de 2 minutos. **No medido todavía:**
> modelos locales de 14B o más y la nube con documentación. Hay un `memory.md` y un `task.md` sin seguimiento
> en la raíz del repositorio, ajenos a `dbv-specs-ops/` (de otra conversación): no se han tocado.
>
> **Estado anterior (2026-10-03): v0.13.0 PUBLICADA**
>
> Release publicada: https://github.com/davidbuenov/dbv-typst-editor/releases/tag/v0.13.0 (notas ES + EN;
> `.dmg`, `.app.tar.gz`, `.AppImage`, `.zsync` y `.deb`). El push destapó un fallo real que la CI de Linux
> cazó (`Secrets::delete` fallaba sin Secret Service y no dejaba borrar conexiones): arreglado en `4cbf30f`
> y la etiqueta `v0.13.0` movida a ese commit antes de publicar (el borrador anterior se borró; nada de la
> 0.13.0 había sido público). CI, Release Linux y Release macOS en verde. El `.msixbundle` está en
> `src-tauri/target/msix/dbv-typst-editor_0.13.0.0.msixbundle` (verificado, 77,56 MB). Pendiente del
> usuario: instalarlo con el certificado de pruebas, subirlo a Partner Center con los textos de
> `notasActualizacionStore_v0.13.0.md`, y revisar la privacidad y la descripción de la ficha (§4 de ese
> fichero). Backlog: extraer las pestañas de `workspace.js`, Flathub.

> ### 👉 RETOMAR AQUÍ (2026-10-02): `/spec` de v0.13.0 CERRADO — siguiente `/plan`
>
> v0.12.1 está publicada (Fase 62). El `/spec` de la 0.13.0 («IA integrada») está en `SPECIFICATIONS.md` §5n
> (RNF-IA, RF-90 a RF-98, RNF-IA-EVAL), con la directriz de arquitectura en `ARCHITECTURE.md` §7.20 y las
> decisiones en `ADR-V0130-001`. Siguiente paso: `/plan`, empezando por los spikes de las preguntas abiertas
> de §5n (documentación de Typst 0.15.1 a Markdown, ACP contra Claude Code real, almacén de secretos, compilar
> una propuesta en memoria). Backlog que sigue abierto: extraer las pestañas de `workspace.js`, Flathub.

> ### 👉 RETOMAR AQUÍ (2026-09-29): v0.12.0 PUBLICADA
>
> `/ship` de la 0.12.0 cerrado (Fase 56): tag `v0.12.0`, push y Release publicada con notas ES + EN.
> El `.msixbundle` está en `src-tauri/target/msix/dbv-typst-editor_0.12.0.0.msixbundle` (verificado)
> y los textos para Partner Center en `notasActualizacionStore_v0.12.0.md`. Siguiente: que el usuario
> lo suba a la Store. Backlog: extraer las pestañas de `workspace.js`, Flathub. Lo que sigue más abajo
> es el histórico de sesiones anteriores.

> ### 👉 CÓMO RETOMAR ESTE PROYECTO (leer esto primero) — actualizado 2026-09-15, v0.7.0 LISTA PARA TAG+PUSH+INSTALADORES
>
> **v0.7.0 completó el ciclo entero salvo el tag/push y los instaladores, a petición explícita del
> usuario** ("continúa tú solo con `/test` `/code-simplify` y `/ship`... cuando yo vuelva damos los pasos
> para generar los instaladores de Windows y hacer el push"): `/spec` (v1.8→v1.9→v1.10, Fases 17/22/25) →
> `/plan` (Fases 18/23) → `/build` (Fases 19/24/25) → `/test` (Fases 20/26) → `/code-simplify` (Fases
> 21/27, 0 hallazgos Críticos en las dos pasadas) → `/ship` (Fase 28, esta sesión). **13 RF completos:
> RF-40 a RF-52.1.** Verificación final: **572 Vitest · 237 Rust · `verify:frontend` 11/11 ·
> `verify:layout` 16/16**, todo en verde tras el bump de versión.
>
> **Lo que SÍ se ha hecho en esta fase `/ship` (commit ya creado, sin tag ni push):**
> 1. Versión `0.6.0` → `0.7.0` en los cuatro sitios: `package.json`, `src-tauri/tauri.conf.json`,
>    `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`.
> 2. `dbv-specs-ops/CHANGELOG.md`/`.en.md`: sección `[0.7.0] - 2026-09-15` cerrada en los dos ficheros
>    (los 13 RF, reordenados de forma ascendente para que se lean bien como nota de versión),
>    `[Sin publicar]`/`[Unreleased]` vacías para lo siguiente.
> 3. `README.md`/`README.en.md`: versión actual, contador de tests (809 = 572 Vitest + 237 Rust),
>    "Funcionalidades destacadas" con los 13 RF de v0.7.0, y nueva sección **"Agradecimientos"** con
>    reconocimiento a Typst/Tinymist, los paquetes de Typst Universe que usan los asistentes propios de la
>    app (cetz, MiTeX, chronos, gantty, kantan, diagraph, jogs) y las piezas centrales (Tauri, CodeMirror,
>    Hayagriva, Vite, crates de Rust) — todos los enlaces verificados con `curl` antes de fijarlos.
>    **Deliberadamente NO tocados:** las insignias de versión (`Releases-v0.6.0`, badge de estado) y las
>    menciones de "versión actual de la Store" siguen diciendo `v0.6.0` — es lo que de verdad hay
>    publicado hoy en GitHub Releases y en Microsoft Store; actualizarlas a `v0.7.0` antes de publicar de
>    verdad habría sido una afirmación falsa.
> 4. `dbv-specs-ops/walkthrough.md` (no versionado) reescrito para v0.7.0.
> 5. `notasActualizacionStore_v0.7.0.md` generado (regla fija de `.claude/commands/ship.md`) — textos
>    ES/EN de "Novedades" (bajo el límite de 1.500 caracteres) y Submission Notes con guía de prueba de
>    2 minutos adaptada a los asistentes nuevos, más el checklist de verificación del `.msix` (§3, mismo
>    formato que v0.6.0 — sigue habiendo DOS sidecars, sin ninguno nuevo en esta versión).
>
> **Lo que queda pendiente, EXPLÍCITAMENTE diferido a cuando el usuario vuelva (no ejecutar sin él):**
> 1. **Crear el tag anotado `v0.7.0`** sobre el commit de esta versión.
> 2. **`git push origin master --tags`** — al empujar el tag arrancan `release-linux.yml` y
>    `release-macos.yml` (conviene vigilarlos, mismo patrón que v0.6.0: `release-macos.yml` puede
>    necesitar relanzarse si los secretos `APPLE_*` cambian de estado).
> 3. **Generar los instaladores de Windows firmados** — runbook completo en
>    `dbv-specs-ops/docs/WINDOWS_RELEASE.md` (vendorizar sidecars, variables `TAURI_SIGNING_*`, orden
>    exacto de comandos). El release de GitHub no lleva ejecutable de Windows automáticamente — lo sube
>    el usuario a mano, como en versiones anteriores.
> 4. Cuando se publique de verdad: subir los textos de `notasActualizacionStore_v0.7.0.md` a Partner
>    Center (Microsoft Store) siguiendo su checklist §3, y solo entonces actualizar las insignias/menciones
>    de versión del README que se dejaron deliberadamente en `v0.6.0` (punto 3 de arriba).
>
> **Trabajo autónomo de esta sesión, para contexto de la siguiente:** el usuario pidió explícitamente
> continuar sin pausas por varias fases seguidas ("sigue sin parar todo lo que puedas", luego "adelante con
> el `/plan`", luego "continúa tú solo con `/test` `/code-simplify` y `/ship`") mientras probaba en vivo
> cada pieza y daba feedback puntual (Kanban "funciona bien", los enlaces de ayuda "comprobado funcionan
> bien"). RF-50/RF-51 (Kanban, DOT/Graphviz) y RF-52/RF-52.1 (ayuda contextual + enlaces) se añadieron
> DESPUÉS del `/spec` original de v0.7.0 (v1.8), en dos reaperturas el mismo día y el día siguiente —
> detalle completo en `ADR-DECISION-006`/`007` de `memory.md`.
>
> **Diferido a propósito, no lo reabras sin que el usuario lo pida (heredado de v0.6.0, sigue sin tocar):**
> retirar el asistente CeTZ viejo (⬡, `cetzAssistant.js`) — el editor WYSIWYG no cubre plot/canvas libre
> todavía, así que quitarlo sería una regresión.
>
> **Sigue pendiente, sin relación con v0.7.0, heredado de sesiones anteriores sin reproducir todavía:**
> - Bug reportado sin reproducir: al escribir dentro de una ecuación (asistente viejo, anterior a RF-46),
>   el estado de la vista previa alternaba "Compilando…"/"Página 1" — revisar si sigue aplicando con el
>   editor de ecuaciones nuevo de RF-46 o si era específico del flujo anterior.
> - `macos_menu.rs` sin cobertura y sin compilar jamás en un Mac real — pendiente de que el usuario tenga
>   acceso a una máquina macOS o la cuenta de Apple Developer avance.
>
> **Última sesión:** 2026-09-15 · **Rama:** `master` · remoto `origin` = `github.com/davidbuenov/dbv-typst-editor`
> (público) · v0.6.0 sigue siendo lo único publicado (GitHub Releases + Microsoft Store) · commits de
> v0.7.0 desde `1c8834b` hasta el commit de bump de versión de esta fase, inclusive · verificación en
> verde: 572 Vitest · 237 Rust · `verify:frontend` 11/11 · `verify:layout` 16/16. **Sin tag `v0.7.0` y sin
> push — pendientes de que el usuario vuelva, por instrucción suya explícita.**

### ✅ Qué funciona hoy (MVP v0.1 completo)

| Funcionalidad | Requisito | Estado |
| --- | --- | --- |
| Lanzador orientado a tareas | RF-01 | ✅ |
| Modelo de Proyecto + explorador | RF-02 | ✅ |
| Proyectos ajenos sin manifiesto | RF-02b | ✅ (y no se escribe nada en su carpeta) |
| Abrir carpeta / Mostrar en el SO / Recientes | RF-02c | ✅ |
| Asistente de creación de proyecto | RF-03 | ✅ |
| 4 plantillas curadas | RF-04 | ✅ |
| Editor Typst (CodeMirror 6) | RF-05 | ✅ |
| Vista previa en tiempo real | RF-06 | ✅ |
| Guardar / Guardar como / conflicto | RF-07 | ✅ |
| Temas claro y oscuro | RF-08 | ✅ |
| Configuración persistente (tema, idioma, anchos, zoom, recientes) | RF-09 | ✅ |
| Exportación PDF | RF-10 | ✅ |
| Empaquetado Windows/Linux + asociación `.typ` | RF-12 | ✅ |
| Project Archive `.dbvt` | RF-11 | ⏸ diferido a v0.2 por decisión de alcance |

### 📊 Verificación disponible (ejecutable, no manual)

```bash
npm test                 # 33 tests de lógica del frontend (Vitest) + 77 del backend Rust
npm run verify:frontend  # 8 comprobaciones: extensiones del editor, parser Typst, elementos del DOM y ausencia de diálogos nativos
npm run verify:typst     # 8 comprobaciones del sidecar contra el binario real
npm run verify:templates # 20 comprobaciones: cada plantilla se instancia y compila sin avisos
npm run build:vite       # build del frontend
```

Los cuatro primeros se ejecutan también en CI (`.github/workflows/ci.yml`) en cada push.

### ⏸ Diferido conscientemente de la fase `/test` (no bloquea `/ship`)

1. **Prueba de integración de la ventana real:** arrancar la app, abrir un proyecto de prueba, teclear y
   comprobar que la vista previa cambia. Razón: exige `tauri-driver` + WebDriver (Edge/WebKitGTK), infraestructura
   no montada aún y con riesgo de fragilidad cross-plataforma; el flujo ya está validado a mano por el usuario.
2. **Escenarios de conflicto (RF-07) en integración:** editar el mismo fichero desde otro programa y
   comprobar las tres ramas (eco propio ignorado, recarga silenciosa, modal de conflicto). Misma razón —
   cubiertos hoy por prueba manual más la lógica ya testeada de `workspace.js`.
3. **Prueba del instalador generado**, en las dos variantes de Windows y en Linux. Razón: exige máquinas
   limpias sin WebView2/deps preinstaladas; el instalador de Linux ni siquiera se ha generado nunca.

### ✅ Infraestructura resuelta (2026-09-05)

**Remoto configurado y código empujado.** `origin` = `https://github.com/davidbuenov/dbv-typst-editor` (repositorio **público**, creado por el usuario). `git push -u origin master` hecho: 147 ficheros, sin `node_modules`, `dist`, binarios ni claves. `ci.yml` dispara con `["master", "main"]`, así que no hizo falta renombrar la rama. **`ci.yml` se ha ejecutado por primera vez y pasa en verde** (run `33957280085`, 6/6 pasos: tests de backend, build del frontend, verify:frontend, verify:typst, verify:templates y compilación de los ficheros de prueba) — deja de estar "verificado solo por lectura". `release-linux.yml` sigue sin ejecutarse nunca: dispara con tags `v*.*.*`, así que su primera ejecución real será en `/ship`.

### ⚠️ Deuda técnica registrada durante `/build`

- **`docs/DESIGN.md` sin escribir** (ver Fase 1). El sistema visual existe y es coherente; falta documentarlo.
- **El bundle del frontend son 520 kB** (161 kB gzip), por encima de los 200-400 kB estimados en
  ADR-EDITOR-001. Son los datos de autocompletado de la biblioteca estándar de Typst. Aceptado y
  registrado; si molestase, la vía es cargar el paquete de lenguaje con `import()` dinámico.
- ~~**Sin instancia única ni multiventana.**~~ La instancia única se cerró en el Slice 23 (Beta). Sigue sin
  haber multiventana (abrir varios documentos a la vez en pestañas/ventanas propias) — no estaba en el
  alcance del MVP y no se ha reevaluado.
- **El espejo de vista previa (`.dbv-preview.typ`)** es un fichero oculto y transitorio en la carpeta del
  usuario mientras hay cambios sin guardar. Filtrado del explorador y del watcher; si la aplicación muriese
  a mitad de una compilación podría quedar uno huérfano (se sobrescribe en el siguiente arranque).
- **Pista legible cuando un paquete de Typst Universe es incompatible con la versión de Typst incluida**
  (detectada el 2026-09-07, en la validación de `v0.3.1`). Caso real: crear un proyecto desde la plantilla
  `@preview/springer-spaniel:0.1.0` falla con `error: type state has no method 'display'` en
  `@preview/ctheorems:1.1.2`, porque `state.display()` se eliminó de Typst en la 0.13 y la app trae la
  0.15.1. La traza que ve el usuario son 5 niveles de `while importing` de ficheros que él no ha escrito
  y no puede tocar, sin ninguna indicación de que el culpable es el paquete y no su documento. **No es un
  bug de la app** (reproducido idéntico con el binario a pelo, fuera de la aplicación) y la corrección de
  fondo corresponde al autor del paquete: `ctheorems 1.1.3` ya lo arregla, pero `springer-spaniel 0.1.0`
  lo fija a `1.1.2` y no tiene versión posterior publicada.
  **Trabajo propuesto:** reconocer este patrón de error y anteponer una pista, exactamente igual que ya se
  hace con "unknown font family" (Slice 26) y con la bibliografía ausente al previsualizar un capítulo
  suelto (Slice 27) — mismo mecanismo `preview__band-hint` ya existente, sin infraestructura nueva.
  Conviene además distinguir dos casos: paquete demasiado ANTIGUO para el Typst incluido (este) y paquete
  que exige uno más NUEVO. Ojo al redactarlo: el mensaje debe dejar claro que la solución no está en manos
  del usuario, para no mandarle a depurar un fichero ajeno.
- **Pista legible al abrir una plantilla de Pandoc** (decidido el 2026-09-07, ver `memory.md` →
  ADR-PANDOC-001). Detectar la sintaxis `$variable$` de Pandoc y explicar que el fichero pertenece a un
  flujo Markdown → Pandoc → Typst y **no está pensado para compilarse solo**. Deliberadamente NO se
  sustituyen las variables: en el caso medido eso habría producido un PDF vacío sin ninguna pista, peor
  que el error actual. **Mismo mecanismo y misma entrega que el punto anterior** — son tres casos del
  mismo patrón ("el fallo no es tuyo y no está en tu mano"), junto con "unknown font family" (Slice 26)
  y la bibliografía ausente (Slice 27); conviene implementarlos como una sola pasada sobre el
  reconocimiento de errores del compilador, no por separado.
- **Idea propuesta por el usuario (2026-09-10), no especificada todavía: pegar imagen del portapapeles.**
  Motivación de uso real: en reuniones o cursos, el usuario copia capturas de pantalla y hoy tiene que
  guardarlas manualmente a disco antes de poder arrastrarlas al proyecto. Propuesta: al pulsar `Ctrl+V` con
  una imagen (no texto) en el portapapeles, pedir un nombre (o generar uno por defecto), guardarla en
  `images/` del proyecto — reutilizando `copy_asset_into_project`/`find_existing_copy`, la misma
  infraestructura del Slice 19 (arrastrar y soltar) y el Slice 21 (selector manual) — e insertarla en la
  posición del cursor con `figureActionForPath()` si el editor tiene el foco. Candidato natural a un RF
  propio de la siguiente `/spec`, hermano de RF-17/RF-18.
- **Investigación abierta: importador Markdown → Typst.** Palanca de adquisición para el público que viene
  de Markdown/Pandoc/MkDocs, muy superior a soportar plantillas Pandoc (razonamiento en ADR-PANDOC-001).
  Aplicando la disciplina de ADR-LATEX-001, **se mide sobre proyectos reales antes de comprometer alcance**.
  Primer caso disponible: curso propio del usuario sobre Unreal Engine en Markdown; su motivación declarada
  para migrar es que **Markdown da muy poca libertad con las imágenes**, así que la conversión no debe
  limitarse a preservar sino a mejorar el tratamiento de figuras (tamaño, posición, pies, rejillas).

## 📌 Próximos Slices / Backlog: Sincronización del Subsistema Canónico de IA (desde `dbv-tauri-starter` `template-v0.4.0`)

- [x] **Sincronización del Subsistema Canónico de Conexión a IA de Escritorio (`dbv-tauri-starter` `template-v0.4.0` / `dbv-unreal-ai`) — Especificado en v0.15.0 como RF-123**
  - **Regla de arquitectura**: **NO reimplementar a mano ni divergir.** La implementación canónica única vive en `dbv-tauri-starter` (`d:\Programacion\github-davidbuenov\dbv-tauri-starter`).
  - **Procedimiento automatizado de sincronización**:
    1. Ejecutar desde `dbv-tauri-starter`:
       ```bash
       node scripts/sync-ai.mjs --check ../dbv-typst-editor
       node scripts/sync-ai.mjs --apply ../dbv-typst-editor
       ```
       *(Esto sincroniza de forma idéntica los 9 ficheros canónicos: `src-tauri/src/ai/detect.rs`, `src-tauri/src/ai/connections.rs`, `src-tauri/src/ai/acp.rs`, `src-tauri/src/ai/commands.rs`, `src/ai/connectWizard.js`, `src/ai/acpSession.js`, `src/ai/backend.js`, y mapea automáticamente los tests a `src/ai/connectWizard.test.js` y `src/ai/acp.test.js` preservando las cabeceras de copyright de `dbv-typst-editor`).*
    2. Registrar el comando Tauri `ai::commands::ai_list_agent_models` en `src-tauri/src/lib.rs` (dentro de `tauri::generate_handler![...]`).
    3. Sincronizar los 3 ficheros de adaptación de UI tomando como referencia `dbv-tauri-starter`:
       - `src/ai/aiApp.js`: pasar `listAgentModels: backend.listAgentModels` y `onConfigureAgent` al `createConnectWizard(...)`.
       - `src/ai/translations.js`: añadir las claves i18n nuevas (`ai.cat.subscription*`, `ai.agent.antigravity*`, `ai.agent.configure*`, `ai.agent.refreshModels`, `ai.agent.loadingModels`, `ai.agent.effort.*`, `ai.agent.ConnectedBadge`, `ai.agent.ActiveBadge`) manteniendo las claves específicas de Typst (`ai.quick.*`, etc.).
       - `src/ai/ai.css`: añadir las reglas `.ai-cat-card`, `.ai-badge`, `.ai-agent-model-summary`, `.ai-agent-config-panel`, `.ai-btn-icon` de `dbv-tauri-starter/src/ai/ai.css`.
  - **Qué incluye esta actualización canónica (`v0.2.2`)**:
    - UI tripartita de conexiones (IAs Locales, IAs por Suscripción CLI vía ACP, IAs en la nube con API Key).
    - Soporte completo de Google Antigravity CLI (`agy`), Claude Code (vía JSON-RPC `initialize`), Codex (`debug clear-memories`), Gemini CLI y Copilot CLI.
    - Descubrimiento en vivo de modelos y niveles de razonamiento desde el CLI con caché de sesión en memoria y botón manual de refresco (`🔄`).
    - Resumen visual estilo Visual Studio junto al nombre del agente (`"Gemini 4 Argon Medium"`, `"Claude Sonnet 4.6 Medium"`) y propagación de `--model` / `--effort` a la sesión ACP.

---

### 🧭 Pasos siguientes acordados (orden recomendado)

1. ~~**Crear el repositorio remoto y empujar.**~~ ✅ **HECHO el 2026-09-05.**
2. ~~**Fase `/test`.**~~ ✅ **CERRADA el 2026-09-05** — 33 tests de frontend nuevos; 3 puntos diferidos a propósito (ver arriba).
3. ~~**Fase `/code-simplify`.**~~ ✅ **CERRADA el 2026-09-05** — 0 hallazgos Críticos, 1 Importante corregido.
4. ~~**Fase `/ship` v0.1.0 (documentación).**~~ ✅ **CERRADA el 2026-09-05** — README, `walkthrough.md`, `CHANGELOG.md` con sección `[0.1.0]`.
5. ~~**Slice 11 (RF-13, v0.2) — barra de herramientas del editor.**~~ ✅ **CERRADA el 2026-09-05.**
6. ~~**Instancia única.**~~ ✅ **CERRADA el 2026-09-05 (Slice 23).**
7. ~~**Etiquetar una versión.**~~ ✅ **`v0.2.0` creado el 2026-09-06** (Fase 8) — se saltó directamente `v0.1.0` por decisión del usuario, ya muy superado por el contenido real. **Pendiente:** empujar el tag y publicar la Release de GitHub (con el instalador de Windows subido a mano) — decisión de publicación, no trabajo técnico.
8. **`docs/DESIGN.md`** — deuda documental consciente, sigue sin escribir (ver Fase 1). Buen candidato de bajo riesgo para cuando se retome.
9. **Sincronización editor ↔ vista previa** — **Spike S-2 CERRADO el 2026-09-08** (`spikes/preview-sync/README.md`). Pedido por un usuario (doble clic bidireccional). Veredicto: el mecanismo de anclas `#metadata` + `query` funciona y es barato, Typst **no** ofrece puente nativo render→fuente, y la raíz sombra en temporal resuelve los cambios sin guardar a través de un `#include` con un 2 % de sobrecoste. **Decidido con el usuario:** la vista previa pasará a compilar el documento raíz (con conmutador a "solo este fichero"), y el control de refresco automático/manual es **requisito**, no comodidad — compilar el documento completo cuesta ×9 y supera la pausa de tecleo. **`/spec` de v0.4.0 CERRADA el 2026-09-08**: RF-14 a RF-18 en `SPECIFICATIONS.md` §5b, con `ADR-SYNC-001` y la enmienda de la cláusula de §6/§11 que prometía sync "por posición real de fuente (no por anclas)", desmentida por el spike. **`/build` de v0.4.0 COMPLETADO el 2026-09-08** — los tres slices construidos y verdes (160 tests Rust, 152 JS, 8/8 verificaciones de frontend). ⚠️ **PENDIENTE: nada de esto se ha visto funcionando en la aplicación real** — no ha habido ejecución de la GUI en esta sesión; es lo primero que hay que hacer al retomar, antes de `/test`. **Tampoco hay ningún commit**: todo el trabajo de la sesión está en el árbol sin confirmar. **`/plan` cerrado el 2026-09-08** (`implementation_plan.md`, con Adversarial Architect Review de 6 objeciones y 3 slices). **Siguiente paso: aprobación del usuario y `/build` del Slice 28.** El informe del spike trae el informe trae recomendaciones concretas de granularidad, ordenación por (página, banda de x, y) y las dos limitaciones del camino inverso (columnas y flotantes).
10. **Migración LaTeX→Typst** — investigación cerrada con `ADR-LATEX-001` (aplazada como pilar de v1.0). Se retoma solo si se cumple su disparador explícito (ver `memory.md`), no por defecto en la siguiente sesión.

### 📜 Commits de la sesión del 2026-09-05

| Commit | Qué |
| --- | --- |
| `bc74407` | Decisión de WebView2 cerrada (ligero por defecto + variante offline) |
| `5c695d8` · `50e72a1` · `78fb3bc` | Slices 3, 4 y 5 |
| `dadb582` · `08bdf0e` · `d9800b6` | Slices 6, 7 y 8 |
| `d26b257` · `ccce34a` | Slices 9 y 10 |
| `9a660e7` | 3 defectos de la revisión propia (historial de deshacer, página visible, separador de ruta) |
| `2ca1328` | **Fallo de arranque** + `verify:frontend` |
| `1590fb9` | Ficheros de prueba en `testfiles/` |
| `36e5e7c` | `dialog.confirm` sin permiso + vista previa compilando el `.bib` |
| `2039359` · `8785298` · `a383df6` | Documentación: punto de retorno, validación manual, renombrado |

### 🛠️ Comandos útiles

```bash
npm install              # dependencias
npm run vendor:typst     # descarga el sidecar Typst (OBLIGATORIO tras clonar; no se versiona)
npm run dev              # arranca la app (start.cmd / start.sh equivalentes)
./stop.cmd               # cierra app + libera el puerto 1420 de Vite
npm run build            # instalador release (Windows: NSIS ~18 MB)
npm run build:win:offline # variante Windows con WebView2 embebido (~268 MB)
```

### 📌 Reglas vigentes

- **Priorizar software funcionando** sobre refinamiento arquitectónico (regla fijada por el usuario).
- **No reabrir decisiones congeladas** salvo bloqueante real, asunción demostrada falsa, o ADR explícito.
  En los tres casos: **ADR en `memory.md` primero, cambio después.**
- Un commit por slice o por unidad de trabajo cerrada, con la app arrancable al final de cada uno.
