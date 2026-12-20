# DBV Typst Editor

**🇪🇸 Español · [🇬🇧 English](./README.en.md)**

[![Sitio Web](https://img.shields.io/badge/Sitio%20Web-davidbuenov.github.io%2Fdbv--typst--editor-2563eb?style=flat&logo=googlechrome&logoColor=white)](https://davidbuenov.github.io/dbv-typst-editor/)
[![Releases](https://img.shields.io/badge/Releases-v0.16.0-brightgreen?logo=github)](https://github.com/davidbuenov/dbv-typst-editor/releases)
[![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-9PCPSVTNJMP0-0078D6?logo=microsoft&logoColor=white)](https://apps.microsoft.com/store/detail/9PCPSVTNJMP0?cid=DevShareMCLPCB)
![Status](https://img.shields.io/badge/status-estable%20%7C%20v0.16.0-success)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011%20(Microsoft%20Store)-0078D6?logo=windows&logoColor=white)
![macOS](https://img.shields.io/badge/macOS-Universal%20(.dmg)-000000?logo=apple&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-AppImage%20%7C%20.deb-FCC624?logo=linux&logoColor=black)
![Rust](https://img.shields.io/badge/Rust-1.76+-000000?logo=rust&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri-v2-FFC131?logo=tauri&logoColor=white)
![Typst](https://img.shields.io/badge/Typst-0.15+-239DAD?logo=typst&logoColor=white)
[![Framework](https://img.shields.io/badge/framework-dbv--specs--ops-111827?logo=github&logoColor=white)](https://github.com/davidbuenov/dbv-specs-ops)

> Editor de escritorio multiplataforma, ligero y offline-first para documentos [Typst](https://typst.app), con vista previa PDF en tiempo real. *"Academic and technical writing made simple. Powered by Typst."*
>
> 🌐 **Sitio web oficial:** [https://davidbuenov.github.io/dbv-typst-editor/](https://davidbuenov.github.io/dbv-typst-editor/)

<p align="center">
  <a href="https://davidbuenov.github.io/dbv-typst-editor/">
    <img src="docs/images/featured-hero-text.jpg" alt="DBV Typst Editor — Banner oficial" width="100%" style="border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);" />
  </a>
</p>

> 📺 **Vídeos de presentación e IA en acción:**
> - [🇪🇸 DBV TypstEditor. Probando la integración con la IA (YouTube)](https://www.youtube.com/watch?v=yWIsSKrDb0s)
> - [🇬🇧 DBV TypstEditor. Example of Integration with AI (YouTube)](https://www.youtube.com/watch?v=XYceZqRL9TI)

---

## 📑 Índice

- [Sobre el proyecto](#-sobre-el-proyecto)
- [Estado actual](#-estado-actual)
- [Descárgalo e instálalo](#-descárgalo-e-instálalo)
- [Público objetivo](#-público-objetivo)
- [Qué puede hacer](#-qué-puede-hacer)
- [Requisitos](#-requisitos)
- [Usar una IA (guía)](./docs/IA.md)
- [Manual de usuario en PDF (ES)](./docs/manual/manual-es.pdf) · [(EN)](./docs/manual/manual-en.pdf)
- [Instalación (desarrollo)](#-instalación-desarrollo)
- [Cómo ejecutar](#-cómo-ejecutar)
- [Cómo parar](#-cómo-parar)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Probar la aplicación](#-probar-la-aplicación)
- [Empaquetado y publicación](#-empaquetado-y-publicación)
- [Changelog](#-changelog)
- [Referencias](#-referencias)
- [Apoyar el proyecto](#-te-ha-ahorrado-horas-de-trabajo)
- [Licencia](#-licencia)
- [Agradecimientos](#-agradecimientos)
- [Autor y Créditos](#-autor-y-créditos)

---

## 📌 Sobre el proyecto

**DBV Typst Editor** es un editor nativo de escritorio para documentos [Typst](https://typst.app), pensado para profesores, investigadores, doctorandos, estudiantes universitarios y escritores técnicos que necesitan generar PDFs académicos y técnicos de calidad profesional sin depender de LaTeX ni de herramientas online.

Sigue la misma filosofía que su proyecto hermano [DBV Markdown Reader](https://github.com/davidbuenov/dbv-md-reader): ligero, rápido, multiplataforma, offline-first, con una interfaz limpia y una experiencia de escritura agradable. Reutiliza en la medida de lo posible la arquitectura, componentes y decisiones de diseño ya validadas en ese proyecto.

**Built with:** Rust, Tauri v2, Typst CLI/crate, HTML5, Tailwind CSS, JavaScript.

---

## 🚦 Estado actual

**Versión actual:** `v0.16.0` · **Estado:** 🟢 Estable y listo para producción

- 🌐 **Sitio Web Oficial:** [https://davidbuenov.github.io/dbv-typst-editor/](https://davidbuenov.github.io/dbv-typst-editor/) (con galería interactiva de capturas en alta resolución y selector bilingüe ES/EN).
- 📘 **Manual de Usuario en Typst (PDF):** [Español](./docs/manual/manual-es.pdf) · [English](./docs/manual/manual-en.pdf) (código fuente en [`docs/manual/`](./docs/manual/)).
- 📦 **Instaladores disponibles en Releases:** [GitHub Releases](https://github.com/davidbuenov/dbv-typst-editor/releases):
  - 🪟 **Windows**: solo a través de la [Microsoft Store](https://apps.microsoft.com/store/detail/9PCPSVTNJMP0?cid=DevShareMCLPCB) (no hay instalador `.exe` en Releases desde `v0.8.0`).
  - 🍎 **macOS**: Archivo `.dmg` universal (compatible con Apple Silicon e Intel).
  - 🐧 **Linux**: Paquetes `.AppImage` (portable) y `.deb` (Debian/Ubuntu/Mint), y desde la `v0.16.0` receta para Arch Linux y Omarchy.
- 🏬 **Microsoft Store:** disponible en la tienda oficial. [🛒 Consíguelo en Microsoft Store (ID 9PCPSVTNJMP0)](https://apps.microsoft.com/store/detail/9PCPSVTNJMP0?cid=DevShareMCLPCB). Si instalaste una versión previa desde la Store, asegúrate de contar con `v0.3.1` o superior (ver [`CHANGELOG.md`](./CHANGELOG.md)).
- 🧪 **Calidad y estabilidad:** 2.424 pruebas automatizadas pasando al 100% (1.753 tests de frontend + 671 tests de backend en Rust), evaluación de la IA con modelos locales reales y validación de layout en motor Chromium/WebKit real.
- 🚀 **Novedades de las últimas versiones** (lo que hace la aplicación, agrupado por temas, está en [«Qué puede hacer»](#-qué-puede-hacer)):
  - **Tú decides cuánto pregunta la IA, sin ligaduras sorpresa, de documento suelto a carpeta y Arch Linux (v0.16.0):** cinco **niveles de autonomía** para los agentes, desde «Preguntar todo» hasta «Total» (de fábrica, leer el proyecto no pregunta; modificar y ejecutar, sí); puedes **escribirle mientras trabaja**, ver qué está haciendo y **adjuntar imágenes y documentos**; el editor muestra `<=` como se escribe y deja elegir su **fuente**; un `.typ` suelto **pasa a su carpeta** sin cerrar nada; Archivo tiene **Salir**; la interfaz se amplía hasta el 200 % y llega a los mínimos de contraste de WCAG 2.2 AA en los 10 temas; y hay **receta para Arch Linux y Omarchy**.
  - **Exportar a PDF sin errores de anclas, plantillas en inglés y «Mostrar en el explorador» que selecciona (v0.15.1):** exportar PDF/PNG y el esquema compilan ya el documento exacto, sin las anclas de sincronización que rompían plantillas con funciones (`the character # is not valid in code`); con la aplicación en inglés, las cinco plantillas genéricas se crean en inglés; en Windows, «Mostrar en el explorador» selecciona el fichero aunque la ruta tenga espacios; y en macOS **Archivo, Herramientas y Preferencias pasan a la barra de menús del sistema** (⌘,, ⌘W…), con «Cerrar pestaña» nuevo en Archivo.
  - **Edición profesional, 10 temas WCAG, Modo Vim, snippets con atajos y nueva UI de IA (v0.15.0):** corrección completa del contraste sintáctico en modo oscuro y catálogo ampliado a **10 temas curados + tema personalizado** (con 3 botones rápidos configurables); **Modo Vim** opcional (con carga diferida, insignia de modo en la micro-barra `Ln/Col` y números de línea relativos); **cero latencia de tecleo** en refresco manual; atajos de teclado en **snippets** (`.vscode/*.code-snippets` + `keybindings.json`) y submenú **«Insertar snippet ›»**; apilamiento dinámico de paneles flotantes y navegación por teclado en menús de cabecera; **nueva interfaz tripartita de IA** con selector `⚙️` de modelo y esfuerzo de razonamiento y soporte para **Google Antigravity** (`agy`); y **manual de usuario bilingüe compuesto en Typst** junto con ayuda integrada completa.
  - **AI Native: la IA conoce Typst Universe, ve tus páginas y se conecta con otros agentes (v0.14.0):** «Aplicar plantilla…» pasa un documento al formato IEEE o Springer desde la misma galería de «Nuevo documento»; la IA busca plantillas y paquetes **reales** (nunca inventa un nombre ni una versión), mira las **páginas renderizadas**, cita solo referencias de tu `.bib` y, con la nube, ofrece una tipografía que falte (tú confirmas); un **servidor MCP** presta a Claude Code, Cursor o Codex el compilador exacto de DBV (solo lectura, sin red; instalar un paquete te lo pregunta); los modelos locales ganan tope de salida, progreso visible y reintento; y se pueden importar snippets de Sublime Text. Las fuentes que añades a `fonts/` se recogen sin reiniciar.
  - **La IA con modelos locales y con Gemini, más honesta (v0.13.1):** el asistente ya no anuncia propuestas que no existen, enseña **lo que piensa el modelo** (bloque plegable), **qué está haciendo y a qué velocidad**, y avisa de un **modelo demasiado pequeño o un contexto demasiado corto**; el razonamiento viene **desactivado** y se activa por conexión; al escribir **separa presentación de contenido** (el estilo, en ficheros de estilo); **Gemini 3 vuelve a poder usar herramientas**. Nuevo **«Nuevo .typ vacío…»** para crear un documento suelto sin crear un proyecto (la IA solo ve su fichero). La guía incluye por fin **números medidos** de los modelos locales (`qwen3:8b` resuelve poco más de 1 de cada 3 tareas: revisa siempre lo que propone) y una referencia en la nube, y `eval:ai` mide también IAs en la nube.
  - **Asistente de IA integrado y opcional (v0.13.0):** conecta una IA local (Ollama, LM Studio), en la nube con tu clave (Anthropic, OpenAI, Gemini, OpenRouter) o tu agente instalado con tu suscripción (Claude Code, Gemini CLI, Codex, Copilot). Conversa con el proyecto como contexto, propone cambios en varios ficheros que DBV **compila en memoria** antes de enseñártelos y que revisas trozo a trozo antes de aplicar (con Deshacer); IA en línea sobre la selección (Ctrl+Mayús+I) y «Explicar y arreglar» en los errores. Sin configurar nada, el editor funciona igual que siempre; con una IA local, nada sale de tu equipo; las claves van al almacén de credenciales del sistema. **[📖 Guía: qué necesitas instalar para usar cada IA](./docs/IA.md).** Además: **documentación oficial de Typst sin conexión** (la de la versión exacta del compilador, con buscador también en español), **panel de Problemas** con la lista completa de errores y **visor de datos CSV/TSV** con «Insertar como tabla».
  - **Esquema desde la vista previa y arreglos (v0.12.1):** el panel Esquema sale del mismo compilado que la vista previa, al instante y sin compilar dos veces; lista los encabezados que irían en el índice y, si no puede mostrarlos, dice por qué (documento con errores o fallo de la herramienta) en vez de «no tiene encabezados». Corrige el AppImage de Linux (Tinymist, exportar y el motor clásico no arrancaban), la vista previa que se salía de la ventana con el panel estrecho y la sincronización por palabra tras caer al motor clásico; si la vista previa usa el motor de respaldo, un aviso permite volver al rápido.
  - **Pestañas, navegación y refactorización, búsqueda en todo el proyecto y snippets (v0.12.0):** cada fichero abierto tiene su pestaña (Ctrl+W, Ctrl+Tab, arrastrar para reordenar) y conserva cambios, cursor e historial de deshacer; las pestañas se restauran al reabrir el proyecto. Con Tinymist: ir a la definición (F12 o Ctrl+clic), buscar referencias (Mayús+F12), renombrar un símbolo en todos los ficheros (F2) y acciones de código (Ctrl+.). Buscar y reemplazar en todo el proyecto (Ctrl+Mayús+F) con expresiones regulares y filtros, y deshacer de un paso. Snippets de usuario en el formato de VS Code, globales o del proyecto. Buscar (Ctrl+F) y copiar texto directamente en la vista previa. Todos los atajos documentados en la Ayuda. El documento principal se guarda en `settings/dbv-project.toml` y viaja con el proyecto (git, `.dbvt`). Corrige el autocompletado de Tinymist dentro de las llamadas (ahora con ayuda de firma), los errores subrayados en el fichero equivocado y el salto de página al cambiar el zoom; el AppImage admite actualizaciones incrementales (`.zsync`).
  - **Explorador de archivos, referencias que se actualizan solas, enlaces en la vista previa e historial local (v0.11.0):** el panel Archivos permite crear, renombrar (F2), duplicar, eliminar a la papelera y arrastrar ficheros y carpetas; al mover o renombrar, los `#include`, `image()`, `bibliography()`… de todo el proyecto se reescriben con el analizador de Typst, con «Ver cambios» y «Deshacer». «Nuevo capítulo…» crea el fichero y lo enlaza en el documento principal. Los enlaces de la vista previa funcionan (web al navegador; índice, referencias, citas y notas a su destino) y cada guardado deja una copia local que se puede comparar y restaurar. Corrige además el aviso de cambio externo que saltaba sin parar con el guardado automático.
  - **Guardado automático opcional, punto de modificado y cierre de ventana siempre protegido (v0.10.0):** se guarda solo tras una pausa de escritura o al perder el foco, sin sobrescribir nunca un cambio externo; el texto "sin guardar" pasa a ser un punto discreto junto al nombre del documento. Además: resaltado de sintaxis para `.bib`, ficheros ocultos fuera del árbol por defecto, números de línea optativos, botón de refresco siempre visible y ruta corta y desambiguada en la barra del documento — siete mejoras nacidas de que un amigo del usuario probó la v0.9.0 y mandó su lista de "cosas a arreglar".
  - **Motor de vista previa rápido (v0.9.0):** Typst como librería dentro de la aplicación — cada edición de un libro de 224 páginas tarda ≈0,5 s en vez de ≈4,6 s — con sincronización exacta palabra a palabra en los dos sentidos (doble clic o botón derecho en el render; Ctrl+Alt+P desde el editor), diagnósticos subrayados en el editor, menús contextuales y edición de ficheros de código (`.cpp`, `.java`, `.py` y ~40 tipos más). El motor clásico es el respaldo automático.
  - Rendimiento con documentos grandes: la vista previa suelta las páginas que quedan lejos (un libro de 220 páginas ya no crece hasta ocupar varios GB), la pausa de escritura se adapta a lo que tarda en compilar, y un `.typ` suelto en una carpeta enorme (Descargas, Escritorio) abre en segundos en vez de casi un minuto.
  - Documento principal elegible: etiqueta **principal** en el árbol de ficheros y menú contextual (botón derecho) o menú Archivo para marcar cuál compila la vista previa — imprescindible en proyectos sin `main.typ`. Se recuerda por proyecto y no escribe nada en tu carpeta.
  - Tinymist bajo demanda y desactivable desde su insignia: arranca solo con documentos pequeños y espera a que lo actives con los grandes.
  - Instalación por Homebrew en macOS y Linux (`brew tap davidbuenov/dbv-typst-editor && brew install --cask dbv-typst-editor`), con el comando de consola `typs` para abrir un documento o una carpeta.
  - Editor visual e interactivo de ecuaciones matemáticas, con vista previa REAL compilada por Typst en cada pausa, y "Pegar LaTeX" vía el paquete MiTeX.
  - Cinco asistentes de diagramación más: flujogramas con decisiones, diagramas de secuencia (Chronos), diagramas de Gantt con fechas reales (Gantty), tableros Kanban (Kantan) y render de grafos DOT/Graphviz (Diagraph) — cada uno accesible desde el menú Herramientas, con botón de ayuda contextual y enlace a la documentación original del paquete.
  - Editor WYSIWYG de diagramas: nodos, flechas con dirección/trazo/etiqueta, colores, zoom y arrastrar y soltar — traduce a código `cetz.canvas` legible y se puede reabrir para seguir editando.
  - Zoom contextual con teclado y rueda del ratón: ajusta el tamaño de fuente del editor o el zoom de la vista previa según dónde esté el foco.
  - Integración con Git: estado, commit, push, pull y clonar por URL desde la cabecera, con comparador de diferencias y resolución visual de conflictos de fusión.
  - Universe Browser completo: buscador sobre el catálogo real de Typst Universe (~4.700 paquetes y plantillas), no solo una lista curada, con distinción automática entre paquete y plantilla.
  - Sincronización bidireccional editor ↔ vista previa (doble clic en render para saltar al código fuente y botón chincheta para llevar la vista previa al cursor).
  - Compilación del documento completo (`main.typ`) con conservación de referencias cruzadas y capítulos, más control de refresco automático o manual.
  - Bibliografía visual con `hayagriva`: autocompletado de citas con título/autor/año y aviso de entradas duplicadas o incompletas.
  - Language Server oficial de Typst (tinymist) integrado: autocompletado semántico, diagnósticos en vivo y formateo con un clic.
  - Runner de Python integrado (Matplotlib, NumPy, pandas) y runner de JavaScript con `jogs` para figuras y datos dinámicos.
  - Pegar una imagen directamente desde el portapapeles, además del arrastre universal de archivos.
  - 8 plantillas académicas oficiales preconfiguradas con fuentes incrustadas.
  - Empaquetado completo en un único archivo de proyecto `.dbvt`.
  - 10 temas visuales curados, tema personalizado WCAG y terminal Typst avanzado integrado.

---

## 🚀 Descárgalo e instálalo

**No necesitas instalar Rust, Node.js, ni ninguna herramienta de programación.** El instalador trae todo lo necesario —incluido el compilador Typst— y asocia los archivos `.typ` contigo.

### 🪟 Windows

**[🛒 Consíguelo en Microsoft Store](https://apps.microsoft.com/store/detail/9PCPSVTNJMP0?cid=DevShareMCLPCB)**

Desde `v0.8.0`, Microsoft Store es el **único** canal de instalación para Windows: el paquete lo firma la propia Store (sin avisos de SmartScreen), se instala con un clic y se actualiza solo en segundo plano. Se eligió porque la Store publica las actualizaciones muy rápido y es la forma más segura de recibirlas: no depende de que cada usuario descargue y ejecute un instalador a mano.

El instalador `.exe` de GitHub Releases queda **descontinuado**. Si ya lo tenías instalado así, instala desde la Store para seguir recibiendo actualizaciones: son dos identidades de aplicación distintas, así que convivirán como dos entradas separadas en "Aplicaciones instaladas" hasta que desinstales la antigua. La instalación por `.exe` no recibirá la `v0.8.0` ni posteriores desde "Buscar actualizaciones".

*(Store ID `9PCPSVTNJMP0`. La versión que ofrece la Store es siempre la última que Microsoft ha certificado; puede ir unos días por detrás de la de GitHub. Ver [`CHANGELOG.md`](./CHANGELOG.md).)*

### 🍺 Homebrew (macOS y Linux)

```bash
brew tap davidbuenov/dbv-typst-editor
brew trust davidbuenov/dbv-typst-editor
brew install --cask dbv-typst-editor
xattr -cr "/Applications/DBV Typst Editor.app"   # solo macOS: último paso de la instalación
```

Sirve para **macOS** (Intel y Apple Silicon) y para **Linux x86_64**. En Linux necesita Homebrew 6.0.0 o posterior (la versión que admite AppImage en los casks) y FUSE 2 para ejecutar AppImages (`libfuse2` en Debian/Ubuntu). El tap ([davidbuenov/homebrew-dbv-typst-editor](https://github.com/davidbuenov/homebrew-dbv-typst-editor)) se actualiza solo en cada Release nueva y se actualiza con `brew upgrade --cask dbv-typst-editor`. `brew trust` autoriza el tap, que no es oficial, para que Homebrew pueda cargar el Cask. En macOS el `.dmg` sigue sin firma ni notarización de Apple, y el último paso (`xattr -cr`) quita la marca de cuarentena de la `.app` instalada para que Gatekeeper no la bloquee: con él se evitan casi todos los problemas al abrirla por primera vez.

**Desde la consola:** el Cask instala también el comando `typs`, para abrir la aplicación sin soltar el teclado:

```bash
typs                 # abre la aplicación
typs informe.typ     # abre un documento
typs tesis/          # abre una carpeta como proyecto
typs .               # abre la carpeta actual
```

Con la aplicación ya abierta, `typs` reutiliza la misma ventana. `brew uninstall --cask dbv-typst-editor` lo retira.

### 🐧 Linux

**[⬇️ Descarga el `.deb` o el `.AppImage` desde Releases](https://github.com/davidbuenov/dbv-typst-editor/releases)** — se generan automáticamente en cada versión vía CI.

- **`.deb` (Debian, Ubuntu, Linux Mint y derivadas):** `sudo dpkg -i "DBV Typst Editor_x.y.z_amd64.deb"` (o doble clic desde el gestor de archivos).
- **`.AppImage` (cualquier distribución):** `chmod +x "DBV Typst Editor_x.y.z_amd64.AppImage"` y ejecútalo directamente. Portátil, sin instalación.
- **Arch Linux, Omarchy y derivadas (x86_64, desde la `v0.16.0`):** descarga la receta de la Release e instálala con `makepkg` (necesita `base-devel`):
  ```bash
  curl -LO https://github.com/davidbuenov/dbv-typst-editor/releases/latest/download/dbv-typst-editor-bin.tar.gz
  tar xzf dbv-typst-editor-bin.tar.gz && cd dbv-typst-editor-bin
  makepkg -si
  ```
  El paquete no está en el AUR, así que `yay` y `paru` no lo encuentran: se instala con estos tres pasos. Empaqueta el `.deb` oficial, sin compilar nada. Convive con los paquetes `typst` y `tinymist` de Arch, aparece en el lanzador y abre los ficheros `.typ`. Para actualizar, repite los mismos pasos; para quitarla, `sudo pacman -R dbv-typst-editor-bin`. Se comprueba en un Arch limpio antes de publicarse; en un Omarchy real está sin comprobar.

> El canal de Linux no tiene comprobación de actualizaciones integrada — descarga la versión nueva desde Releases cuando quieras actualizar. Desde `v0.12.0`, el `.AppImage` lleva información de actualización: [AppImageUpdate](https://github.com/AppImageCommunity/AppImageUpdate) y las herramientas compatibles descargan solo lo que cambia entre versiones (`.zsync`).

### 🍎 macOS

**[⬇️ Descarga el `.dmg` desde Releases](https://github.com/davidbuenov/dbv-typst-editor/releases)** — build universal (Apple Silicon + Intel), generado automáticamente vía CI.

No está firmado ni notarizado (requeriría una cuenta Apple Developer de pago). macOS lo bloqueará la primera vez:

- Clic derecho sobre `DBV Typst Editor.app` → **Abrir** → confirmar en el diálogo.
- O desde la Terminal: `xattr -cr "DBV Typst Editor.app"` antes de abrirlo.

---

## 🎯 Público objetivo

- Profesores y docentes universitarios
- Investigadores y doctorandos
- Estudiantes universitarios (TFG, TFM, tesis)
- Escritores técnicos
- Cualquier persona que quiera generar PDFs profesionales con Typst sin fricción

---

## ✅ Qué puede hacer

Agrupado por lo que quieres hacer. El detalle de cada versión está en el [`CHANGELOG`](./CHANGELOG.md); la ayuda dentro de la aplicación (botón **?**) explica cada tema paso a paso.


### ✍️ Escribir
- **Editor Typst real** (CodeMirror 6): resaltado de la sintaxis de Typst 0.15 conectado a los tokens del tema, autocompletado de funciones y símbolos, plegado, multicursor, buscar y reemplazar, micro-barra inferior (`Ln/Col`), números de línea relativos y **Modo Vim opcional** (`@replit/codemirror-vim`), con una **pestaña por fichero** que conserva cambios, cursor y deshacer.
- **Barra de inserción y asistentes**: formato, encabezados, listas, tablas, figuras (también pegando una imagen del portapapeles), citas con la bibliografía real del proyecto y una galería de símbolos matemáticos.
- **Snippets** propios y por proyecto con atajos de teclado (`"key"` / `keybindings.json`), menú contextual **«Insertar snippet ›»** e importación desde VS Code y desde Sublime Text.
- Con **Tinymist** (bajo demanda): autocompletado semántico, ir a la definición, buscar referencias, renombrar símbolos y formatear.
- **Buscar y reemplazar en todo el proyecto**, con expresiones regulares, y un **explorador de archivos** que reescribe los `#include`, `image()`… al mover o renombrar, con historial local de versiones.

### 👀 Ver el resultado
- **Vista previa en proceso**: Typst como librería, ≈0,5 s por edición en un libro de 224 páginas, con sincronización exacta palabra a palabra entre el editor y la vista previa en los dos sentidos.
- Un error de sintaxis a medio escribir **no borra** la vista: se queda la última correcta y el problema sale en una banda. Panel de **Problemas**, esquema, buscar y copiar texto en la vista previa, y enlaces internos.
- **Todo sin conexión**: el compilador y la documentación de Typst viajan con la aplicación.

### 🧩 Plantillas, paquetes y fuentes
- **8 plantillas propias** (en blanco, TFG, TFM, tesis doctoral, artículo, informe, presentación y currículum), con un formulario que escribe tus datos dentro del documento.
- **Typst Universe** (~4.700 paquetes y plantillas): galería con vista previa, buscador sobre todo el catálogo e identificador libre.
- **Aplicar plantilla…** a un documento que ya tienes (por ejemplo, pasarlo al IEEE): DBV añade el `#import` y el `#show`, mueve el título, los autores y el resumen a sus parámetros y deja el resto intacto, como una propuesta que revisas.
- **Fuentes propias** en `fonts/`: se recogen al instante, viajan con el proyecto y puedes arrastrar la que falta al editor.

### 📊 Figuras y datos
- Editores visuales de **ecuaciones** (con «Pegar LaTeX»), **diagramas** de flujo con nodos y flechas (CeTZ), de **secuencia**, **Gantt**, **Kanban** y **DOT/Graphviz**, cada uno con su vista previa y su ayuda.
- **Visor de datos** CSV/TSV, y ejecución de **Python** y **JavaScript** (jogs) para figuras y datos dinámicos.

### 🤖 IA opcional: local, en la nube o con tu suscripción
- **Tú eliges dónde vive**: un modelo local (Ollama, LM Studio, llama.cpp…) sin que nada salga de tu equipo, un proveedor con tu clave de API (Anthropic, OpenAI, Gemini, OpenRouter) o tu agente instalado con tu suscripción (**Claude Code, Gemini CLI, Codex, GitHub Copilot CLI, Google Antigravity, Cursor, OpenCode**) mediante un diálogo unificado por categorías con selector `⚙️` de modelo y esfuerzo de razonamiento. Sin ninguna IA conectada, el editor funciona igual.
- **Un modelo propone y tú decides**: propone cambios en uno o varios ficheros, DBV los **compila en memoria**, y tú aceptas o rechazas cada trozo, con Deshacer.
- **Un agente te pregunta lo que tú quieras**: cinco niveles de autonomía, de «Preguntar todo» a «Total». De fábrica lee el proyecto sin preguntar, y pide permiso para modificar o ejecutar. En ningún nivel se concede sin preguntar lo que declara tocar fuera de la carpeta o un fichero con cambios sin guardar, e instalar un paquete siempre pide tu confirmación; en «Total», DBV no puede limitar lo que hace una orden una vez en marcha.
- **Puedes seguir escribiendo mientras trabaja**, ves qué está haciendo, y le **adjuntas imágenes y documentos** con 📎 o `Ctrl+V`.
- **Trabaja sobre tu proyecto**: lee los ficheros, consulta la documentación de Typst, busca plantillas y paquetes **reales** de Universe (nunca inventa un nombre ni una versión), cita solo referencias que existen en tu `.bib`, **ve las páginas renderizadas** para juzgar el formato y, con la nube, te ofrece una tipografía que falte (tú confirmas).
- Acciones en línea sobre la selección (Ctrl+Mayús+I), «Explicar y arreglar» un error y evaluación con modelos locales reales publicada con sus números: ver la [guía de IA](./docs/IA.md).

### 🔌 Servidor MCP para otros agentes (v0.14.0)
- Herramientas › **Servidor MCP…** da, lista para copiar, la configuración para que **Claude Code, Claude Desktop, Cursor, Codex…** usen el compilador exacto de DBV, vean las páginas renderizadas y consulten la documentación y Universe. El agente del panel de DBV lo recibe solo.
- **Solo lectura, sin red y confinado al proyecto**; instalar un paquete exige tu confirmación en un diálogo, y compartir el estado del editor (pestañas con texto sin guardar) es un ajuste aparte, desactivado por defecto. Detalle en la [guía de IA](./docs/IA.md#6-el-servidor-mcp-de-dbv-las-herramientas-de-dbv-para-otros-agentes).

### 📦 Proyecto y publicación
- Un proyecto de DBV es un **proyecto Typst estándar**: compila con `typst` a secas, sin ataduras ni escribir nada raro en tu carpeta. **Git** integrado (commit, push, pull, clonar y resolver conflictos).
- Exportar **PDF** y **PNG**, y empaquetar todo en un `.dbvt`.
- **Sin telemetría ni cuentas**; **10 temas curados** + tema personalizado con medidor de contraste (y 3 botones rápidos configurables en cabecera); en los 10 temas, texto a 4,5:1 y bordes de campo y foco a 3:1, los mínimos de **WCAG 2.2 AA** (comprobado con axe-core en cada pantalla el 19-12-2026; falta la prueba con lector de pantalla); interfaz ampliable del 80 al 200 %; interfaz en español e inglés y manual completo en PDF compuesto en Typst.
- **Windows** (Microsoft Store), **macOS** (`.dmg` y Homebrew) y **Linux** (AppImage, `.deb` y Homebrew).

El detalle completo de requisitos y criterios de aceptación vive en [`dbv-specs-ops/docs/SPECIFICATIONS.md`](./dbv-specs-ops/docs/SPECIFICATIONS.md).

---

## 🧰 Requisitos

- [Rust](https://www.rust-lang.org/) 1.76+ y toolchain de [Tauri v2](https://v2.tauri.app/start/prerequisites/)
- Node.js 20+ (si el frontend usa un bundler)
- [Typst](https://github.com/typst/typst) CLI oficial, vendorizado como sidecar (ver `npm run vendor:typst` más abajo) — no hace falta instalarlo aparte

---

## ⚙️ Instalación (desarrollo)

```bash
# Clona el repositorio
git clone https://github.com/davidbuenov/dbv-typst-editor.git
cd dbv-typst-editor

# Instala dependencias del frontend
npm install

# Descarga el compilador Typst oficial que viaja dentro de la app (sidecar).
# Paso OBLIGATORIO: sin él la aplicación no puede compilar documentos.
npm run vendor:typst

# (opcional) Verifica el sidecar contra el binario real: 8 comprobaciones
npm run verify:typst

# (opcional) Verifica el catálogo de plantillas: instancia cada plantilla con el
# compilador real, sustituye datos de ejemplo y comprueba que compila a PDF
npm run verify:templates

# Tests: lógica del frontend (Vitest) y backend Rust (cargo test)
npm test
```

El binario de Typst **no se versiona en el repositorio**: se descarga de la release oficial fijada en `scripts/vendor-typst.mjs`. El mismo paso se ejecuta en CI antes de empaquetar.

Requisitos adicionales: los [prerrequisitos de Tauri v2](https://v2.tauri.app/start/prerequisites/) de tu sistema operativo.

---

## ▶️ Cómo ejecutar

**Windows:**
```cmd
start.cmd
```

**macOS / Linux:**
```bash
./start.sh
```

---

## ⏹ Cómo parar

**Windows:**
```cmd
stop.cmd
```

**macOS / Linux:**
```bash
./stop.sh
```

---

## 📂 Estructura del proyecto

```
/
├── src/                          # Frontend (ESM, sin monolito)
│   ├── app/                       # Estado del espacio de trabajo, pestañas, preferencias
│   ├── editor/                     # Editor CodeMirror 6, lenguaje Typst y asistentes
│   ├── preview/                     # Vista previa en tiempo real
│   ├── ai/                           # Asistente de IA (conexiones, panel, herramientas, propuestas)
│   ├── mcp/                           # Servidor MCP: estado del editor y diálogo de configuración
│   ├── launcher/ · project-wizard/     # Lanzador, galería de plantillas y asistente de proyecto
│   ├── project-explorer/ · search/      # Árbol de ficheros y búsqueda en el proyecto
│   ├── outline/ · problems/ · history/   # Esquema, panel de Problemas e historial local
│   ├── universe/ · snippets/ · docs/      # Typst Universe, snippets y documentación de Typst
│   ├── help/ · terminal/ · data/           # Ayuda integrada, terminal y visor de datos
│   ├── services/                            # Única frontera con el backend
│   └── panels/ · ui/ · themes/ · i18n/       # Paneles, controles, temas y traducciones
├── src-tauri/                    # Backend Rust
│   └── src/                       # engine/ (compilador en proceso), typst_engine/ (sidecar),
│                                   # ai/ (IA, Universe, renderizado, fuentes), mcp.rs y mcp_bridge.rs
│                                   # (servidor MCP), commands/, project.rs, templates.rs, watcher.rs…
├── templates/local/              # Plantillas propias, como paquetes `@local`
├── docs/                         # Web del proyecto (GitHub Pages), guía de IA y manuales en PDF
├── testfiles/                    # Documento y proyecto de prueba, y evaluación de la IA
├── scripts/                      # Vendorizado y verificaciones sin dependencias
├── dbv-specs-ops/                # Documentación SDD (specs, arquitectura, memoria, changelog)
├── start.cmd / start.sh          # Scripts de arranque
├── stop.cmd / stop.sh            # Scripts de parada
└── README.md / README.en.md      # Documentación bilingüe del proyecto
```

---

## 🧪 Probar la aplicación

Si acabas de arrancarla y quieres algo que abrir, hay dos ficheros de prueba en [`testfiles/`](./testfiles/):

| Qué | Cómo abrirlo | Qué comprueba |
| --- | --- | --- |
| `testfiles/demo-suelto.typ` | **Abrir documento .typ** | Un `.typ` suelto como proyecto de un solo fichero: edición, vista previa en vivo, banda de error y exportación |
| `testfiles/demo-proyecto/` | **Abrir carpeta de proyecto** | Proyecto multi-fichero real: explorador, capítulos con `#include`, imagen desde `images/`, bibliografía y referencias cruzadas |

`demo-proyecto` **no trae manifiesto DBV a propósito**: se comporta como un repositorio clonado o un proyecto Typst hecho a mano, así que la cabecera debe etiquetarlo como *proyecto externo* y la aplicación no debe escribir nada en su carpeta (RF-02b).

Cada fichero lleva dentro una lista de lo que conviene probar con él. La otra vía, si prefieres empezar de cero, es el propio lanzador: **Proyecto en blanco** → elegir carpeta → *Crear proyecto*.

---

## 📦 Empaquetado y publicación

```bash
# Instalador de la plataforma actual (Windows: NSIS de ~18 MB)
npm run build

# Solo Windows: variante con el instalador de WebView2 embebido (~268 MB), para
# equipos sin WebView2 y sin conexión — aulas aisladas, por ejemplo
npm run build:win:offline

# Solo Windows: genera el .msix para Microsoft Store (el único canal de Windows
# desde v0.8.0). No necesita ninguna clave de firma propia: la Store re-firma el
# paquete con la suya al recibirlo
npm run tauri:windows:build
```

Pasos del build de Windows para la Store: [`dbv-specs-ops/docs/WINDOWS_RELEASE.md`](./dbv-specs-ops/docs/WINDOWS_RELEASE.md).

| Plataforma | Quién compila | Release |
| --- | --- | --- |
| **Windows** | El mantenedor, en local (`npm run tauri:windows:build`); no requiere clave de firma | Solo Microsoft Store: el `.msixbundle` se sube a Partner Center. Ya no se sube ningún `.exe` a la Release |
| **Linux** | GitHub Actions (`release-linux.yml`) al empujar un tag `vX.Y.Z` | Adjunta AppImage y `.deb` al borrador automáticamente |
| **macOS** | GitHub Actions (`release-macos.yml`), build universal | Adjunta `.dmg` al borrador automáticamente |

El workflow vendoriza el compilador Typst antes de empaquetar y **falla de forma explícita si falta**: un instalador sin compilador dentro no serviría de nada. Cada push ejecuta además el workflow `ci.yml` con los tests, el build del frontend y las dos verificaciones contra el compilador real.

Preparación para Microsoft Store documentada en [`dbv-specs-ops/docs/MICROSOFT_STORE.md`](./dbv-specs-ops/docs/MICROSOFT_STORE.md).

---

## 📋 Changelog

`v0.16.0` y el historial completo desde la `v0.1.0` viven en [`CHANGELOG.md`](./CHANGELOG.md) (los niveles de autonomía de los agentes, escribir a la IA mientras trabaja, fuente y ligaduras del editor, de documento suelto a carpeta, accesibilidad y Arch Linux; y antes: exportación a PDF sin anclas, plantillas en inglés, «Mostrar en el explorador» que selecciona y menús en la barra de macOS; y antes: contraste oscuro + 10 temas WCAG, Modo Vim opcional, latencia cero en refresco manual, atajos y menú contextual para snippets, apilamiento de paneles y navegación por teclado, interfaz tripartita de IA con Google Antigravity y manual bilingüe en PDF compuesto en Typst).

El changelog se mantiene en los dos idiomas: [Español](./CHANGELOG.md) · [English](./CHANGELOG.en.md).

---

## 📚 Referencias

- **Voynov, A., Corbi, A., López-Oliver, P., & Gil, D. (2026).** [*Typst: A Modern Typesetting Engine for Science*](https://doi.org/10.9781/ijimai.2026.2269). *International Journal of Interactive Multimedia and Artificial Intelligence, 9*(7), 107–120. Revisión sistemática del ecosistema Typst (motor, lenguaje, paquetes de Typst Universe, adopción) con estudios de caso en Física, Matemáticas e Informática. La Sección XI ("Application of Typst for Computer Science") cataloga paquetes de diagramación — Fletcher/Matofletcher (diagramas de flujo), CeTZ (árboles, gráficos), Diagraph (DOT/Graphviz vía Wasm), Pintora/Pintorita (diagramas de actividad, clases, ER), Chronos (diagramas de secuencia), Gantty/Timeliney (Gantt) y Kantan (tableros Kanban) — que sirven de mapa de referencia para valorar futuras integraciones en el editor. Uno de sus autores, **Alberto Corbi**, es colaborador de este proyecto (ver la sección de Autor y Créditos más abajo).

---

## ☕ ¿Te ha ahorrado horas de trabajo?

Esta aplicación es y seguirá siendo **100 % gratuita y de código abierto**. Si te ha resultado útil, ayudas muchísimo dejando una **⭐ estrella en GitHub** o compartiéndola con alguien a quien le venga bien.

Y si sientes que has encontrado el editor de Typst de tu vida, te está ahorrando muchas horas de trabajo, estás deseando agradecérselo al programador… y no puedes evitar pulsarlo 😄:

[![Donar con PayPal](https://img.shields.io/badge/Donar-PayPal-00457C?style=flat&logo=paypal&logoColor=white)](https://www.paypal.com/donate?hosted_button_id=J5DXQN5VCBTVE)

---

## 📄 Licencia

MIT — ver [LICENSE](./LICENSE) para más detalles.

Copyright (c) 2026 David Bueno Vallejo

---

## 🙏 Agradecimientos

Esta aplicación no existiría sin el trabajo de un buen número de proyectos de código abierto. Gracias a sus autores y mantenedores:

### Comunidad y feedback (v0.16.0)

- **Prof. Schulz** (Issue [#6](https://github.com/davidbuenov/dbv-typst-editor/issues/6)) — avisó de que el editor mostraba `<=` como «≤», también dentro de bloques de código de otros lenguajes: ligaduras desactivadas de fábrica y fuente del editor a elegir (RF-130).
- **Alberto Corbi** — pidió poder instalar la aplicación en Omarchy: receta para Arch Linux (RF-138).

### Comunidad y feedback (v0.15.1)

- **Eduardo Martos Naya** — encontró que exportar a PDF fallaba con errores `<dbv-sync>` en un proyecto de transparencias que `typst compile` sí exportaba, y lo contó con la captura que permitió reproducirlo: corregido en RF-129 (la exportación ya no usa las anclas de sincronización).
- **[@minhtanz1](https://github.com/minhtanz1)** (Issue [#5](https://github.com/davidbuenov/dbv-typst-editor/issues/5)) — avisó de que la plantilla «Artículo académico» salía en español con la app en inglés y de que «Mostrar en el explorador» no seleccionaba el fichero en Windows: plantillas genéricas en inglés (RF-126) y Explorer con `/select` correcto (RF-127).

### Comunidad y feedback (v0.15.0)

- **[@rgranc](https://github.com/rgranc)** (Issues [#3](https://github.com/davidbuenov/dbv-typst-editor/issues/3) y [#4](https://github.com/davidbuenov/dbv-typst-editor/issues/4)) — propuestas detalladas sobre apilamiento al frente de ventanas flotantes, exclusividad de menús de cabecera, atajos de teclado en snippets y flujo de exportación/gestión de archivos.
- **Víctor Buendía** (Fediscience) — pruebas reales y sugerencias que impulsaron la eliminación de latencia al teclear en refresco manual, el Modo Vim opcional, la mejora del contraste sintáctico en modo oscuro y la galería ampliada de temas y colores.

### Motor y lenguaje

- [Typst](https://typst.app) — el motor de composición tipográfica sobre el que se construye toda la aplicación (binario vendorizado como sidecar de compilación y, desde la v0.9.0, sus crates `typst`, `typst-ide`, `typst-layout`, `typst-svg` y `typst-kit` enlazados en la aplicación para el motor de vista previa en proceso; licencia Apache-2.0).
- [Hilbert Editor](https://github.com/aburousan/hilbert-editor) (MIT) — el estudio de su sincronización clic→fuente con el `Span` de cada glifo inspiró el mapa render↔fuente de la v0.9.0; la implementación es propia.
- [Tinymist](https://github.com/Myriad-Dreamin/tinymist) — Language Server oficial de Typst, vendorizado para autocompletado semántico, diagnósticos en vivo y formateo.

### Paquetes de Typst Universe usados por los asistentes visuales de la aplicación

- [cetz](https://typst.app/universe/package/cetz) — motor de dibujo detrás del editor WYSIWYG de diagramas.
- [MiTeX](https://typst.app/universe/package/mitex) — conversión de LaTeX pegado en el editor visual de ecuaciones.
- [Chronos](https://typst.app/universe/package/chronos) — diagramas de secuencia.
- [Gantty](https://typst.app/universe/package/gantty) — diagramas de Gantt con fechas reales.
- [Kantan](https://typst.app/universe/package/kantan) — tableros Kanban.
- [Diagraph](https://typst.app/universe/package/diagraph) — render de grafos DOT/Graphviz vía un plugin Wasm.
- [jogs](https://typst.app/universe/package/jogs) — runtime JavaScript embebido (QuickJS) para figuras y datos dinámicos.

### Piezas centrales de la aplicación

- [Tauri](https://tauri.app) — el framework de escritorio (Rust + WebView nativo) sobre el que corre toda la aplicación, junto con sus plugins `shell`, `dialog`, `updater`, `process` y `single-instance`.
- [CodeMirror 6](https://codemirror.net), [codemirror-lang-typst](https://github.com/kxxt/codemirror-lang-typst) y [@replit/codemirror-vim](https://github.com/replit/codemirror-vim) — el editor de código, su resaltado de sintaxis Typst y el modo Vim opcional cargado bajo demanda.
- [Hayagriva](https://github.com/typst/hayagriva) — el mismo motor de bibliografía BibTeX/Hayagriva que usa el propio compilador Typst para `#bibliography()`.
- [Vite](https://vite.dev) — empaquetado y servidor de desarrollo del frontend.
- [jsonc-parser](https://github.com/microsoft/node-jsonc-parser) — lectura y edición de los ficheros de snippets en el formato de VS Code, conservando los comentarios.
- Crates de Rust: [serde](https://serde.rs)/serde_json, [tokio](https://tokio.rs), [notify](https://github.com/notify-rs/notify), [toml](https://github.com/toml-rs/toml), [tempfile](https://github.com/Stebalien/tempfile), [zip](https://github.com/zip-rs/zip2), [dunce](https://gitlab.com/kornelski/dunce), [base64](https://github.com/marshallpierce/rust-base64), [toml_edit](https://github.com/toml-rs/toml), [regex](https://github.com/rust-lang/regex), [walkdir](https://github.com/BurntSushi/walkdir), [ureq](https://github.com/algesten/ureq), [tar](https://github.com/alexcrichton/tar-rs), [flate2](https://github.com/rust-lang/flate2-rs), [rmcp](https://github.com/modelcontextprotocol/rust-sdk), [keyring](https://github.com/hwchen/keyring-rs), [trash](https://github.com/Byron/trash-rs), [dirs](https://github.com/dirs-dev/dirs-rs), [getrandom](https://github.com/rust-random/getrandom) y [sys-locale](https://github.com/1Password/sys-locale) (macOS).

Gracias también a los mantenedores de todos los paquetes curados en el Universe Browser de la aplicación (ver [`src/universe/curatedCatalog.js`](./src/universe/curatedCatalog.js)) — plantillas de IEEE/ACM/Springer, `fletcher`, `touying`, `quick-maths`, `physica`, `codly`, `zebraw`, `showybox`, `tablem`, `subpar`, `lovelace`, `glossarium`, `unify`, `wordometer` y el resto — por su trabajo, aunque no todos quepan uno a uno en esta lista.

### Publicación en Microsoft Store

- [tauri-windows-bundle](https://github.com/Choochmeque/tauri-windows-bundle), de **Vladimir Pankratov** — la herramienta que genera el paquete `.msix` con el que esta aplicación está publicada en Microsoft Store; sin ella, la vía oficial de Tauri para la Store exigiría un certificado Authenticode de pago.

---

## ✍️ Autor y Créditos

### 👤 David Bueno Vallejo

> Idea original, arquitectura, dirección del proyecto y desarrollo.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-davidbueno-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/davidbueno/)
[![Website](https://img.shields.io/badge/Web-davidbuenov.com-6366f1?logo=googlechrome&logoColor=white)](https://davidbuenov.com)
[![GitHub](https://img.shields.io/badge/GitHub-davidbuenov-181717?logo=github&logoColor=white)](https://github.com/davidbuenov)

### 👥 Colaboradores

- **Juan Falgueras Cano**
- **Alberto Corbi**

### 🤖 Construido con IA

| Herramienta | Rol |
| --- | --- |
| **[Gemini](https://deepmind.google/technologies/gemini/)** · *Google DeepMind* | Desarrollo y pair programming: frontend, sincronización bidireccional editor ↔ vista previa, interfaz/UX, integración de comandos y optimizaciones. |
| **[Claude Code](https://claude.com/claude-code)** · *Anthropic* | Desarrollo y pair programming: arquitectura Rust/Tauri v2, motor de compilación Typst y renderizado SVG/PNG/PDF, testing y ciclo de vida de la aplicación. |
| **[Microsoft Copilot](https://copilot.microsoft.com/)** · *Microsoft* | Planificación inicial, estructuración y definición de requerimientos del proyecto. |

> 🛠️ Desarrollado con el framework **[dbv-specs-ops](https://github.com/davidbuenov/dbv-specs-ops)** — Spec-Driven Development, libre y gratuito.
