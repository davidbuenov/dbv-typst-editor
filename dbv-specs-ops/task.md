# Backlog — DBV Typst Editor

## Contexto del Proyecto (Context Snapshot)

* **Objetivo**: el entorno de escritorio más accesible para Typst, orientado a documento y proyecto, ligero y sin conexión.
* **Estado actual**: **v0.16.0 con `/ship` hecho en local, en la rama `release/0.16.0`, sin push ni tag** (RF-130 a RF-141). Publicada: v0.15.1 (GitHub y Store).
* **Próximo paso**: publicar en GitHub cuando el usuario lo autorice: unir a `master`, push, esperar la CI en verde, tag `v0.16.0`, esperar Linux, macOS y la receta de Arch, y publicar la Release con notas EN + ES (orden en `.claude/commands/ship.md`).

## Checklist de Tareas

**v0.16.0** → detalle en `tasks/2026-12-19-v0.16.0.md`

- [x] S180 a S198: banco de accesibilidad, fuente y ligaduras, Salir, de documento suelto a carpeta, autonomía, IA mientras trabaja, adjuntos, WCAG 2.2 AA, Arch y documentación
- [x] `/test`: proyectos en carpetas de red (RF-141)
- [x] `/code-simplify`: «Detener» mientras arranca un agente y al cambiar de conexión
- [ ] **A mano, en la ventana real:** zoom de la interfaz; un agente en «Preguntar al modificar» y en «Automático»; doble clic desde el Explorador; recorrido completo con teclado; lector de pantalla; movimiento reducido; macOS
- [ ] **Sin probar:** un Omarchy real (Alberto Corbi no está disponible por ahora) y el workflow de Arch en GitHub, que corre al publicar
- [x] `/ship` en local: versión, changelogs, manuales, web, fichas y notas de la Store, y paquete `src-tauri/target/msix/dbv-typst-editor_0.16.0.0.msixbundle` (79,1 MB)
- [ ] Push, tag y Release en GitHub; responder y cerrar el Issue #6
- [ ] **Usuario:** instalar el `.msixbundle`, subirlo a Partner Center con `notasActualizacionStore_v0.16.0.md`, y desplegar `davidbuenov.com` (ficha editada sin commit en el repositorio `web`)
- [ ] Opcional: capturas nuevas; las actuales son de la 0.15

## Pendiente de versiones anteriores

*Sin confirmar que sigan abiertos: preguntar al usuario.*

- [ ] v0.15.1 (ya está en la Store): probar a mano los menús en macOS (RF-125.11), RF-126 y RF-129
- [ ] v0.14.0: comprobar el alias `dbv-typst-editor.exe --mcp` con el paquete instalado (`ADR-V0140-003`)
- [ ] Probar un libro grande y `typs` en un Mac real
- [ ] Cuenta de Apple Developer para firmar la versión de macOS

## Backlog

- [ ] Publicar en Flathub: sin análisis ni decisión (puntos a resolver en `tasks/2026-09-29-v0.11-y-v0.12.md`)
- [ ] Publicar en el AUR cuando haya cuenta; la receta ya se adjunta a cada Release
- [ ] Tinymist y estilos compartidos: `temp/tinymist-estilos-compartidos.md` (`sys.inputs`, `pinMain`)
- [ ] Investigar un importador de Markdown a Typst, midiendo antes con proyectos reales

## 📚 Ciclos cerrados

*Una línea por ciclo. Abre el detalle solo si la petición trata de ese tema.*

- (2026-11-22) v0.15.1: menús nativos en macOS, plantillas en inglés y exportación sin anclas → tasks/2026-11-22-v0.15.md
- (2026-11-11) v0.15.0: 10 temas, Vim opcional y tecleo sin latencia → tasks/2026-11-22-v0.15.md
- (2026-10-04) v0.14.0: servidor MCP, Universe para la IA y aplicar plantilla → tasks/2026-10-04-v0.13-y-v0.14.md
- (2026-10-04) v0.13.0 y v0.13.1: IA integrada, modelos locales y documentación sin conexión → tasks/2026-10-04-v0.13-y-v0.14.md
- (2026-09-29) v0.12.0 y v0.12.1: proyectos grandes, snippets y esquema desde el motor → tasks/2026-09-29-v0.11-y-v0.12.md
- (2026-09-26) v0.11.0: explorador de archivos y conflictos por contenido → tasks/2026-09-29-v0.11-y-v0.12.md
- (2026-09-22) v0.10.0: guardado automático → tasks/2026-09-22-v0.8-a-v0.10.md
- (2026-09-20) v0.9.0: vista previa en proceso y sincronización por palabra → tasks/2026-09-22-v0.8-a-v0.10.md
- (2026-09-19) v0.8.0: rendimiento, documento principal y Homebrew → tasks/2026-09-22-v0.8-a-v0.10.md
- (2026-09-15) v0.7.0: ecuaciones, secuencias, Gantt, Kanban y ayuda → tasks/2026-09-15-v0.7.0.md
- (2026-09-13) v0.6.0: editor de diagramas, Universe completo y bibliografía → tasks/2026-09-13-v0.6.0.md
- (2026-09-09) v0.1.0 a v0.5.0: del MVP a la galería de plantillas → tasks/2026-09-10-v0.1-a-v0.5.md
- (2026-11-22) Snapshots de sesión, validaciones y comandos anteriores → tasks/2026-11-22-snapshots-y-deuda.md

## Deuda Técnica

- El `.deb` no asocia los `.typ` (la receta de Arch sí).
- Pista clara cuando un paquete de Universe no es compatible con el Typst incluido, o el fichero es una plantilla de Pandoc (como `fontHint` en `preview.js`).
- El asistente CeTZ antiguo convive con el editor de diagramas, que aún no cubre gráficas ni lienzo libre.
- `dbv-lint`: cinco ID duplicados en `SPECIFICATIONS.md` (RF-31, 70, 73, 125 y 126) y 128 requisitos antiguos sin `@spec`.

---

## 🔄 Context Snapshot / Snapshot de Contexto

> **Última actualización:** 2026-12-20
> **Punto exacto:** v0.16.0 lista para publicar; Vitest 1 753 y cargo 671 en verde, banco de accesibilidad a cero.
> **Pendiente:** las pruebas a mano de arriba.
> **Próximo paso:** push y Release, con permiso del usuario.
> **Reglas:** primero el ADR en `memory.md`, después el cambio. Un commit por unidad de trabajo, con la aplicación arrancable.
