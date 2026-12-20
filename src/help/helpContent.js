// =============================================================================
// DBV Typst Editor — Contenido de la ayuda (ES / EN)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// El contenido vive aquí como DATO, no como marcado: `help.js` es una capa de
// render fina, igual que `toolbar.js` lo es sobre `toolbarActions.js`. Así la
// ayuda se puede revisar y traducir leyendo un único fichero, y añadir una
// sección no obliga a tocar nada más.
//
// No va en `i18n/i18n.js` a propósito: aquel diccionario es de etiquetas
// cortas de interfaz (una línea por clave) y meter aquí párrafos enteros lo
// haría ilegible para las dos cosas.
//
// Cada sección: `title` y `blocks`. Un bloque es un párrafo (string), una
// lista (`{ list: [...] }`), una tabla de atajos (`{ shortcuts: [[a, b]] }`)
// o la tabla completa de atajos generada desde el registro único
// (`{ shortcutRegistry: true }`, RF-80): los atajos no se escriben a mano aquí.


/** @typedef {{es: string, en: string}} Bilingue */

export const HELP_SECTIONS = [
  {
    id: 'inicio',
    title: { es: 'Empezar un documento', en: 'Starting a document' },
    blocks: [
      {
        es: 'La aplicación no se abre con un documento en blanco: se abre con un lanzador donde eliges qué quieres hacer. Puedes crear un proyecto desde una plantilla, abrir una carpeta que ya exista, abrir un fichero .typ suelto o importar un proyecto empaquetado (.dbvt).',
        en: 'The app does not open on a blank document: it opens on a launcher where you choose what you want to do. You can create a project from a template, open an existing folder, open a single .typ file, or import a packaged project (.dbvt).',
      },
      {
        list: {
          es: [
            'Plantillas incluidas: proyecto en blanco, TFG, TFM, tesis doctoral, artículo académico, informe técnico, presentación y currículum. Las cinco genéricas (en blanco, artículo, informe técnico, presentación y currículum) salen en el idioma de la aplicación: con la interfaz en inglés, el proyecto nuevo trae textos, ficheros, etiquetas del formulario e idioma del documento en inglés. TFG, TFM y tesis doctoral son solo en español.',
            'Al elegir una plantilla se abre un formulario (título, autor, institución, tutor, curso...) y esos datos se escriben ya dentro del documento: no hay que buscarlos luego en el código.',
            'Los proyectos recientes aparecen en el lanzador para volver a ellos de un clic; al pasar el ratón por encima puedes eliminar de la lista con una cruz los que ya no necesites.',
          ],
          en: [
            'Bundled templates: blank project, bachelor thesis, master thesis, doctoral thesis, academic paper, technical report, presentation and CV. The five generic ones (blank, paper, technical report, presentation and CV) follow the app language: with the interface in English, the new project comes with English texts, file names, form labels and document language. The bachelor, master and doctoral theses are Spanish only.',
            'Choosing a template opens a form (title, author, institution, supervisor, academic year...) and those values are written into the document itself: no need to hunt for them in the code later.',
            'Recent projects are listed in the launcher so you can reopen them with one click; hovering over an entry lets you remove it with a cross if no longer needed.',
          ],
        },
      },
      {
        es: 'Un proyecto creado aquí es un proyecto Typst normal y corriente: compila con el compilador oficial sin necesidad de esta aplicación. No hay ataduras.',
        en: 'A project created here is an ordinary Typst project: it compiles with the official compiler without this application. There is no lock-in.',
      },
      {
        docLink: {
          url: 'https://davidbuenov.github.io/dbv-typst-editor/manual/manual-es.pdf',
          urlEn: 'https://davidbuenov.github.io/dbv-typst-editor/manual/manual-en.pdf',
          label: { es: 'Manual de usuario completo (PDF)', en: 'Complete user manual (PDF)' },
        },
      },
    ],
  },
  {
    id: 'paneles',
    title: { es: 'Los cuatro paneles', en: 'The four panels' },
    blocks: [
      {
        es: 'La ventana tiene cuatro paneles y cada uno se enciende o se apaga por su cuenta con los botones P / E / V / IA de la cabecera. P, E y V se reparten siempre todo el ancho que dejen libre los demás; el panel de IA se abre a la derecha con su propio ancho.',
        en: 'The window has four panels, and each one toggles independently with the P / E / V / AI buttons in the header. P, E and V always share whatever width the others leave free; the AI panel opens on the right with its own width.',
      },
      {
        list: {
          es: [
            'P — Proyecto: el panel lateral, con cuatro pestañas: Archivos (el árbol del proyecto), Esquema (los encabezados del documento), Buscar (en todo el proyecto) y Problemas (errores y avisos del compilador).',
            'E — Editor: el documento con sus pestañas y su barra de herramientas.',
            'V — Vista previa: el documento compuesto, página a página.',
            'IA — Asistente: la conversación con la IA, a la derecha. El botón solo aparece cuando hay un proyecto abierto y una IA conectada (ver «Asistente de IA»).',
            'Las divisiones entre paneles se arrastran con el ratón; doble clic sobre una devuelve el reparto por defecto.',
            'Ventanas y menús flotantes: cuando abres varios popups a la vez (Git, Buscar en vista previa, Universe, Documentación, Símbolos…), el que acabas de abrir o pulsar pasa delante automáticamente. Los menús Archivo, Herramientas y Preferencias alternan entre sí con un solo clic y se recorren con teclado (↑, ↓, Inicio, Fin, Escape); el panel de Git se cierra también haciendo clic fuera.',
            'La combinación elegida se recuerda al cerrar la aplicación.',
          ],
          en: [
            'P — Project: the side panel, with four tabs: Files (the project tree), Outline (the document headings), Search (across the project) and Problems (the compiler’s errors and warnings).',
            'E — Editor: the document with its tabs and its toolbar.',
            'V — Preview: the typeset document, page by page.',
            'AI — Assistant: the conversation with the AI, on the right. The button only appears when a project is open and an AI is connected (see "AI assistant").',
            'The dividers between panels can be dragged; double-clicking one restores the default split.',
            'Floating panels and menus: when several popups are open at once (Git, Preview search, Universe, Docs, Symbols…), clicking or focusing one brings it to the front automatically. The File, Tools and Preferences menus switch directly in one click and support keyboard navigation (↑, ↓, Home, End, Escape); the Git popover also closes on outside clicks.',
            'Your chosen combination is remembered when you close the app.',
          ],
        },
      },
    ],
  },
  {
    id: 'menus',
    title: { es: 'Menús: Archivo, Herramientas y Preferencias', en: 'Menus: File, Tools and Preferences' },
    blocks: [
      {
        es: 'Los tres menús de la cabecera agrupan todas las operaciones del espacio de trabajo. Cambian entre sí con un clic y admiten navegación por teclado (↑, ↓, Inicio, Fin y Escape). En macOS no están en la ventana: salen en la barra de menús del sistema, arriba del todo, con sus atajos (⌘N, ⌘O, ⌘S, ⌘W…), y «Ajustes… ⌘,» del menú de la aplicación despliega Preferencias.',
        en: 'The three header menus group every workspace command. They switch between each other in one click and support full keyboard navigation (↑, ↓, Home, End, and Escape). On macOS they are not in the window: they live in the system menu bar at the top of the screen, with their shortcuts (⌘N, ⌘O, ⌘S, ⌘W…), and "Settings… ⌘," in the app menu pops up Preferences.',
      },
      {
        list: {
          es: [
            'Archivo (17 acciones): Nuevo proyecto en blanco, Nuevo documento… (plantillas locales y Typst Universe), Guardar, Guardar como…, Exportar PDF…, Exportar PNG…, Fijar como documento principal (guarda el raíz en settings/dbv-project.toml), Añadir capítulo…, Abrir carpeta de proyecto…, Abrir documento .typ…, Abrir la carpeta de este documento, Importar proyecto (.dbvt)…, Exportar proyecto (.dbvt)…, Mostrar en el Explorador / Finder, Cerrar pestaña (Ctrl+W, ⌘W en Mac), Cerrar proyecto y Salir (Ctrl+Q; en Mac está en el menú de la aplicación, ⌘Q).',
            'Herramientas (17 acciones): Conectar una IA…, Aplicar plantilla…, Servidor MCP…, Terminal de Typst…, Ejecutar script Python…, Editor de diagramas…, Editor de ecuaciones…, Diagrama de secuencia…, Diagrama de Gantt…, Tablero Kanban…, Visor de datos (CSV/TSV)…, DOT / Graphviz…, Editar snippets globales…, Importar snippets de Sublime…, Editar snippets del proyecto…, Insertar script JS (jogs)… y Clonar repositorio Git….',
            'Preferencias (17 acciones): Mostrar ficheros ocultos, Números de línea, Números de línea relativos, Modo Vim, Guardado automático, Mostrar ruta completa, Preguntar antes de actualizar referencias, Abrir los proyectos conocidos como carpeta, Historial local de versiones, Compartir el estado del editor con agentes MCP, Ligaduras de programación, Fuente del editor…, Ampliar la interfaz, Reducir la interfaz, Tamaño normal de la interfaz, Temas y colores… y Vaciar historial local….',
          ],
          en: [
            'File (17 actions): New blank project, New document… (local and Typst Universe templates), Save, Save as…, Export PDF…, Export PNG…, Set as main document (persists entrypoint in settings/dbv-project.toml), Add chapter…, Open project folder…, Open .typ document…, Open this document’s folder, Import project (.dbvt)…, Export project (.dbvt)…, Reveal in Explorer / Finder, Close tab (Ctrl+W, ⌘W on Mac), Close project and Quit (Ctrl+Q; on Mac it is in the app menu, ⌘Q).',
            'Tools (17 actions): Connect an AI…, Apply template…, MCP server…, Typst terminal…, Run Python script…, Diagram editor…, Equation editor…, Sequence diagram…, Gantt chart…, Kanban board…, Data viewer (CSV/TSV)…, DOT / Graphviz…, Edit global snippets…, Import Sublime snippets…, Edit project snippets…, Insert JS script (jogs)… and Clone Git repository….',
            'Preferences (17 actions): Show hidden files, Line numbers, Relative line numbers, Vim mode, Auto-save, Show full path, Ask before updating references, Open known projects as a folder, Local version history, Share editor state with MCP agents, Programming ligatures, Editor font…, Make the interface larger, Make the interface smaller, Normal interface size, Themes & colors… and Clear local history….',
          ],
        },
      },
    ],
  },
  {
    id: 'editor',
    title: { es: 'Escribir: la barra de herramientas', en: 'Writing: the toolbar' },
    blocks: [
      {
        es: 'La barra sobre el editor inserta el marcado por ti, para que no tengas que aprenderte la sintaxis de Typst si no quieres. Funciona con texto seleccionado (lo envuelve) y sin seleccionar (deja el cursor en su sitio).',
        en: 'The toolbar above the editor inserts markup for you, so you do not have to learn Typst syntax unless you want to. It works with text selected (wrapping it) and without selection (leaving the cursor in place).',
      },
      {
        list: {
          es: [
            'Formato: negrita, cursiva, tachado, código, superíndice y subíndice. Pulsar dos veces quita el marcado en vez de anidarlo.',
            'Estructura: encabezados H1/H2/H3 y tres tipos de lista. Cambiar de una a otra en la misma línea sustituye el marcador, no lo apila.',
            'Sensibilidad al contexto: dentro de una ecuación ($...$) los botones de formato de texto se atenúan y el grupo de Typst pasa al frente.',
            'Buscar y reemplazar: el botón ⌕ abre el panel de búsqueda (también con Ctrl/Cmd + F), con reemplazo uno a uno o de todas las coincidencias a la vez.',
            'Referencias con @: al escribir @ dentro del documento aparece un listado con las figuras, tablas, ecuaciones y secciones ya etiquetadas del proyecto, filtrable mientras sigues escribiendo.',
            'Barra inferior de estado y números relativos: al pie del editor ves siempre la línea y columna actuales («Lín. X, Col. Y») más los caracteres seleccionados («(N sel.)»). Desde Preferencias puedes activar «Números de línea relativos» para medir distancias al cursor al instante.',
            'Modo Vim opcional (Preferencias › Modo Vim, desactivado por defecto): carga la edición modal de Vim sin ralentizar el arranque si no lo usas. Enseña en la barra inferior el modo activo (NORMAL, INSERT, VISUAL, V-LINE, V-BLOCK o REPLACE), guarda con :w y coordina Escape para salir de Inserción o Visual sin cerrar los paneles flotantes abiertos.',
          ],
          en: [
            'Formatting: bold, italic, strikethrough, code, superscript and subscript. Pressing twice removes the markup instead of nesting it.',
            'Structure: H1/H2/H3 headings and three list types. Switching between them on the same line replaces the marker instead of stacking it.',
            'Context aware: inside an equation ($...$) the text-formatting buttons dim and the Typst group moves to the front.',
            'Find and replace: the ⌕ button opens the search panel (also with Ctrl/Cmd + F), with one-at-a-time or replace-all.',
            'References with @: typing @ anywhere in the document brings up a list of the project’s already-labelled figures, tables, equations and sections, filterable as you keep typing.',
            'Bottom status bar and relative line numbers: the editor footer always shows the live cursor line and column ("Ln X, Col Y") plus selection length ("(N sel.)"). Enable Preferences › "Relative line numbers" to show distances relative to the cursor line.',
            'Optional Vim mode (Preferences › Vim mode, off by default): loads modal Vim editing on demand with zero startup cost when off. Displays the active mode badge in the status bar (NORMAL, INSERT, VISUAL, V-LINE, V-BLOCK or REPLACE), maps :w to save, and coordinates Escape so leaving Insert/Visual never closes open floating panels.',
          ],
        },
      },
      {
        es: 'Todos los atajos de teclado, también los que trae el editor y casi nadie descubre (mover y duplicar líneas, multicursor, plegar, ir a una línea…), están en la sección «Atajos de teclado».',
        en: 'Every keyboard shortcut, including the ones the editor comes with and hardly anyone discovers (moving and duplicating lines, multiple cursors, folding, going to a line…), is in the "Keyboard shortcuts" section.',
      },
    ],
  },
  {
    id: 'atajos',
    title: { es: 'Atajos de teclado', en: 'Keyboard shortcuts' },
    blocks: [
      {
        es: 'Todos los atajos de la aplicación, agrupados por dónde actúan. Se muestran las combinaciones del sistema en el que estás: en macOS, con sus símbolos (⌘ Cmd, ⌥ Opción, ⇧ Mayús, ⌃ Control).',
        en: 'Every shortcut in the app, grouped by where it acts. The combinations shown are those of the system you are on: on macOS, with its symbols (⌘ Cmd, ⌥ Option, ⇧ Shift, ⌃ Control).',
      },
      { shortcutRegistry: true },
    ],
  },
  {
    id: 'explorador',
    title: { es: 'Archivos, capítulos y enlaces', en: 'Files, chapters and links' },
    blocks: [
      {
        es: 'El panel Archivos es un explorador completo: todo lo que antes obligaba a salir al explorador del sistema se hace desde aquí.',
        en: 'The Files panel is a full file explorer: everything that used to require the system file manager can be done from here.',
      },
      {
        list: {
          es: [
            'Crear: al pasar el ratón por el panel aparecen «Nuevo fichero», «Nueva carpeta» y «Refrescar»; actúan en la carpeta seleccionada. El botón derecho sobre una carpeta ofrece lo mismo dentro de ella.',
            'Mover: arrastra uno o varios elementos sobre otra carpeta. También puedes soltar ficheros desde el explorador del sistema sobre una carpeta del árbol para copiarlos allí.',
            'Referencias: al mover o renombrar, las rutas de #include, #import, image(), bibliography() y demás se actualizan solas en todo el proyecto. Un aviso permite ver los cambios o deshacerlo todo. Las rutas construidas o guardadas en variables no se pueden seguir: si alguna queda rota, el compilador la marca.',
            'Nuevo capítulo… (menú Archivo o botón derecho sobre una carpeta): crea el fichero con su encabezado y añade su #include al documento principal.',
            'Eliminar envía a la papelera del sistema, después de confirmar.',
            'Enlaces de la vista previa: un clic en un enlace externo lo abre en el navegador; en uno interno (índice, @referencia, cita, nota) lleva a su destino. El doble clic sigue llevando al código.',
            'Historial local…: botón derecho sobre un fichero o en el editor. Cada guardado deja una copia fuera del proyecto; se puede comparar con la actual y restaurar.',
          ],
          en: [
            'Create: hovering over the panel reveals "New file", "New folder" and "Refresh"; they act on the selected folder. Right-clicking a folder offers the same inside it.',
            'Move: drag one or more items onto another folder. You can also drop files from the system file manager onto a folder in the tree to copy them there.',
            'References: when moving or renaming, the paths in #include, #import, image(), bibliography() and the rest are updated across the whole project. A notice lets you view the changes or undo everything. Paths that are built or stored in variables cannot be followed: if one breaks, the compiler flags it.',
            'New chapter… (File menu or right-click on a folder): creates the file with its heading and adds its #include to the main document.',
            'Delete moves items to the system trash, after confirming.',
            'Preview links: clicking an external link opens it in the browser; an internal one (outline, @reference, citation, footnote) takes you to its target. Double-click still jumps to the source.',
            'Local history…: right-click a file or inside the editor. Every save leaves a copy outside the project; you can compare it with the current one and restore it.',
          ],
        },
      },
      {
        es: 'De documento suelto a carpeta: si abres un .typ suelto que pertenece a una carpeta, la cabecera enseña «Abrir su carpeta: …» (también en Archivo › «Abrir la carpeta de este documento»). Abre el proyecto al que pertenece y conserva el cursor, los cambios sin guardar y Deshacer; si la IA estaba contestando, su respuesta se detiene. El doble clic en un .typ de un proyecto con settings/dbv-project.toml, o de una carpeta que ya hayas abierto, abre directamente la carpeta con ese fichero delante. Se apaga en Preferencias › «Abrir los proyectos conocidos como carpeta».',
        en: 'From a single document to its folder: if you open a single .typ that belongs to a folder, the header shows "Open its folder: …" (also in File › "Open this document’s folder"). It opens the project the document belongs to and keeps the cursor, the unsaved changes and Undo; if the AI was replying, its reply is stopped. Double-clicking a .typ from a project with settings/dbv-project.toml, or from a folder you have opened before, opens the folder directly with that file in front. Turn this off in Preferences › "Open known projects as a folder".',
      },
      {
        es: 'Los atajos del árbol (F2 para renombrar, Supr para eliminar, Ctrl/Cmd + clic y Mayús + clic para seleccionar) están en «Atajos de teclado».',
        en: 'The tree shortcuts (F2 to rename, Delete to remove, Ctrl/Cmd + click and Shift + click to select) are in "Keyboard shortcuts".',
      },
    ],
  },
  {
    id: 'pestanas',
    title: { es: 'Pestañas y documento principal', en: 'Tabs and main document' },
    blocks: [
      {
        es: 'Cada fichero se abre en su pestaña, encima del editor. Cambiar de pestaña conserva los cambios sin guardar, el cursor, el historial de deshacer y la posición de cada fichero, así que ya no hay que guardar para mirar otro capítulo.',
        en: 'Each file opens in its own tab, above the editor. Switching tabs keeps each file\'s unsaved changes, cursor, undo history and scroll position, so you no longer need to save to look at another chapter.',
      },
      {
        list: {
          es: [
            'Cerrar: la cruz de la pestaña, Ctrl+W (Cmd+W en macOS) o clic con la rueda. Si tiene cambios sin guardar, se pregunta.',
            'Recorrer: Ctrl+Tab y Ctrl+Mayús+Tab. Reordenar: arrastra una pestaña.',
            'Un punto junto al nombre indica cambios sin guardar. Si dos ficheros se llaman igual, se añade su carpeta.',
            'Al reabrir el proyecto vuelven las pestañas de la última vez (las de ficheros que ya no existen se omiten).',
            'Con el guardado automático encendido se guardan todas las pestañas modificadas; cerrar la ventana o el proyecto pregunta por todas las que tengan cambios.',
            'La vista previa del documento completo tiene en cuenta los cambios sin guardar de todas las pestañas (con el motor rápido).',
            'Documento principal: al marcarlo se guarda también en settings/dbv-project.toml, así viaja con el proyecto (git, otro ordenador, .dbvt). Está pensado para subirse a git; otras aplicaciones lo ignoran. Si no se puede escribir, se recuerda solo en este equipo.',
          ],
          en: [
            'Close: the tab\'s cross, Ctrl+W (Cmd+W on macOS) or a middle click. If it has unsaved changes, you are asked first.',
            'Cycle: Ctrl+Tab and Ctrl+Shift+Tab. Reorder: drag a tab.',
            'A dot next to the name marks unsaved changes. If two files share a name, their folder is added.',
            'When you reopen the project, last time\'s tabs come back (tabs for files that no longer exist are skipped).',
            'With auto-save on, every modified tab is saved; closing the window or the project asks about all tabs with changes.',
            'The full-document preview takes into account the unsaved changes of every tab (with the fast engine).',
            'Main document: marking it also saves it in settings/dbv-project.toml, so it travels with the project (git, another computer, .dbvt). It is meant to be committed to git; other applications ignore it. If it cannot be written, it is remembered on this computer only.',
          ],
        },
      },
    ],
  },
  {
    id: 'navegacion',
    title: { es: 'Navegar y refactorizar (Tinymist)', en: 'Navigate and refactor (Tinymist)' },
    blocks: [
      {
        es: 'Con Tinymist encendido (su insignia en la barra del documento), el editor entiende el código Typst del proyecto entero.',
        en: 'With Tinymist on (its badge in the document bar), the editor understands the Typst code of the whole project.',
      },
      {
        list: {
          es: [
            'Ir a la definición: F12 o Ctrl+clic (Cmd+clic) sobre una función, variable, etiqueta (@fig-x) o la ruta de un #include. Abre el destino en su pestaña. Si está en un paquete, se abre en solo lectura. Las funciones internas de Typst (box, text…) no tienen código fuente: su documentación está al pasar el ratón.',
            'Añadir un cursor ahora es Alt+clic (antes Ctrl+clic).',
            'Buscar referencias: Mayús+F12 lista todos los usos en la pestaña Buscar, agrupados por fichero.',
            'Renombrar símbolo: F2 con el foco en el editor (en el árbol, F2 renombra el fichero). Cambia el nombre en todos los ficheros, con Deshacer. Renombrar una etiqueta es aproximado: se enseña la lista antes de aplicar. Sobre la ruta de un #include, se renombra el fichero en el árbol para actualizar todas sus referencias.',
            'Acciones de código: Ctrl+. propone refactorizaciones del sitio donde está el cursor (por ejemplo, subir el nivel de un encabezado).',
            'Las etiquetas (@fig-x) solo se resuelven cuando el documento compila sin errores: si no funciona, corrige primero los errores.',
          ],
          en: [
            'Go to definition: F12 or Ctrl+click (Cmd+click) on a function, variable, label (@fig-x) or #include path. It opens the target in its tab. If it lives in a package, it opens read-only. Typst\'s built-in functions (box, text…) have no source code: their documentation shows on hover.',
            'Adding a cursor is now Alt+click (it used to be Ctrl+click).',
            'Find references: Shift+F12 lists every use in the Search tab, grouped by file.',
            'Rename symbol: F2 with focus in the editor (in the tree, F2 renames the file). It renames across all files, with Undo. Renaming a label is approximate: the list is shown before applying. On an #include path, the file is renamed in the tree so that all its references are updated.',
            'Code actions: Ctrl+. offers refactorings for the spot where the cursor is (for instance, raising a heading level).',
            'Labels (@fig-x) only resolve when the document compiles without errors: if it does not work, fix the errors first.',
          ],
        },
      },
    ],
  },
  {
    id: 'buscar',
    title: { es: 'Buscar y reemplazar en el proyecto', en: 'Find and replace across the project' },
    blocks: [
      {
        es: 'Ctrl+Mayús+F (Cmd+Mayús+F) abre la pestaña Buscar de la barra lateral. Busca en todos los ficheros de texto del proyecto; en los que tienes abiertos, sobre lo que hay en el editor, aunque no esté guardado.',
        en: 'Ctrl+Shift+F (Cmd+Shift+F) opens the Search tab in the sidebar. It searches every text file in the project; in the ones you have open, it uses what is in the editor, even if unsaved.',
      },
      {
        list: {
          es: [
            'Botones: Aa distingue mayúsculas, ab busca palabras completas y .* activa las expresiones regulares.',
            'Expresiones regulares: sintaxis del motor de Rust (regex), que no admite lookaround ni retroreferencias. En el reemplazo, $1 o ${nombre} insertan los grupos. Si la expresión no es válida, el error sale bajo el campo.',
            'Filtros: «Ficheros a incluir» y «a excluir» admiten patrones separados por comas, como *.typ o cap/**. Las carpetas ocultas solo se buscan con «Mostrar ficheros ocultos».',
            'Reemplazar: una coincidencia, todas las de un fichero o todas. Los ficheros abiertos se cambian en el editor; los cerrados se guardan con copia en el historial local, y el aviso final permite ver los cambios y deshacerlo todo.',
          ],
          en: [
            'Buttons: Aa matches case, ab matches whole words and .* turns on regular expressions.',
            'Regular expressions: Rust regex engine syntax, with no lookaround or backreferences. In the replacement, $1 or ${name} insert groups. If the expression is invalid, the error shows under the field.',
            'Filters: "Files to include" and "to exclude" take comma-separated patterns such as *.typ or cap/**. Hidden folders are only searched with "Show hidden files".',
            'Replace: one match, all matches in a file, or all of them. Open files are changed in the editor; closed ones are saved with a local history copy, and the final notice lets you view the changes and undo everything.',
          ],
        },
      },
    ],
  },
  {
    id: 'problemas',
    title: { es: 'Problemas y documentación de Typst', en: 'Problems and Typst documentation' },
    blocks: [
      {
        es: 'La pestaña Problemas de la barra lateral (o la insignia roja de la barra del documento) lista todos los errores y avisos de la última compilación, agrupados por fichero y con los errores primero: mensaje, línea, la línea de código y las pistas de Typst. Un clic lleva al sitio. Se puede filtrar por errores, avisos o el fichero activo.',
        en: 'The Problems tab in the sidebar (or the red badge on the document bar) lists every error and warning of the last compilation, grouped by file with errors first: message, line, the line of code and Typst\'s hints. One click takes you there. You can filter by errors, warnings or the active file.',
      },
      {
        es: 'La documentación oficial de Typst de la misma versión que compila la aplicación viaja con ella y funciona sin conexión: Ayuda › «Documentación de Typst», o «Ver documentación de…» en el menú contextual del editor sobre una función. El buscador entiende también términos en español («cabecera de tabla», «pie de figura»).',
        en: 'The official Typst documentation for the same version the app compiles with ships with it and works offline: Help › "Typst documentation", or "View documentation for…" in the editor context menu on a function.',
      },
    ],
  },
  {
    id: 'datos',
    title: { es: 'Visor de datos (CSV/TSV)', en: 'Data viewer (CSV/TSV)' },
    blocks: [
      {
        es: 'Herramientas › «Visor de datos…», o el botón «Tabla» con un .csv abierto, enseñan el fichero como tabla: detecta el separador y la cabecera, ordena al pulsar una columna (como número si lo es) y filtra. «Insertar como tabla» escribe en el documento Typst activo el código que lee el fichero con csv(), así la tabla sigue al fichero; «Copiar como tabla Typst» copia la vista con los datos incrustados. Un fichero de fuera del proyecto se puede copiar a data/.',
        en: 'Tools › "Data viewer…", or the "Table" button with a .csv open, show the file as a table: it detects the delimiter and the header, sorts when you click a column (numerically if it is a number) and filters. "Insert as table" writes into the active Typst document code that reads the file with csv(), so the table follows the file; "Copy as Typst table" copies the view with the data embedded. A file outside the project can be copied into data/.',
      },
      {
        es: 'Ejemplo generado al insertar una tabla viva: #let filas = csv("data/mediciones.csv") seguido de table(columns: N, table.header(..filas.first().map(h => [*#h*])), ..filas.slice(1).flatten()). También puedes pulsar «Preguntar a la IA sobre estos datos» para analizar columnas o generar gráficas.',
        en: 'Example generated for a live table: #let rows = csv("data/measurements.csv") followed by table(columns: N, table.header(..rows.first().map(h => [*#h*])), ..rows.slice(1).flatten()). You can also click "Ask the AI about this data" to analyze columns or generate charts.',
      },
    ],
  },
  {
    id: 'python-jogs',
    title: { es: 'Scripts Python y JavaScript embebido (jogs)', en: 'Python scripts & embedded JavaScript (jogs)' },
    blocks: [
      {
        list: {
          es: [
            'Herramientas › «Ejecutar script Python…»: selecciona y ejecuta un fichero .py del proyecto (por ejemplo scripts con Matplotlib/Pandas que generan figuras PNG/SVG en images/ o actualizan tablas .csv en data/), viendo stdout/stderr y refrescando la vista previa al instante.',
            'Herramientas › «Insertar script JS (jogs)…»: inserta un bloque listo con el paquete @preview/jogs para ejecutar lógica JavaScript determinista dentro de la compilación Typst (cálculos auxiliares o formateo de series numéricas).',
          ],
          en: [
            'Tools › "Run Python script…": select and execute a project .py script (e.g., Matplotlib/Pandas pipelines writing PNG/SVG figures to images/ or updating data/*.csv files), viewing stdout/stderr live while refreshing the preview.',
            'Tools › "Insert JS script (jogs)…": inserts a ready-to-run @preview/jogs snippet for deterministic JavaScript calculations or tabular series formatting inside Typst compilation.',
          ],
        },
      },
    ],
  },
  {
    id: 'ia',
    title: { es: 'Asistente de IA: conectar una IA (opcional)', en: 'AI assistant: connecting an AI (optional)' },
    blocks: [
      {
        es: 'La IA es opcional: sin conectar ninguna, el editor funciona igual que siempre. Herramientas › «Conectar una IA…» agrupa la configuración en tres categorías (IA local, Agentes locales y Nube) e incluye un enlace directo a la guía integrada de instalación:',
        en: 'AI is optional: without one, the editor works exactly as before. Tools › "Connect an AI…" groups setup into three clear categories (Local AI, Local agents and Cloud) and includes a direct link to the built-in installation guide:',
      },
      {
        list: {
          es: [
            'IA local en tu equipo: Ollama, LM Studio o cualquier servidor compatible con OpenAI. Nada sale de tu equipo.',
            'Agentes locales (por suscripción): Claude Code, Gemini CLI, Codex, Copilot CLI, Cursor, OpenCode y Antigravity (este último necesita su servidor ACP). Usan tu suscripción a través del propio agente; cada agente incluye selector de modelo y esfuerzo de razonamiento (⚙) y mantiene su sesión ACP independiente por conversación.',
            'En la nube, con clave de API: Anthropic (Claude), OpenAI, Google Gemini u OpenRouter. La clave se guarda en el almacén de credenciales del sistema, nunca en un fichero.',
          ],
          en: [
            'Local AI on your computer: Ollama, LM Studio, or any OpenAI-compatible server. Nothing leaves your computer.',
            'Local agents (subscription): Claude Code, Gemini CLI, Codex, Copilot CLI, Cursor, OpenCode and Antigravity (the last one needs its ACP server). They use your subscription through the agent itself; each CLI agent includes a model and reasoning-effort selector (⚙) and keeps its own independent ACP session per conversation.',
            'In the cloud, with an API key: Anthropic (Claude), OpenAI, Google Gemini or OpenRouter. The key is stored in the system credential store, never in a file.',
          ],
        },
      },
      {
        es: 'Qué tiene que haber en tu equipo para cada vía:',
        en: 'What has to be on your computer for each route:',
      },
      {
        list: {
          es: [
            'IA local: instala Ollama (ollama.com) y descarga un modelo, por ejemplo «ollama pull qwen3:8b»; o LM Studio con su servidor local arrancado. Con «ollama list» ves lo que tienes instalado. Un modelo local pequeño (menos de 7 000 millones de parámetros) suele fallar al proponer cambios: el mejor que hemos medido, qwen3:8b, resuelve algo más de 1 de cada 3 tareas de nuestra evaluación, así que revisa siempre lo que propone. La guía de uso lleva la tabla con los números.',
            'Nube: una clave de API del proveedor (se contrata aparte de cualquier suscripción) y conexión a Internet. Lo que envías sale de tu equipo; la primera vez por proyecto se pregunta.',
            'Suscripción: el agente instalado y con la sesión iniciada. Claude Code y Codex necesitan además Node.js (nodejs.org). Ábrelo una vez en una terminal para iniciar sesión; DBV nunca ve tus credenciales.',
          ],
          en: [
            'Local AI: install Ollama (ollama.com) and download a model, for example "ollama pull qwen3:8b"; or LM Studio with its local server running. "ollama list" shows what you have installed. A small local model (under 7 billion parameters) often fails at proposing changes: the best one we measured, qwen3:8b, solves a little over 1 in 3 tasks of our evaluation, so always review what it proposes. The usage guide has the table with the numbers.',
            'Cloud: an API key from the provider (bought separately from any subscription) and an Internet connection. What you send leaves your computer; you are asked the first time per project.',
            'Subscription: the agent installed and signed in. Claude Code and Codex also need Node.js (nodejs.org). Open it once in a terminal to sign in; DBV never sees your credentials.',
          ],
        },
      },
      {
        es: 'Tu propio servidor (llama.cpp, vLLM, Jan…) no se detecta solo: en «Conectar una IA…» pulsa «Añadir una IA en la nube (clave de API)…» y elige el proveedor «Servidor compatible con OpenAI». No elijas «Ollama» para un servidor que no lo es: la respuesta no se entiende y el asistente se queda mudo.',
        en: 'Your own server (llama.cpp, vLLM, Jan…) is not detected automatically: in "Connect an AI…" press "Add a cloud AI (API key)…" and choose the "OpenAI-compatible server" provider. Do not choose "Ollama" for a server that is not Ollama: the reply is not understood and the assistant stays silent.',
      },
      {
        es: 'Para rellenar el formulario de una IA local, consulta en tu equipo:',
        en: 'To fill in the form for a local AI, look these up on your computer:',
      },
      {
        list: {
          es: [
            'Modelo (Ollama): «ollama list», columna NAME. «ollama show <modelo>» da sus detalles y «ollama ps» lo que está cargado.',
            'Modelo (LM Studio o llama.cpp): «curl http://localhost:1234/v1/models» (LM Studio) o «curl http://127.0.0.1:8080/v1/models» (llama-server); el «id» es el nombre del modelo. En PowerShell escribe «curl.exe».',
            'Contexto y herramientas (llama-server): «curl http://127.0.0.1:8080/props». «n_ctx» es el contexto total, y cada petición recibe n_ctx dividido entre «total_slots» (con «-np 1», todo). «supports_tools» dice si admite herramientas. No uses «n_ctx_train»: es el máximo del entrenamiento, no el del servidor.',
            'Dirección: termina siempre en /v1 (por ejemplo http://127.0.0.1:8080/v1). Con Ollama, el editor fija el contexto por su cuenta.',
            'Si el modelo «piensa» antes de responder (Gemma 4, Qwen3), la espera es larga. El panel muestra «Pensando…» y un bloque plegable con su razonamiento. En Ollama y en los servidores compatibles genéricos, el interruptor «Razonamiento» de la conexión lo activa o desactiva (viene desactivado). En llama-server, arráncalo con «--reasoning-budget 0».',
          ],
          en: [
            'Model (Ollama): "ollama list", NAME column. "ollama show <model>" gives its details and "ollama ps" what is loaded.',
            'Model (LM Studio or llama.cpp): "curl http://localhost:1234/v1/models" (LM Studio) or "curl http://127.0.0.1:8080/v1/models" (llama-server); the "id" is the model name. In PowerShell type "curl.exe".',
            'Context and tools (llama-server): "curl http://127.0.0.1:8080/props". "n_ctx" is the total context, and each request gets n_ctx divided by "total_slots" (with "-np 1", all of it). "supports_tools" tells you whether it supports tools. Do not use "n_ctx_train": it is the training maximum, not the server\'s.',
            'Address: always ends in /v1 (for example http://127.0.0.1:8080/v1). With Ollama, the editor sets the context itself.',
            'If the model "thinks" before answering (Gemma 4, Qwen3), the wait is long. The panel shows "Thinking…" and a collapsible block with its reasoning. On Ollama and generic compatible servers, the connection\'s "Reasoning" switch turns it on or off (it is off by default). On llama-server, start it with "--reasoning-budget 0".',
          ],
        },
      },
      {
        docLink: {
          url: 'https://github.com/davidbuenov/dbv-typst-editor/blob/master/docs/IA.md',
          urlEn: 'https://github.com/davidbuenov/dbv-typst-editor/blob/master/docs/IA.en.md',
          label: { es: 'Guía completa: qué instalar para cada IA', en: 'Full guide: what to install for each AI' },
        },
      },
    ],
  },
  {
    id: 'ia-trabajar',
    title: { es: 'Trabajar con la IA: el panel y las propuestas', en: 'Working with the AI: the panel and proposals' },
    blocks: [
      {
        es: 'El panel de la IA se abre con el botón «IA» de la cabecera (el cuarto, junto a P / E / V) y solo aparece cuando hay un proyecto abierto y una IA conectada. Arriba eliges la conexión y la conversación; debajo ves a dónde va lo que escribes y qué contexto se envía.',
        en: 'The AI panel opens with the "AI" button in the header (the fourth, next to P / E / V) and only appears when a project is open and an AI is connected. At the top you choose the connection and the conversation; below you see where what you type goes and what context is sent.',
      },
      {
        list: {
          es: [
            'Contexto automático: el fichero abierto, la selección, los problemas del compilador, el esquema y la lista de ficheros. Cada elemento sale como una etiqueta y puedes quitarlo con su ✕.',
            'Mencionar ficheros: escribe @ y elige uno para adjuntarlo a la pregunta.',
            'Adjuntar la página visible: manda una captura de la vista previa (solo con un modelo que admite imágenes).',
            'Adjuntar imágenes y documentos: con 📎 o pegando con Ctrl+V (⌘V en Mac) en el cuadro, desde cualquier carpeta. PNG, JPG y WebP de hasta 10 MB y ficheros de texto de hasta 256 KB. Los ves antes de enviar, puedes quitarlos y valen para un solo mensaje. Un modelo sin visión recibe solo el nombre y la ruta de la imagen, y se avisa.',
            'Nube: la primera vez que un proyecto se va a enviar a un proveedor en la nube, se pregunta. Con una IA local no sale nada de tu equipo.',
          ],
          en: [
            'Automatic context: the open file, the selection, the compiler problems, the outline and the file list. Each item appears as a tag and you can remove it with its ✕.',
            'Mentioning files: type @ and pick one to attach it to the question.',
            'Attach the visible page: sends a capture of the preview (only with a model that accepts images).',
            'Attach images and documents: with 📎 or by pasting with Ctrl+V (⌘V on Mac) into the box, from any folder. PNG, JPG and WebP up to 10 MB and text files up to 256 KB. You see them before sending, can remove them, and they apply to one message only. A model without vision only receives the image’s name and path, and you are told.',
            'Cloud: the first time a project is about to be sent to a cloud provider, you are asked. With a local AI nothing leaves your computer.',
          ],
        },
      },
      {
        es: 'Un modelo, local o en la nube, nunca escribe por su cuenta: propone cambios (también en varios ficheros, o ficheros nuevos), DBV los compila en memoria y te dice si compilan, y tú aceptas o rechazas cada trozo, puedes retocar el texto y verlo en la vista previa antes de aplicar; después, Deshacer. Un agente (Claude Code, Codex…) edita los ficheros él mismo: cuánto te pregunta antes depende del nivel de autonomía, y al acabar se listan los ficheros que cambió, con Deshacer.',
        en: 'A model, local or in the cloud, never writes on its own: it proposes changes (across several files, or new files), DBV compiles them in memory and tells you whether they compile, and you accept or reject each hunk, can edit the text and see it in the preview before applying; then, Undo. An agent (Claude Code, Codex…) edits the files itself: how much it asks you first depends on the autonomy level, and afterwards the files it changed are listed, with Undo.',
      },
      {
        es: 'Nivel de autonomía, en el selector del panel. Decide cuánto puede hacer un agente sin preguntarte:',
        en: 'Autonomy level, in the selector of the panel. It decides how much an agent can do without asking you:',
      },
      {
        list: {
          es: [
            '🛡 Preguntar todo: también para leer.',
            '👁 Solo lectura: lee los ficheros del proyecto y no puede cambiar nada. Si el agente no tiene un modo así, no se le envía el mensaje. Un modelo tampoco puede proponer cambios.',
            '✋ Preguntar al modificar (el de fábrica): lee los ficheros del proyecto sin preguntar; para modificar y para ejecutar órdenes, pregunta con el diff o la orden delante.',
            '⚡ Automático: también modifica los ficheros del proyecto sin preguntar; para ejecutar órdenes, pregunta.',
            '⚠ Total: no pregunta tampoco para ejecutar órdenes. DBV no puede limitar lo que hace una orden una vez en marcha: úsalo solo con proyectos que tengas copiados o en Git.',
            'Límites en todos los niveles, también en Total: lo que el agente declara que toca algo fuera de la carpeta, o un fichero con cambios sin guardar, no se concede sin preguntar; e instalar un paquete siempre pide tu confirmación.',
            'En Automático y Total, al acabar DBV compila el proyecto y te dice los errores nuevos, junto a Deshacer.',
            'Los niveles actúan sobre lo que el agente pregunta. Algunos leen los ficheros de la carpeta sin pedir permiso, en cualquier nivel; y si uno no tiene un modo que pregunte antes de editar, la conversación lo avisa.',
          ],
          en: [
            '🛡 Ask for everything: for reading too.',
            '👁 Read only: it reads the project files and cannot change anything. If the agent has no such mode, the message is not sent. A model cannot propose changes either.',
            '✋ Ask before changes (the default): it reads the project files without asking; to change them or to run commands it asks, showing the diff or the command.',
            '⚡ Automatic: it also changes the project files without asking; to run commands, it asks.',
            '⚠ Full: it does not ask before running commands either. DBV cannot limit what a command does once it is running: use it only with projects you have backed up or in Git.',
            'Limits at every level, Full included: anything the agent declares as touching something outside the folder, or a file with unsaved changes, is not granted without asking; and installing a package always needs your confirmation.',
            'In Automatic and Full, DBV compiles the project at the end and tells you the new errors, next to Undo.',
            'The levels act on what the agent asks. Some read the files in the folder without asking, at any level; and if one has no mode that asks before editing, the conversation says so.',
          ],
        },
      },
      {
        es: 'Mientras trabaja, la línea que hay sobre el cuadro dice qué está haciendo, si espera una respuesta tuya y cómo acabó. Y puedes seguir escribiendo: un modelo lee tu mensaje antes de su siguiente paso; Claude Code y Codex, al momento; los demás agentes, al acabar, o antes si pulsas «Enviar ahora», que los interrumpe sin perder la conversación. «Detener» no envía lo pendiente: lo devuelve al cuadro.',
        en: 'While it works, the line above the box says what it is doing, whether it is waiting for your answer and how it ended. And you can keep writing: a model reads your message before its next step; Claude Code and Codex, right away; the other agents, when they finish, or sooner if you press "Send now", which interrupts them without losing the conversation. "Stop" does not send what is pending: it returns it to the box.',
      },
      {
        es: 'Con un modelo que admite herramientas, la IA puede hacer por su cuenta, sin escribir nada todavía:',
        en: 'With a model that supports tools, the AI can do the following on its own, without writing anything yet:',
      },
      {
        list: {
          es: [
            'Leer y buscar en los ficheros del proyecto, y consultar la documentación de Typst de la versión exacta que compila la aplicación.',
            'Comprobar su propia propuesta compilándola (errores nuevos y corregidos) antes de enseñártela.',
            'Buscar plantillas y paquetes en Typst Universe y leer cómo se usan: solo usa identificadores y versiones reales del catálogo, nunca los inventa. Si necesita un paquete que no está instalado, lo incluye en la propuesta y tú decides si se descarga.',
            'Citar solo referencias que existen en tu .bib y usar solo estilos de cita que trae Typst.',
            'Ver las páginas renderizadas, con un modelo que admite imágenes, para juzgar el formato en lugar de adivinarlo.',
            'Con una conexión en la nube, ofrecerte una tipografía que falte: DBV te enseña su licencia y su tamaño y solo la copia a fonts/ si pulsas «Añadir al proyecto» (se puede deshacer).',
            'Con una IA local, el acceso a Typst Universe y a las fuentes es solo de lectura de lo que ya hay en tu equipo: no descarga nada.',
          ],
          en: [
            'Read and search the project files, and look up the Typst documentation of the exact version the app compiles with.',
            'Check its own proposal by compiling it (new and fixed errors) before showing it to you.',
            'Search Typst Universe for templates and packages and read how they are used: it only uses real identifiers and versions from the catalog and never invents them. If it needs a package that is not installed, it includes it in the proposal and you decide whether it is downloaded.',
            'Cite only references that exist in your .bib and use only citation styles that Typst ships with.',
            'See the rendered pages, with a model that accepts images, to judge the layout instead of guessing it.',
            'With a cloud connection, offer you a missing typeface: DBV shows its licence and size and only copies it into fonts/ if you press "Add to project" (it can be undone).',
            'With a local AI, access to Typst Universe and to fonts is read-only on what is already on your computer: it downloads nothing.',
          ],
        },
      },
      {
        es: 'Ctrl+Mayús+I (o «IA…» en el menú contextual) actúa sobre la selección o el párrafo: mejorar, corregir, traducir, acortar, ampliar, convertir a tabla o lista, explicar o lo que pidas. En Problemas, «Explicar y arreglar» resuelve un error con una propuesta comprobada.',
        en: 'Ctrl+Shift+I (or "AI…" in the context menu) works on the selection or the paragraph: improve, fix, translate, shorten, expand, convert to table or list, explain, or anything you ask. In Problems, "Explain and fix" solves an error with a checked proposal.',
      },
    ],
  },
  {
    id: 'ia-plantillas',
    title: { es: 'Cambiar el formato de un documento: aplicar una plantilla', en: 'Changing a document’s format: applying a template' },
    blocks: [
      {
        es: 'Para pasar un documento que ya tienes a otro formato (IEEE, Springer, una tesis…) sin copiar y pegar a mano: Herramientas › «Aplicar plantilla…». Es una función de DBV y no necesita ninguna IA conectada.',
        en: 'To move a document you already have into another format (IEEE, Springer, a thesis…) without copying and pasting by hand: Tools › "Apply template…". It is a DBV feature and needs no AI connected.',
      },
      {
        list: {
          es: [
            'Abre el documento principal del proyecto y elige Herramientas › «Aplicar plantilla…». Se abre la misma galería de «Nuevo documento», con vista previa maquetada: la pestaña «Typst Universe» con las plantillas revisadas, la pestaña «Buscar» sobre todo el catálogo y la dirección libre (por ejemplo @preview/charged-ieee:0.1.4). No hay pestaña de plantillas locales: esas sirven para crear documentos nuevos.',
            'Elige una y pulsa «Aplicar "…" a mi documento».',
            'DBV lee la documentación de la plantilla (si no está instalada, la descarga: es una acción tuya) y prepara UNA propuesta: añade el #import y el #show con la plantilla, mueve el título, los autores, el resumen y las palabras clave a sus parámetros y deja el resto del contenido exactamente como está.',
            'La propuesta se revisa como cualquier cambio de la IA: ves las diferencias, si compila y qué paquetes se descargarán; te marca las reglas #set y #show de tu documento que pueden chocar con la plantilla (no las quita); y no se escribe nada hasta que pulsas Aplicar. Después, Deshacer.',
            'Si el resultado no es el que esperabas, «Que la IA lo adapte» (con una IA conectada) le pide el trabajo completo: leer la plantilla, rellenar sus parámetros con tus datos y quitar solo lo que choque. También puedes pedírselo a mano en el panel: «Adapta el documento a @preview/…».',
          ],
          en: [
            'Open the project’s main document and choose Tools › "Apply template…". The same gallery as "New document" opens, with a laid-out preview: the "Typst Universe" tab with the reviewed templates, the "Search" tab over the whole catalog and the free address (for example @preview/charged-ieee:0.1.4). There is no local-templates tab: those are for creating new documents.',
            'Pick one and press "Apply "…" to my document".',
            'DBV reads the template’s documentation (if it is not installed, it downloads it: that is an action of yours) and prepares ONE proposal: it adds the #import and the #show with the template, moves the title, authors, abstract and keywords into its parameters and leaves the rest of the content exactly as it is.',
            'The proposal is reviewed like any AI change: you see the differences, whether it compiles and which packages will be downloaded; it flags the #set and #show rules in your document that may clash with the template (it does not remove them); and nothing is written until you press Apply. Then, Undo.',
            'If the result is not what you expected, "Let the AI adapt it" (with an AI connected) asks it for the full job: read the template, fill its parameters with your data and remove only what clashes. You can also ask by hand in the panel: "Adapt the document to @preview/…".',
          ],
        },
      },
      {
        es: 'Límites: solo plantillas de Typst Universe; la plantilla tiene que describir una función de plantilla (#show: nombre.with(…)); si tu documento ya la usa, DBV te lo dice y no propone nada. Un cambio de formato muy distinto puede pedir retoques a mano (cabeceras, bibliografía), por eso la propuesta siempre se revisa antes.',
        en: 'Limits: Typst Universe templates only; the template must describe a template function (#show: name.with(…)); if your document already uses it, DBV tells you and proposes nothing. A very different format may need touch-ups by hand (headers, bibliography), which is why the proposal is always reviewed first.',
      },
    ],
  },
  {
    id: 'ia-mcp',
    title: { es: 'Servidor MCP: las herramientas de DBV para otros agentes', en: 'MCP server: DBV’s tools for other agents' },
    blocks: [
      {
        es: 'MCP es un estándar para que un agente de IA use las herramientas de otros programas. El servidor MCP de DBV le da a un agente lo que no tiene por sí solo: compilar con el compilador exacto de DBV, ver las páginas renderizadas, consultar la documentación de Typst y el catálogo de Universe sin inventar nada, y pedirte permiso para instalar paquetes. El agente sigue leyendo y escribiendo tus ficheros por su cuenta; el servidor no escribe nada en el proyecto.',
        en: 'MCP is a standard that lets an AI agent use the tools of other programs. DBV’s MCP server gives an agent what it lacks on its own: compiling with DBV’s exact compiler, seeing the rendered pages, looking up the Typst documentation and the Universe catalog without inventing anything, and asking your permission to install packages. The agent still reads and writes your files on its own; the server writes nothing in the project.',
      },
      {
        list: {
          es: [
            'El agente del panel de IA de DBV (Claude Code, Gemini CLI…) lo recibe solo al abrir la conversación: no hay que configurar nada.',
            'Un agente que ejecutas fuera de DBV (Claude Code en tu terminal, Claude Desktop, Cursor, Codex…): Herramientas › «Servidor MCP…» enseña la configuración lista para copiar, con la ruta real de DBV y tu proyecto.',
          ],
          en: [
            'The agent in DBV’s AI panel (Claude Code, Gemini CLI…) receives it by itself when the conversation opens: nothing to configure.',
            'An agent you run outside DBV (Claude Code in your terminal, Claude Desktop, Cursor, Codex…): Tools › "MCP server…" shows the configuration ready to copy, with DBV’s real path and your project.',
          ],
        },
      },
      {
        es: 'Herramientas que ofrece:',
        en: 'Tools it offers:',
      },
      {
        list: {
          es: [
            'compile_project: compila y devuelve errores y avisos con fichero y línea. Un paquete sin instalar se marca como comprobación incompleta, no como error.',
            'render_page: hasta 3 páginas como imágenes.',
            'search_typst_docs y read_typst_docs: la documentación de la versión exacta, sin conexión.',
            'search_universe, read_package_docs e install_package: plantillas y paquetes del catálogo. install_package te muestra un diálogo y nada se descarga sin que lo permitas.',
            'list_fonts, list_bibliography y citation_styles: tipografías disponibles, referencias de tu .bib y estilos de cita.',
            'editor_state: lo que ves en el editor (ver abajo).',
          ],
          en: [
            'compile_project: compiles and returns errors and warnings with file and line. A package that is not installed is flagged as an incomplete check, not as an error.',
            'render_page: up to 3 pages as images.',
            'search_typst_docs and read_typst_docs: the documentation of the exact version, offline.',
            'search_universe, read_package_docs and install_package: catalog templates and packages. install_package shows you a dialog and nothing is downloaded unless you allow it.',
            'list_fonts, list_bibliography and citation_styles: available typefaces, your .bib references and citation styles.',
            'editor_state: what you see in the editor (see below).',
          ],
        },
      },
      {
        es: 'Estado del editor (opcional): con Preferencias › «Compartir el estado del editor con agentes MCP» (desactivado por defecto), el agente ve también las pestañas abiertas con su texto sin guardar, el cursor y la selección, para ayudarte con lo que estás escribiendo. Es solo lectura y solo del proyecto abierto; mientras un agente lo lee aparece «Agente conectado ✕» en la cabecera del documento, y al pulsarlo se corta. Si DBV no está abierto, el agente trabaja con lo que hay en disco.',
        en: 'Editor state (optional): with Preferences › "Share the editor state with MCP agents" (off by default), the agent also sees the open tabs with their unsaved text, the cursor and the selection, to help with what you are writing. It is read-only and only for the open project; while an agent reads it, "Agent connected ✕" shows in the document header, and clicking it cuts it off. If DBV is not open, the agent works from what is on disk.',
      },
      {
        es: 'Seguridad: el servidor lo lanza el agente como proceso hijo y no abre ningún puerto de red; el canal con la ventana de DBV es local y lleva un testigo aleatorio; solo ve el proyecto con el que se lanzó; y no hace ninguna conexión: lee el catálogo y los paquetes que ya hay en tu equipo.',
        en: 'Security: the agent launches the server as a child process and it opens no network port; the channel to the DBV window is local and carries a random token; it only sees the project it was launched with; and it makes no connection: it reads the catalog and packages already on your computer.',
      },
    ],
  },
  {
    id: 'snippets',
    title: { es: 'Snippets: atajos y menú contextual', en: 'Snippets: shortcuts and context menu' },
    blocks: [
      {
        es: 'Un snippet es un trozo de texto con huecos que se inserta al escribir su prefijo y elegirlo en la lista de sugerencias; Tab salta de un hueco al siguiente. Funcionan también con Tinymist apagado, y además puedes lanzarlos con atajos de teclado o desde el menú contextual.',
        en: 'A snippet is a piece of text with placeholders that is inserted by typing its prefix and choosing it from the suggestion list; Tab jumps from one placeholder to the next. They also work with Tinymist off, and you can trigger them with keyboard shortcuts or from the context menu.',
      },
      {
        list: {
          es: [
            'Herramientas › Editar snippets globales: los tuyos, para todos los proyectos.',
            'Herramientas › Editar snippets del proyecto: se guardan en .vscode/*.code-snippets, igual que en VS Code, para compartirlos con quien trabaje en el proyecto.',
            'Formato de VS Code: prefix, body (texto o lista de líneas), description y, opcionalmente, scope, "key" (atajo de teclado, p. ej. "Ctrl+Alt+N") y "contextMenu": true. Puedes pegar snippets copiados de VS Code; se admiten comentarios.',
            'Keybindings compatibles con VS Code: DBV también lee .vscode/keybindings.json del proyecto y tu keybindings.json global (JSONC) con command: "editor.action.insertSnippet" y args: { "name": "Nombre" }. Los cambios se recargan al guardar y aparecen en «Atajos de teclado».',
            'Menú contextual («Insertar snippet ›»): los snippets con "contextMenu": true aparecen con clic derecho sobre el editor y envuelven la selección mediante $TM_SELECTED_TEXT.',
            'Variables: $TM_SELECTED_TEXT, $TM_FILENAME, $TM_FILENAME_BASE, $CURRENT_YEAR, $CURRENT_MONTH, $CURRENT_DATE.',
            'Guardar selección como snippet… (botón derecho en el editor): crea uno a partir del texto seleccionado, sin tocar el resto del fichero.',
            'Herramientas › Importar snippets de Sublime…: convierte tus .sublime-snippet (ficheros sueltos o la carpeta Packages/User) al formato de VS Code y los guarda en el proyecto o en tus snippets globales, con un resumen antes de escribir nada.',
            'Prioridad y avisos: los atajos de la aplicación (Ctrl+S, Ctrl+O…) prevalecen siempre; si un snippet choca o hay un error en .code-snippets o keybindings.json, se avisa con detalle y se mantienen los anteriores.',
          ],
          en: [
            'Tools › Edit global snippets: your own, for every project.',
            'Tools › Edit project snippets: stored in .vscode/*.code-snippets, as in VS Code, to share them with whoever works on the project.',
            'VS Code format: prefix, body (text or list of lines), description and, optionally, scope, "key" (keyboard shortcut, e.g. "Ctrl+Alt+N"), and "contextMenu": true. You can paste snippets copied from VS Code; comments are allowed.',
            'VS Code-compatible keybindings: DBV also reads .vscode/keybindings.json and global keybindings.json (JSONC) with command: "editor.action.insertSnippet" and args: { "name": "Name" }. Changes reload on save and appear in "Keyboard shortcuts".',
            'Context menu ("Insert snippet ›"): snippets with "contextMenu": true appear on editor right-click and wrap selected text using $TM_SELECTED_TEXT.',
            'Variables: $TM_SELECTED_TEXT, $TM_FILENAME, $TM_FILENAME_BASE, $CURRENT_YEAR, $CURRENT_MONTH, $CURRENT_DATE.',
            'Save selection as snippet… (right-click in the editor): creates one from the selected text, without touching the rest of the file.',
            'Tools › Import Sublime snippets…: converts your .sublime-snippet files (loose files or the Packages/User folder) to the VS Code format and saves them in the project or in your global snippets, with a summary before anything is written.',
            'Priority and warnings: built-in application shortcuts (Ctrl+S, Ctrl+O…) always win; if a shortcut collides or .code-snippets / keybindings.json has a syntax error, DBV warns cleanly and keeps previous snippets.',
          ],
        },
      },
    ],
  },
  {
    id: 'asistentes',
    title: { es: 'Asistentes de inserción', en: 'Insertion assistants' },
    blocks: [
      {
        es: 'Cuatro botones de la barra no insertan marcado directamente: abren un pequeño asistente.',
        en: 'Four toolbar buttons do not insert markup directly: they open a small assistant.',
      },
      {
        list: {
          es: [
            'Cita: despliega las claves reales del fichero .bib del proyecto, filtrables escribiendo. Al final de la lista, "Nueva entrada bibliográfica" abre un formulario (artículo, libro, actas, tesis, TFM u otro) que sugiere la clave a partir del autor y el año, avisa si ya existe, la añade a refs.bib e inserta la cita donde estaba el cursor.',
            'Σ (símbolos): galería de símbolos matemáticos con filtro de texto. Dentro de una ecuación inserta el nombre a secas; fuera, lo envuelve en $...$ automáticamente.',
            'Tabla: pregunta filas, columnas y si lleva cabecera. La cabecera usa la forma oficial table.header(...) y el cursor cae en la primera celda del cuerpo.',
            'Figura: despliega las imágenes ya existentes en la carpeta images/ o permite examinar el equipo para añadir una nueva (se copia automáticamente a images/ sin sobrescribir). También puedes arrastrar archivos de imagen directamente sobre el editor.',
          ],
          en: [
            'Citation: drops down the actual keys from the project .bib file, filterable as you type. At the end of the list, "New bibliography entry" opens a form (article, book, proceedings, thesis, master thesis or other) that suggests a key from author and year, warns if it already exists, appends it to refs.bib and inserts the citation at the cursor.',
            'Σ (symbols): a gallery of maths symbols with a text filter. Inside an equation it inserts the bare name; outside, it wraps it in $...$ automatically.',
            'Table: asks for rows, columns and whether it has a header. The header uses the official table.header(...) form and the cursor lands in the first body cell.',
            'Figure: lists existing images in the project images/ folder or lets you browse your computer to add a new one (copied automatically to images/ without overwriting). You can also drag image files directly onto the editor.',
          ],
        },
      },
    ],
  },
  {
    id: 'diagramas',
    title: { es: 'Editor de diagramas', en: 'Diagram editor' },
    blocks: [
      {
        es: 'En el menú Herramientas → Editor de diagramas (✎, también accesible desde el icono de la barra del editor): un lienzo donde arrastrar y conectar nodos (rectángulo, redondeado, elipse, rombo de decisión, triángulo, hexágono), con seis colores, zoom con rueda y botones, y paneo arrastrando el fondo. Las plantillas de siembra ("Flujo", "Bloques", "Flujo con decisión"...) dan un punto de partida ya conectado. Al insertar, se genera con el paquete cetz y se añade su import si hace falta.',
        en: 'In the Tools menu → Diagram editor (✎, also reachable from the editor toolbar icon): a canvas where you drag and connect nodes (rectangle, rounded, ellipse, decision diamond, triangle, hexagon), with six colors, wheel/button zoom, and panning by dragging the background. The seed templates ("Flowchart", "Blocks", "Flow with decision"...) give an already-connected starting point. Inserting generates the diagram with the cetz package, adding its import if needed.',
      },
      {
        es: 'Ejemplo generado: #import "@preview/cetz:0.5.2" seguido de cetz.canvas({ import cetz.draw: *; rect((0,0), (3,1), name: "n1"); content("n1", [Inicio]) }).',
        en: 'Generated example: #import "@preview/cetz:0.5.2" followed by cetz.canvas({ import cetz.draw: *; rect((0,0), (3,1), name: "n1"); content("n1", [Start]) }).',
      },
      {
        docLink: {
          url: 'https://cetz-package.github.io/docs/',
          label: { es: 'Manual del paquete cetz', en: 'cetz package manual' },
        },
      },
    ],
  },
  {
    id: 'ecuaciones',
    title: { es: 'Editor visual de ecuaciones', en: 'Visual equation editor' },
    blocks: [
      {
        es: 'En el menú Herramientas → Editor de ecuaciones (∑): un campo de texto con el código de la fórmula y, justo debajo, su vista previa REAL — compilada por Typst en cada pausa, no aproximada por otra librería.',
        en: 'In the Tools menu → Equation editor (∑): a text field with the formula code and, right below it, its REAL preview — compiled by Typst on every pause, not approximated by another library.',
      },
      {
        list: {
          es: [
            'Las piezas (fracción, exponente, sumatorio, integral, matriz, símbolos griegos, delimitadores...) se insertan en la posición del cursor del campo de texto, igual que la barra del editor principal.',
            '"Pegar LaTeX": para quien ya tiene una fórmula escrita en sintaxis LaTeX. Se convierte con el paquete MiTeX y se añade el import correspondiente solo si hace falta.',
            'La ecuación no entra en el documento hasta pulsar "Insertar" — hasta entonces se puede seguir ajustando sin ningún efecto sobre el texto.',
          ],
          en: [
            'The pieces (fraction, exponent, summation, integral, matrix, Greek symbols, delimiters...) are inserted at the text field\'s cursor position, just like the main editor toolbar.',
            '"Paste LaTeX": for anyone who already has a formula written in LaTeX syntax. It is converted with the MiTeX package, adding the needed import only when required.',
            'The equation is not added to the document until you press "Insert" — until then you can keep adjusting it with no effect on the text.',
          ],
        },
      },
      {
        docLink: {
          url: 'https://typst.app/docs/reference/math/',
          label: { es: 'Referencia de matemáticas de Typst', en: 'Typst math reference' },
        },
      },
    ],
  },
  {
    id: 'secuencia',
    title: { es: 'Diagramas de secuencia', en: 'Sequence diagrams' },
    blocks: [
      {
        es: 'En el menú Herramientas → Diagrama de secuencia (⇄): añade participantes y, entre ellos, los mensajes en el orden en que ocurren (con texto opcional y trazo discontinuo para respuestas). Al insertar, se genera con el paquete chronos y se añade su import si hace falta.',
        en: 'In the Tools menu → Sequence diagram (⇄): add participants and, between them, the messages in the order they happen (with optional text and a dashed stroke for replies). Inserting generates the diagram with the chronos package, adding its import if needed.',
      },
      {
        es: 'Ejemplo generado: #import "@preview/chronos:0.2.1" y chronos.diagram({ import chronos: *; _par("A"); _par("B"); _seq("A", "B", "petición") }).',
        en: 'Generated example: #import "@preview/chronos:0.2.1" and chronos.diagram({ import chronos: *; _par("A"); _par("B"); _seq("A", "B", "request") }).',
      },
      {
        docLink: {
          url: 'https://typst.app/universe/package/chronos',
          label: { es: 'Documentación del paquete chronos', en: 'chronos package documentation' },
        },
      },
    ],
  },
  {
    id: 'gantt',
    title: { es: 'Diagramas de Gantt', en: 'Gantt charts' },
    blocks: [
      {
        es: 'En el menú Herramientas → Diagrama de Gantt (▤): añade tareas con su nombre y sus fechas reales de inicio y fin. Al insertar, se genera con el paquete gantty y se añade su import si hace falta.',
        en: 'In the Tools menu → Gantt chart (▤): add tasks with their name and their real start and end dates. Inserting generates the diagram with the gantty package, adding its import if needed.',
      },
      {
        es: 'Ejemplo generado: #gantty.gantt((tasks: ((name: "Fase 1", start: "2026-09-01", end: "2026-09-18"),))).',
        en: 'Generated example: #gantty.gantt((tasks: ((name: "Phase 1", start: "2026-09-01", end: "2026-09-18"),))).',
      },
      {
        docLink: {
          url: 'https://typst.app/universe/package/gantty',
          label: { es: 'Documentación del paquete gantty', en: 'gantty package documentation' },
        },
      },
    ],
  },
  {
    id: 'kanban',
    title: { es: 'Tableros Kanban', en: 'Kanban boards' },
    blocks: [
      {
        es: 'En el menú Herramientas → Tablero Kanban (▥): añade columnas y, dentro de cada una, sus tarjetas (nombre, asignado opcional, dificultad y prioridad). Al insertar, se genera con el paquete kantan (licencia AGPL-3.0-only) y se añade su import si hace falta.',
        en: 'In the Tools menu → Kanban board (▥): add columns and, inside each one, its cards (name, optional assignee, hardness and priority). Inserting generates the board with the kantan package (AGPL-3.0-only license), adding its import if needed.',
      },
      {
        es: 'Ejemplo generado: #kanban(columns: ((title: "En curso", cards: ((title: "Revisión"),)),)).',
        en: 'Generated example: #kanban(columns: ((title: "In progress", cards: ((title: "Review"),)),)).',
      },
      {
        docLink: {
          url: 'https://typst.app/universe/package/kantan',
          label: { es: 'Documentación del paquete kantan', en: 'kantan package documentation' },
        },
      },
    ],
  },
  {
    id: 'dot',
    title: { es: 'DOT / Graphviz', en: 'DOT / Graphviz' },
    blocks: [
      {
        es: 'En el menú Herramientas → DOT/Graphviz: un campo de texto donde escribir o pegar un grafo en sintaxis DOT, con su vista previa REAL justo debajo — compilada por Typst en cada pausa, igual que el editor de ecuaciones. A diferencia de los demás asistentes de esta versión, aquí no hay ninguna ayuda visual para construir el grafo: el propio texto DOT ES el contenido, así que si no conoces esa sintaxis, esta es la chuleta mínima para empezar.',
        en: 'In the Tools menu → DOT/Graphviz: a text field where you write or paste a graph in DOT syntax, with its REAL preview right below — compiled by Typst on every pause, just like the equation editor. Unlike the other assistants in this version, there is no visual help building the graph here: the DOT text itself IS the content, so if you do not know that syntax, here is the minimal cheat sheet to get started.',
      },
      {
        list: {
          es: [
            'digraph { a -> b -> c } — un grafo dirigido con dos flechas encadenadas, a hacia b y b hacia c.',
            'graph { a -- b } — un grafo NO dirigido usa graph y -- en vez de digraph y ->.',
            'a -> b [label="sí"] — una etiqueta de texto sobre una flecha, entre corchetes.',
            'a [shape=box, color=blue] — atributos de un nodo concreto (forma, color...) entre corchetes, tras su nombre.',
            'Cada sentencia separada por punto y coma o salto de línea; los nombres con espacios van entre comillas ("nodo uno").',
          ],
          en: [
            'digraph { a -> b -> c } — a directed graph with two chained arrows, a to b and b to c.',
            'graph { a -- b } — an UNdirected graph uses graph and -- instead of digraph and ->.',
            'a -> b [label="yes"] — a text label on an arrow, in brackets.',
            'a [shape=box, color=blue] — attributes of a specific node (shape, color...) in brackets, after its name.',
            'Each statement separated by a semicolon or newline; names with spaces go in quotes ("node one").',
          ],
        },
      },
      {
        es: 'Útil también para quien ya tiene un .dot exportado de otra herramienta (Graphviz, un generador de esquemas de base de datos...): se pega tal cual. Al insertar, se genera con el paquete diagraph y se añade su import si hace falta.',
        en: 'Also useful for anyone who already has a .dot file exported from another tool (Graphviz, a database schema generator...): paste it as-is. Inserting generates the graph with the diagraph package, adding its import if needed.',
      },
      {
        docLink: {
          url: 'https://graphviz.org/documentation/',
          label: { es: 'Documentación oficial de Graphviz', en: 'Official Graphviz documentation' },
        },
      },
    ],
  },
  {
    id: 'vista-previa',
    title: { es: 'Vista previa', en: 'Preview' },
    blocks: [
      {
        es: 'La vista previa muestra el documento compuesto de verdad, con sincronización interactiva con el editor y modos de compilación adaptables.',
        en: 'The preview shows the actually typeset document, with interactive synchronization with the editor and adaptable compilation modes.',
      },
      {
        list: {
          es: [
            'Ámbito de compilación (Doc / Fich): compila el documento raíz (main.typ) o únicamente el archivo abierto. Compilar el documento completo mantiene el contexto de capítulos, etiquetas y referencias bibliográficas mientras editas módulos sueltos.',
            'Modo de refresco (Automático / Manual): el modo automático recompila mientras escribes; el modo manual (botón Refrescar) ahorra CPU y batería en documentos muy extensos y evita trabajo redundante en cada pulsación (LSP agrupado y actualización incremental de pestañas) para escribir sin latencia.',
            'Sincronización bidireccional: haz doble clic en cualquier punto de la vista previa para navegar de inmediato a ese archivo y línea en el editor. El botón con icono de chincheta (Llevar la vista previa al cursor) desplaza la vista previa a la página donde se encuentra el cursor de edición.',
            'Indicador de carga: al abrir un proyecto o desplazarte velozmente por documentos extensos, un indicador animado señala que la página se está componiendo.',
            'Zoom: los botones − y + recorren pasos fijos; el porcentaje del centro vuelve al 100%. Con el ratón sobre la vista previa, Ctrl + +/-/0 o Ctrl + rueda hacen lo mismo sin soltar el teclado.',
            'Ajustar al ancho (↔): calcula el zoom necesario para que la página ocupe todo el panel, y lo recalcula solo si cambias el tamaño de la ventana o muestras/ocultas paneles.',
            'Si el documento tiene un error de sintaxis, la vista previa NO se borra: se mantiene la última versión correcta y el problema aparece en la banda inferior.',
            'Esa banda se puede agrandar arrastrando su borde superior, para leer mensajes largos.',
            'Un clic en un encabezado del panel Esquema lleva la vista previa a esa página y posición. El esquema lista los encabezados que irían en el índice (los marcados con outlined: false no salen) y se actualiza con cada compilación; si el documento tiene errores, conserva el último esquema bueno y avisa de que puede estar desactualizado.',
            'Buscar en la vista previa: con el foco en ella, Ctrl+F (Cmd+F) busca en todas las páginas del documento renderizado; Intro y Mayús+Intro recorren las coincidencias.',
            'Copiar texto: arrastra sobre una página para seleccionar y pulsa Ctrl+C (Cmd+C), o usa Copiar del botón derecho. Buscar y copiar necesitan el motor rápido.',
          ],
          en: [
            'Compilation scope (Doc / File): compiles either the root document (main.typ) or only the currently open file. Compiling the full document preserves cross-references, chapters, and bibliography context while editing modular files.',
            'Refresh mode (Automatic / Manual): automatic mode recompiles as you type; manual mode (Refresh button) saves CPU and battery on very long documents and defers background work per keystroke (debounced LSP sync and incremental tab updates) for zero typing latency.',
            'Bidirectional sync: double-click anywhere on the preview to jump straight to that file and line in the editor. The pin button (Take preview to cursor) scrolls the preview to the current cursor position.',
            'Loading indicator: when opening a project or scrolling rapidly through long documents, an animated spinner indicates that pages are being rendered.',
            'Zoom: the − and + buttons step through fixed levels; the percentage in the middle resets to 100%. With the mouse over the preview, Ctrl + +/-/0 or Ctrl + wheel do the same without leaving the keyboard.',
            'Fit width (↔): computes the zoom needed for the page to fill the panel, and recomputes it automatically if you resize the window or show/hide panels.',
            'If the document has a syntax error the preview is NOT cleared: the last good version stays on screen and the problem is shown in the bottom band.',
            'That band can be made taller by dragging its top edge, to read long messages.',
            'Clicking a heading in the Outline panel takes the preview to that page and position. The outline lists the headings that would go in the table of contents (those marked outlined: false are left out) and updates with every compilation; if the document has errors, it keeps the last good outline and warns that it may be out of date.',
            'Find in the preview: with focus on it, Ctrl+F (Cmd+F) searches every page of the rendered document; Enter and Shift+Enter move through the matches.',
            'Copy text: drag over a page to select and press Ctrl+C (Cmd+C), or use Copy from the right-click menu. Find and copy need the fast engine.',
          ],
        },
      },
    ],
  },
  {
    id: 'guardar',
    title: { es: 'Guardar y exportar', en: 'Saving and exporting' },
    blocks: [
      {
        list: {
          es: [
            'Guardar / Guardar como: si alguien modifica el fichero desde fuera de la aplicación mientras lo editas, se te avisa antes de pisar nada.',
            'Exportar PDF: el documento final, con su índice y sus enlaces internos.',
            'Exportar PNG: exporta la página que estás leyendo en ese momento en la vista previa, no necesariamente la primera.',
            'Exportar proyecto (.dbvt): empaqueta el proyecto entero —capítulos, imágenes, bibliografía y fuentes propias— en un único fichero para compartirlo o guardarlo como copia. Se recupera con "Importar proyecto" desde el lanzador.',
          ],
          en: [
            'Save / Save as: if someone modifies the file outside the app while you are editing, you are warned before anything is overwritten.',
            'Export PDF: the final document, with its outline and internal links.',
            'Export PNG: exports the page you are currently reading in the preview, not necessarily the first one.',
            'Export project (.dbvt): packs the whole project — chapters, images, bibliography and its own fonts — into a single file to share or keep as a backup. Restore it with "Import project" from the launcher.',
          ],
        },
      },
    ],
  },
  {
    id: 'git',
    title: { es: 'Trabajo colaborativo con Git', en: 'Collaborative work with Git' },
    blocks: [
      {
        es: 'Cuando el proyecto es un repositorio Git, la cabecera muestra una píldora interactiva con la rama actual, conflictos pendientes y commits por subir o bajar (↑/↓). También puedes iniciar proyectos remotos con Herramientas › «Clonar repositorio Git…».',
        en: 'When the project is a Git repository, the header displays an interactive pill showing the active branch, pending conflicts, and commits ahead/behind (↑/↓). You can also start from a remote repo via Tools › "Clone Git repository…".',
      },
      {
        list: {
          es: [
            'Popover de Git: agrupa los cambios por insignia — U (en conflicto, con botón Resolver en primer lugar), M (modificado) y ? (sin seguimiento) — junto al campo de mensaje y los botones Commit, Pull y Push.',
            'Protección en Pull: si hay cambios locales sin commit en ficheros tocados en el remoto, DBV detiene el Pull y avisa para evitar sobrescrituras accidentales.',
            'Resolvedor visual bloque a bloque: al pulsar Resolver sobre un archivo U, comparas visualmente Mío frente a Remoto por cada bloque conservando el resto del documento intacto antes de pulsar Aplicar resolución.',
            'Comparador en disco y coordinación en equipo: si un fichero abierto cambia en disco, al guardar se abre el comparador lado a lado; Archivo › Fijar como documento principal comparte el raíz común mediante settings/dbv-project.toml y Preferencias › Preguntar antes de actualizar referencias mantiene #include, #import e image() al día al mover ficheros.',
          ],
          en: [
            'Git popover: groups changes by badge — U (conflicted, prioritized with a Resolve button), M (modified) and ? (untracked) — alongside a commit message box and Commit, Pull and Push actions.',
            'Pre-pull overwrite guard: if uncommitted local changes collide with incoming remote edits, DBV stops the pull and warns you to commit first.',
            'Visual block-by-block conflict resolver: clicking Resolve on any U file opens side-by-side Mine vs Theirs choices per hunk while preserving surrounding Typst code until Apply resolution.',
            'Disk diff & team conventions: external disk edits open a side-by-side diff before saving; File › Set as main document persists the shared root in settings/dbv-project.toml and Preferences › Ask before updating references updates #include, #import and image() paths when moving files.',
          ],
        },
      },
    ],
  },
  {
    id: 'fuentes',
    title: { es: 'Fuentes propias del proyecto', en: 'Project fonts' },
    blocks: [
      {
        es: 'Si un proyecto necesita una tipografía que no está instalada en el ordenador, no hace falta instalarla: crea una carpeta llamada fonts/ en la raíz del proyecto y pon dentro los ficheros .ttf o .otf. La aplicación se los pasa al compilador automáticamente.',
        en: 'If a project needs a typeface that is not installed on the computer, there is no need to install it: create a folder named fonts/ at the root of the project and drop the .ttf or .otf files in it. The app passes them to the compiler automatically.',
      },
      {
        list: {
          es: [
            'Se suma a las fuentes del sistema, no las sustituye: puedes mezclar unas y otras.',
            'Se busca también dentro de subcarpetas.',
            'Esa carpeta viaja dentro del .dbvt al exportar, así que quien reciba el proyecto lo verá igual sin instalar nada.',
            'Si el compilador avisa de que falta una fuente, puedes arrastrar su fichero (.ttf o .otf) al editor, o pedirle a una IA en la nube que la busque: DBV te enseña su licencia y su tamaño y solo la copia a fonts/ si pulsas «Añadir al proyecto» (se puede deshacer).',
            'Estas son las fuentes del documento. La letra con la que escribes en el editor es otra cosa: se elige en Preferencias › «Fuente del editor…» (ver «Apariencia, temas e idioma»).',
            'Una fuente que añades a fonts/ mientras la aplicación está abierta —tú o un agente— se recoge en el siguiente compilado, sin reiniciar.',
          ],
          en: [
            'It adds to your system fonts rather than replacing them: you can mix both.',
            'Subfolders are searched too.',
            'The folder travels inside the .dbvt when exporting, so whoever receives the project sees it identically without installing anything.',
            'If the compiler warns that a font is missing, you can drag its file (.ttf or .otf) onto the editor, or ask a cloud AI to find it: DBV shows its licence and size and only copies it into fonts/ if you press "Add to project" (it can be undone).',
            'These are the fonts of the document. The typeface you write with in the editor is a separate thing: choose it in Preferences › "Editor font…" (see "Appearance, themes and language").',
            'A font you add to fonts/ while the app is open —you or an agent— is picked up on the next compile, with no restart.',
          ],
        },
      },
    ],
  },
  {
    id: 'paquetes',
    title: { es: 'Typst Universe: plantillas y paquetes', en: 'Typst Universe: templates and packages' },
    blocks: [
      {
        es: 'El botón ✦ de la cabecera abre el catálogo de la comunidad, con dos pestañas. Plantillas crea un proyecto nuevo; Paquetes añade la importación al documento que tengas abierto.',
        en: 'The ✦ button in the header opens the community catalogue, with two tabs. Templates creates a new project; Packages adds the import to the document you have open.',
      },
      {
        list: {
          es: [
            'La lista que se ve está revisada: formatos IEEE, ACM y Springer, plantillas de libro, currículum y carta, y paquetes de uso habitual (dibujo, diagramas, presentaciones, código, tablas, glosario, pseudocódigo...).',
            'En el campo del final puedes escribir cualquier identificador de Universe, por ejemplo @preview/cetz:0.5.2, aunque no esté en la lista.',
            'Cada tarjeta muestra el identificador y la licencia: es código de terceros y conviene saber qué se instala.',
            'Un paquete se inserta siempre al principio del documento, después de las importaciones que ya haya, y no se duplica si ya estaba.',
            'La descarga la hace el compilador la primera vez y queda en caché: a partir de ahí funciona sin conexión.',
          ],
          en: [
            'The list shown is reviewed: IEEE, ACM and Springer formats, book, resume and letter templates, and commonly used packages (drawing, diagrams, presentations, code, tables, glossary, pseudocode...).',
            'In the field at the bottom you can type any Universe identifier, for example @preview/cetz:0.5.2, even if it is not on the list.',
            'Each card shows the identifier and the licence: it is third-party code and it is worth knowing what you are installing.',
            'A package is always inserted at the top of the document, after any existing imports, and is not duplicated if already there.',
            'The compiler downloads it the first time and caches it: from then on it works offline.',
          ],
        },
      },
      {
        es: 'Una diferencia a tener en cuenta: las plantillas de la comunidad no traen el formulario de datos que sí tienen las plantillas propias de la aplicación, así que solo se te pedirá el nombre del proyecto y dónde crearlo. Para llevar un documento que ya tienes a una de estas plantillas, usa Herramientas › «Aplicar plantilla…» (ver «Cambiar el formato de un documento»).',
        en: 'One difference worth knowing: community templates do not carry the data form that the app’s own templates have, so you will only be asked for the project name and where to create it. To bring a document you already have into one of these templates, use Tools › "Apply template…" (see "Changing a document’s format").',
      },
    ],
  },
  {
    id: 'terminal',
    title: { es: 'Terminal avanzado', en: 'Advanced terminal' },
    blocks: [
      {
        es: 'El botón >_ de la cabecera abre una vía directa al compilador Typst para quien la necesite: escribe un subcomando oficial y pulsa Intro. Por ejemplo fonts (lista las tipografías disponibles) o --version. La ventana se puede mover arrastrando su cabecera, limpiar y cerrar.',
        en: 'The >_ button in the header opens a direct line to the Typst compiler for those who want it: type an official subcommand and press Enter. For example fonts (lists available typefaces) or --version. The window can be moved by dragging its header, cleared and closed.',
      },
      {
        es: 'No es una consola del sistema: solo ejecuta el compilador que la propia aplicación lleva dentro, sobre el proyecto abierto.',
        en: 'It is not a system shell: it only runs the compiler bundled with the app, against the open project.',
      },
    ],
  },
  {
    id: 'apariencia',
    title: { es: 'Apariencia, temas e idioma', en: 'Appearance, themes and language' },
    blocks: [
      {
        list: {
          es: [
            '10 temas curados y sintaxis adaptada: Claro, Oscuro (con contraste de sintaxis revisado), Sepia, Alto contraste, Nord, Dracula, Catppuccin Mocha, Catppuccin Latte, Solarized Dark y Gruvbox Dark.',
            '3 botones rápidos configurables: la cabecera mantiene tres botones directos. Desde Preferencias › «Temas y colores…» puedes probar los 10 temas y asignar cualquiera de ellos (o tu tema personalizado) a Botón 1, Botón 2 y Botón 3.',
            'Tema personalizado y contraste WCAG: en Preferencias › «Temas y colores…» puedes copiar la paleta de cualquier tema curado y ajustar fondos, textos, acento, bordes y colores de sintaxis Typst viendo en directo si el contraste supera el umbral WCAG AA.',
            'Contraste: en los 10 temas, el texto llega a 4,5:1 y el borde de los campos y el foco a 3:1, los mínimos de WCAG 2.2 AA (comprobado con axe-core en cada pantalla el 19 de diciembre de 2026). En tu tema personalizado depende de los colores que elijas.',
            'Fuente del editor: Preferencias › «Fuente del editor…» lista las del sistema, primero las de ancho fijo, con una muestra de los caracteres que se confunden (0 O, 1 l I). Solo cambia el editor: ni la interfaz ni el PDF.',
            'Ligaduras: algunas fuentes, como Cascadia Code, dibujan <= o => como un solo signo. Vienen desactivadas, para que veas lo que escribes; se activan en Preferencias › «Ligaduras de programación». El texto del fichero no cambia en ningún caso.',
            'Tamaño de la interfaz: Ctrl y +, − o 0 (⌘ en Mac) amplían, reducen o restablecen toda la ventana, del 80 al 200 %; también desde Preferencias. Con el cursor en el editor esas teclas cambian solo su letra, y en la vista previa, su zoom.',
            'Teclado: los diálogos se recorren con Tab y se cierran con Escape. En el editor, Tab escribe una sangría; para salir de él, pulsa Escape y luego Tab.',
            'El selector ES/EN cambia el idioma de toda la interfaz, incluida esta ayuda.',
            'Tema, asignación de botones rápidos, paleta personalizada, modo Vim, números relativos, fuente del editor, ligaduras, tamaño de la interfaz, idioma, anchos de panel, nivel de zoom y proyectos recientes se recuerdan entre sesiones.',
          ],
          en: [
            '10 curated themes and adaptive syntax highlighting: Light, Dark (improved syntax contrast), Sepia, High contrast, Nord, Dracula, Catppuccin Mocha, Catppuccin Latte, Solarized Dark and Gruvbox Dark.',
            '3 configurable quick-switch buttons: the header keeps three fast buttons. In Preferences › "Themes & colors…" you can preview all 10 themes and assign any of them (or your Custom theme) to Button 1, Button 2 and Button 3.',
            'Custom theme and WCAG contrast check: in Preferences › "Themes & colors…" you can copy any curated palette and tune backgrounds, text, accent, borders and Typst syntax colors with a live WCAG AA contrast indicator.',
            'Contrast: in all 10 themes, text reaches 4.5:1 and field borders and focus reach 3:1, the WCAG 2.2 AA minimums (checked with axe-core on every screen on 19 December 2026). In your custom theme it depends on the colors you choose.',
            'Editor font: Preferences › "Editor font…" lists the system fonts, fixed-width ones first, with a sample of easily confused characters (0 O, 1 l I). It only changes the editor: not the interface, not the PDF.',
            'Ligatures: some fonts, such as Cascadia Code, draw <= or => as a single sign. They are off by default, so you see what you type; turn them on in Preferences › "Programming ligatures". The text in the file never changes.',
            'Interface size: Ctrl and +, − or 0 (⌘ on Mac) enlarge, reduce or reset the whole window, from 80 to 200%; also from Preferences. With the cursor in the editor those keys change only its text size, and in the preview, its zoom.',
            'Keyboard: dialogs are walked with Tab and closed with Escape. In the editor, Tab types an indent; to leave it, press Escape and then Tab.',
            'The ES/EN selector switches the language of the whole interface, including this help.',
            'Theme, quick-button assignments, custom palette, Vim mode, relative line numbers, editor font, ligatures, interface size, language, panel widths, zoom level and recent projects are remembered between sessions.',
          ],
        },
      },
      {
        docLink: {
          url: 'https://davidbuenov.github.io/dbv-typst-editor/manual/manual-es.pdf',
          urlEn: 'https://davidbuenov.github.io/dbv-typst-editor/manual/manual-en.pdf',
          label: { es: 'Abrir el manual de usuario completo (PDF)', en: 'Open complete user manual (PDF)' },
        },
      },
    ],
  },
];
