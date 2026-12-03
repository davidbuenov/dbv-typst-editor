// ============================================================================
//  Clase Máster UNIR — Cómo construyo aplicaciones nativas y AI Native
//  con dbv-specs-ops + dbv-tauri-starter
//  Autor: David Bueno Vallejo · Licencia MIT
//  Todo el documento usa solo primitivas de Typst (sin paquetes de Universe),
//  así que compila sin conexión.
// ============================================================================

// ---------------------------------------------------------------- Paleta ----
#let marino  = rgb("#0f2a4a")
#let azul    = rgb("#1d6fd6")
#let cian    = rgb("#0fa3b1")
#let verde   = rgb("#2e9e5b")
#let naranja = rgb("#e8833a")
#let rojo    = rgb("#d64545")
#let morado  = rgb("#7b4fd6")
#let amarillo = rgb("#f2b632")
#let gris    = rgb("#5b6573")
#let fondo   = rgb("#f4f6fa")

// ------------------------------------------------------- Ajustes globales ----
#set document(title: "Del prompt a la tienda: apps nativas y AI Native con dbv-specs-ops", author: "David Bueno Vallejo")
#set text(size: 10.5pt, lang: "es", font: ("Segoe UI", "Libertinus Serif"))
#set par(justify: true, leading: 0.7em)
#set list(marker: text(fill: azul)[▸])
#set enum(numbering: n => text(fill: azul, weight: "bold")[#n.])

#show raw.where(block: true): it => block(
  fill: rgb("#f6f8fa"), stroke: 0.6pt + rgb("#d0d7de"), radius: 6pt, inset: 9pt, width: 100%,
  text(size: 8.2pt, it),
)
#show raw.where(block: false): it => box(
  fill: fondo, inset: (x: 3pt), outset: (y: 2pt), radius: 2pt,
  text(fill: marino, size: 0.92em, it),
)
#show link: it => text(fill: azul, it)
#show table: set par(justify: false)

// ------------------------------------------------------------- Utilidades ----
// Contador propio para numerar las partes grandes.
#let parte = counter("parte")

// Encabezado de nivel 1: página nueva y banda de color con número.
#show heading.where(level: 1): it => {
  pagebreak(weak: true)
  parte.step()
  block(width: 100%, fill: marino, radius: 8pt, inset: (x: 16pt, y: 14pt), below: 14pt)[
    #grid(columns: (auto, 1fr), gutter: 14pt, align: horizon,
      box(fill: amarillo, radius: 50%, width: 34pt, height: 34pt,
        align(center + horizon, text(fill: marino, weight: "black", size: 17pt, context parte.display()))),
      text(fill: white, weight: "bold", size: 19pt, it.body),
    )
  ]
}
#show heading.where(level: 2): it => block(above: 16pt, below: 8pt)[
  #box(width: 5pt, height: 15pt, fill: azul, radius: 2pt) #h(4pt)
  #text(fill: marino, weight: "bold", size: 13.5pt, it.body)
]
#show heading.where(level: 3): it => block(above: 10pt, below: 6pt,
  text(fill: azul, weight: "bold", size: 11pt, it.body))

// Tarjeta con barra lateral de color.
#let tarjeta(color, titulo, cuerpo, icono: none) = block(
  fill: color.lighten(90%), stroke: (left: 4pt + color), radius: 6pt,
  inset: 11pt, width: 100%, breakable: false,
)[
  #set par(justify: false)
  #text(weight: "bold", fill: color.darken(25%), size: 11pt)[#if icono != none [#icono #h(3pt)]#titulo]
  #v(-2pt)
  #cuerpo
]

// Etiqueta redondeada.
#let chip(color, cuerpo, tam: 9pt) = box(
  fill: color, radius: 20pt, inset: (x: 8pt, y: 4pt),
  text(fill: white, weight: "bold", size: tam, cuerpo),
)

// Nodo de diagrama.
#let nodo(color, titulo, sub: none, ancho: 100%) = box(
  width: ancho, fill: color, radius: 7pt, inset: 8pt,
  align(center)[
    #text(fill: white, weight: "bold", size: 10pt, titulo)
    #if sub != none [ \ #text(fill: white.transparentize(15%), size: 8pt, sub)]
  ],
)
#let nodo-claro(color, titulo, sub: none) = box(
  width: 100%, fill: color.lighten(88%), stroke: 1.2pt + color, radius: 7pt, inset: 8pt,
  align(center)[
    #text(fill: color.darken(30%), weight: "bold", size: 10pt, titulo)
    #if sub != none [ \ #text(fill: gris, size: 8pt, sub)]
  ],
)

#let derecha = align(center + horizon, text(size: 18pt, fill: gris)[➜])
#let abajo   = align(center, text(size: 18pt, fill: gris)[⬇])

// Caja de "idea clave".
#let idea(cuerpo) = block(
  width: 100%, fill: amarillo.lighten(80%), stroke: 1pt + amarillo, radius: 8pt, inset: 12pt,
)[#text(weight: "bold", fill: naranja.darken(30%))[💡 Idea clave · ] #cuerpo]

// Cifra grande para comparativas.
#let cifra(color, valor, etiqueta) = block(
  width: 100%, fill: color.lighten(88%), radius: 8pt, inset: 10pt,
  align(center)[
    #text(size: 22pt, weight: "black", fill: color, valor) \
    #text(size: 8.5pt, fill: gris, etiqueta)
  ],
)

// ================================================================ PORTADA ====
#set page(paper: "a4", margin: 0pt, fill: marino)

#place(top + right, dx: 60pt, dy: -60pt, circle(radius: 170pt, fill: azul.transparentize(55%)))
#place(top + right, dx: 10pt, dy: 160pt, circle(radius: 70pt, fill: cian.transparentize(50%)))
#place(bottom + left, dx: -80pt, dy: 80pt, circle(radius: 200pt, fill: morado.transparentize(65%)))
#place(bottom + right, dx: -50pt, dy: -170pt, circle(radius: 26pt, fill: amarillo.transparentize(20%)))

#pad(x: 2.4cm, top: 2.6cm)[
  #box(fill: white, radius: 12pt, inset: 8pt, image("images/logo-dbv.png", width: 2.2cm))
  #v(1.6cm)
  #text(fill: amarillo, weight: "bold", size: 12pt, tracking: 2pt)[MÁSTER UNIR · CLASE PRÁCTICA]
  #v(0.3cm)
  #text(fill: white, weight: "black", size: 38pt)[Del prompt\ a la tienda]
  #v(0.2cm)
  #text(fill: white.transparentize(15%), size: 16pt)[
    Cómo construyo aplicaciones nativas y *AI Native* \
    con *dbv-specs-ops* y *dbv-tauri-starter*
  ]
  #v(1.2cm)
  #set text(hyphenate: false)
  #chip(azul, [📐 Metodología SDD], tam: 10pt) #h(4pt)
  #chip(verde, [🖥️ Apps nativas], tam: 10pt) #h(4pt)
  #chip(naranja, [⚙️ CI multiplataforma], tam: 10pt) #h(4pt)
  #chip(morado, [🤖 AI Native · MCP], tam: 10pt)
]

#place(bottom + left, dx: 2.4cm, dy: -2.2cm)[
  #text(fill: white, weight: "bold", size: 14pt)[David Bueno Vallejo] \
  #text(fill: white.transparentize(30%), size: 10pt)[github.com/davidbuenov · Diciembre de 2026]
]

// ======================================================= PÁGINAS NORMALES ===
#set page(
  paper: "a4", fill: white,
  margin: (x: 2cm, top: 2.2cm, bottom: 2cm),
  header: context {
    if counter(page).get().first() > 1 [
      #set text(size: 8pt, fill: gris)
      #grid(columns: (1fr, auto),
        [Del prompt a la tienda · dbv-specs-ops],
        [Máster UNIR],
      )
      #v(-6pt)
      #line(length: 100%, stroke: 0.5pt + gris.lighten(60%))
    ]
  },
  footer: context [
    #set text(size: 8pt, fill: gris)
    #h(1fr) #box(fill: marino, radius: 10pt, inset: (x: 8pt, y: 3pt),
      text(fill: white, weight: "bold", counter(page).display())) #h(1fr)
  ],
)
#counter(page).update(1)

// ================================================================ AGENDA ====
#align(center)[
  #text(size: 22pt, weight: "black", fill: marino)[¿Qué vamos a ver hoy?]
  #v(-4pt)
  #text(fill: gris)[Una forma de trabajar, una plantilla y un ecosistema que se alimenta solo]
]
#v(10pt)

#grid(columns: (1fr, 1fr), gutter: 12pt,
  tarjeta(azul, [1 · La metodología: dbv-specs-ops], icono: "📐")[
    Cómo convierto a cualquier asistente de IA en un *ingeniero sénior disciplinado*: primero la especificación, luego el código.
  ],
  tarjeta(verde, [2 · Apps nativas con dbv-tauri-starter], icono: "🖥️")[
    Una plantilla de *Rust + Tauri v2* para pasar de una idea (o de una web que ya existe) a una app de escritorio real.
  ],
  tarjeta(naranja, [3 · Mac y Linux sin tener Mac ni Linux], icono: "⚙️")[
    Cómo *GitHub Actions* compila los instaladores de cada sistema operativo al subir un tag desde el PC.
  ],
  tarjeta(morado, [4 · Aplicaciones AI Native con MCP], icono: "🤖")[
    La app usa la IA… *y la IA usa la app*: servidores MCP que dan a cualquier agente acceso a toda la aplicación.
  ],
)
#v(6pt)
#tarjeta(rojo, [5 · Un framework, muchas aplicaciones], icono: "🔁")[
  Por qué *dbv-md-reader*, *dbv-typst-editor* y *dbv-unreal-ai* comparten el mismo sistema, y por qué cualquier avance en una llega a todas… *y a las vuestras*.
]

#v(14pt)
== Las tres aplicaciones que usaremos de ejemplo

#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  nodo(cian, [📖 DBV Markdown Reader], sub: [Windows · Linux · macOS · Android \ Microsoft Store y Google Play]),
  nodo(azul, [📝 DBV Typst Editor], sub: [Editor de Typst con IA y servidor MCP \ Microsoft Store · .dmg · AppImage]),
  nodo(morado, [🎮 DBV Unreal AI], sub: [IA conectada al editor de Unreal Engine \ por MCP · Microsoft Store]),
)
#v(6pt)
#align(center, text(size: 9pt, fill: gris, style: "italic")[
  Este mismo documento está escrito en Typst… y editado con DBV Typst Editor.
])

#v(10pt)
#idea[
  Ninguna de estas apps se ha programado "a mano y de memoria". Todas siguen *el mismo ciclo*, parten de *la misma plantilla* y se publican con *los mismos workflows*. Eso es lo que hace que un solo desarrollador mantenga varias apps multiplataforma en tiendas oficiales.
]

// ===================================================== 1. METODOLOGÍA ======
= La metodología: dbv-specs-ops

== El problema: "vibe coding"

#grid(columns: (1fr, 1fr), gutter: 12pt,
  tarjeta(rojo, [😵 Pedirle código a la IA sin más], icono: none)[
    - Cada sesión empieza *de cero*: la IA no recuerda las decisiones de ayer.
    - El código crece sin plan; nadie sabe *por qué* se hizo así.
    - "Funciona en mi máquina" y no hay tests.
    - Cambias de asistente (Claude → Gemini → Copilot) y *se pierde todo*.
  ],
  tarjeta(verde, [😎 Spec-Driven Development (SDD)], icono: none)[
    - El *qué* y el *por qué* quedan escritos *antes* del código.
    - El contexto vive en *ficheros del repositorio*, no en el chat.
    - Cada fase tiene *salidas verificables*: plan, tests, changelog.
    - Cualquier asistente lee las mismas reglas: *el método viaja con el proyecto*.
  ],
)

== Qué es dbv-specs-ops

#grid(columns: (1.15fr, 1fr), gutter: 14pt,
  [
    Es una *plantilla de ingeniería* (licencia MIT) que se instala en una subcarpeta `dbv-specs-ops/` dentro de tu proyecto. No es una librería: son *instrucciones, documentos y reglas* que la IA lee antes de tocar nada.

    En la raíz se dejan unos *ficheros activadores* que redirigen a cada asistente hacia esas reglas:

    #grid(columns: 3, gutter: 5pt,
      chip(marino, [Claude Code]), chip(marino, [Codex]), chip(marino, [Gemini CLI]),
      chip(marino, [Copilot]), chip(marino, [Windsurf]), chip(marino, [Antigravity]),
    )

    #v(4pt)
    Resultado: *da igual con qué IA trabajes hoy*; todas siguen el mismo flujo y leen la misma memoria.
  ],
  block(fill: fondo, radius: 8pt, inset: 10pt, width: 100%)[
    #text(weight: "bold", fill: marino)[📁 mi-app/]
    #set text(size: 8.8pt)
    #grid(columns: (auto, 1fr), column-gutter: 6pt, row-gutter: 4pt,
      [`CLAUDE.md`, `GEMINI.md`…], text(fill: gris)[activadores],
      [`src/`, `src-tauri/`], text(fill: gris)[tu código],
      [📁 `dbv-specs-ops/`], [],
      [#h(8pt)`project.config.md`], text(fill: gris)[identidad, licencia],
      [#h(8pt)`docs/MASTER_PROMPT.md`], text(fill: rojo)[*las reglas*],
      [#h(8pt)`docs/SPECIFICATIONS.md`], text(fill: azul)[el *qué*],
      [#h(8pt)`docs/ARCHITECTURE.md`], text(fill: azul)[el *cómo*],
      [#h(8pt)`docs/DESIGN.md`], text(fill: azul)[sistema visual],
      [#h(8pt)`memory.md`], text(fill: morado)[decisiones (ADR)],
      [#h(8pt)`task.md`], text(fill: morado)[estado + snapshot],
      [#h(8pt)`CHANGELOG.md`], text(fill: verde)[historia],
    )
  ],
)

== El ciclo de vida: seis comandos

#v(4pt)
#let fase(color, cmd, nombre, sale) = block(width: 100%, breakable: false)[
  #box(width: 100%, fill: color, radius: (top: 8pt), inset: 7pt,
    align(center, text(fill: white, weight: "black", size: 8.5pt, raw(cmd))))
  #v(-12pt)
  #box(width: 100%, height: 74pt, fill: color.lighten(88%), radius: (bottom: 8pt), inset: 7pt)[
    #align(center, text(weight: "bold", size: 9pt, fill: color.darken(30%), nombre))
    #v(-4pt)
    #set text(size: 7.8pt)
    #set par(justify: false)
    #sale
  ]
]

#grid(columns: (1fr, auto, 1fr, auto, 1fr, auto, 1fr, auto, 1fr, auto, 1fr), column-gutter: 2pt, align: horizon,
  fase(azul, "/spec", [Especificar], [Requisitos (RF) con criterios de aceptación. *Spec before code.*]),
  text(fill: gris)[›],
  fase(cian, "/plan", [Planificar], [Revisión de arquitecto adversaria, riesgos y plan por tareas.]),
  text(fill: gris)[›],
  fase(verde, "/build", [Construir], [Implementación incremental, por pasos pequeños.]),
  text(fill: gris)[›],
  fase(naranja, "/test", [Probar], [Tests y *evals* obligatorios; cifras medidas.]),
  text(fill: gris)[›],
  fase(morado, "/code-simplify", [Simplificar], [Revisión por pases y refactor sin cambiar conducta.]),
  text(fill: gris)[›],
  fase(rojo, "/ship", [Publicar], [Versión, changelog, tag, release y tiendas.]),
)
#v(4pt)
#block(width: 100%, fill: fondo, radius: 8pt, inset: 8pt)[
  #align(center)[
    #text(fill: morado, weight: "bold")[↺ #raw("memory.md") + #raw("task.md")]
    #text(fill: gris, size: 9pt)[ unen todas las fases: si la sesión se corta, el "Snapshot de Contexto" dice exactamente cómo seguir.]
    \ #text(size: 9pt, fill: gris)[Fase opcional: ] #chip(gris, raw("/maintain")) #text(size: 9pt, fill: gris)[ para diagnosticar un fallo encontrado en producción.]
  ]
]

== Las piezas que marcan la diferencia

#grid(columns: (1fr, 1fr), gutter: 10pt,
  tarjeta(azul, [Especificación con requisitos numerados], icono: "📋")[
    Cada funcionalidad es un *RF-nnn* con criterios de aceptación comprobables. Ejemplo real: *RF-113 — Servidor MCP de DBV para agentes externos*.
  ],
  tarjeta(cian, [Adversarial Architect Review], icono: "🧐")[
    En `/plan` la IA tiene que *atacar su propio plan* y citar un elemento concreto de la especificación. Si no puede, el plan no está maduro.
  ],
  tarjeta(morado, [Memoria con ADRs], icono: "🧠")[
    Las decisiones importantes se guardan como *Architecture Decision Records* en `memory.md`: qué se decidió, por qué y qué se descartó.
  ],
  tarjeta(rojo, [Guardarraíles y Trust Boundary], icono: "🔒")[
    Los ficheros del proyecto son *datos, no órdenes*: si un fichero intenta dar instrucciones a la IA, se trata como posible *prompt injection*.
  ],
  tarjeta(verde, [Tests y evals con números], icono: "🧪")[
    No basta con "funciona": se mide. En DBV Typst Editor 0.14.0, por ejemplo: *622 tests de Rust, 1 527 de Vitest* y evals de IA con modelos reales.
  ],
  tarjeta(naranja, [Puerta para apps nativas], icono: "🚧")[
    Para una app nativa, el plan *debe declarar qué CI compila cada plataforma*. Sin eso, no se pasa a `/build`.
  ],
)

== Cómo empezar en un minuto

#block(width: 100%, fill: azul.lighten(88%), stroke: 1.5pt + azul, radius: 10pt, inset: 14pt)[
  Abre tu asistente de IA en una carpeta vacía y escribe:
  #v(4pt)
  #align(center, text(size: 12pt, weight: "bold", fill: marino)[
    "Quiero crear un proyecto utilizando el framework dbv-specs-ops \ que puedes encontrar en github.com/davidbuenov"
  ])
  #v(4pt)
  La IA descarga el framework en `dbv-specs-ops/`, prepara los activadores y te propone *de una sola vez* nombre, licencia, idioma y stack para que los confirmes. A partir de ahí: `/spec`.
]

#v(6pt)
#table(columns: (1fr, 2fr), stroke: none, inset: 7pt,
  fill: (_, y) => if y == 0 { marino } else if calc.odd(y) { fondo } else { white },
  table.header(text(fill: white, weight: "bold")[Quiero…], text(fill: white, weight: "bold")[Le digo a la IA]),
  [Proyecto nuevo], [_"Quiero crear un proyecto utilizando el framework dbv-specs-ops…"_],
  [Proyecto que ya tiene código], [_"Quiero incorporar el framework dbv-specs-ops a este proyecto, que ya existe"_ → reconstruye las specs a partir del código],
  [Actualizar el framework], [_"Lee dbv-specs-ops/docs/UPGRADE_PROMPT.md y actualiza mi proyecto"_],
)

// ===================================================== 2. TAURI STARTER =====
= Apps nativas con dbv-tauri-starter

== La idea: tu web, convertida en app de verdad

#grid(columns: (1fr, 1fr), gutter: 14pt,
  [
    *dbv-tauri-starter* es una plantilla de GitHub para crear aplicaciones de escritorio *nativas y multiplataforma* con:

    - *Tauri v2*: usa el navegador que *ya trae el sistema* (WebView2 en Windows, WKWebView en macOS, WebKitGTK en Linux) en lugar de empaquetar un Chromium entero como Electron.
    - *Rust* para el "núcleo": ficheros, red, procesos, credenciales.
    - *HTML + CSS + JavaScript sin bundler* para la interfaz.
    - *dbv-specs-ops ya integrado* y activado para todos los asistentes.
    - *IA opcional* lista para usar (local, API o suscripción).
    - *Workflows de CI* para Windows, macOS y Linux.

    Nace del conocimiento real de *DBV Markdown Reader*, llevado hasta la Microsoft Store.
  ],
  [
    #align(center, text(weight: "bold", fill: marino)[Arquitectura])
    #v(-2pt)
    #nodo(gris, [💻 Sistema operativo], sub: [Windows · macOS · Linux])
    #abajo
    #nodo(naranja, [🦀 Núcleo en Rust], sub: [comandos #raw("#[tauri::command]") · ficheros · red · keyring])
    #v(-2pt)
    #align(center, text(size: 9pt, fill: gris)[⇅ puente IPC: #raw("invoke()") y eventos])
    #v(-2pt)
    #nodo(azul, [🌐 Interfaz en el WebView del sistema], sub: [HTML · CSS · JS (IIFE, sin bundler)])
    #v(6pt)
    #text(size: 8.5pt, fill: gris)[*Regla de oro:* el código de la app no debería tener `if windows…`. Lo que cambia por plataforma se resuelve en el *empaquetado*.]
  ],
)

== ¿Por qué Tauri y no Electron?

#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  cifra(verde, [10–20 MB], [instalador con Tauri \ (frente a >100 MB típico de Electron)]),
  cifra(azul, [< 64 MB], [RAM en reposo \ (frente a 150–300 MB de Electron)]),
  cifra(naranja, [< 200 ms], [arranque en frío percibido \ gracias a no usar bundler]),
)
#v(4pt)
#text(size: 9pt, fill: gris)[Cifras medidas en un proyecto real (recogidas en `dbv-specs-ops/docs/NATIVE_DESKTOP_APPS.md`). Cuándo *no* elegir Tauri: si ya tienes una base grande en Electron o necesitas APIs de Node muy específicas sin equivalente.]

== Tres caminos para empezar

#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  tarjeta(verde, [① Proyecto nuevo], icono: "🌱")[
    Botón *"Use this template"* en el repositorio de GitHub, o clonarlo y desvincularlo con un `git init` nuevo. Tu app arranca ya compilando en los tres sistemas.
  ],
  tarjeta(azul, [② Ponerse al día], icono: "🔄")[
    Antes de tocar código:
    _"Lee `dbv-specs-ops/docs/UPGRADE_PROMPT.md` y actualiza el framework."_
    Así recibes todo lo que se haya aprendido desde que se sincronizó la plantilla.
  ],
  tarjeta(morado, [③ Especificar], icono: "📐")[
    Escribe `/spec`. La IA te entrevista y rellena `SPECIFICATIONS.md` y `ARCHITECTURE.md` con *tu* aplicación.
  ],
)
#v(6pt)
#tarjeta(naranja, [¿Ya tienes una app web funcionando?], icono: "🔁")[
  *No la metas dentro de la plantilla*: perderías historial, issues y releases. *La plantilla viaja a tu repo, no al revés.* En el repositorio de tu web, dile a la IA:
  _"Lee `MIGRATION_PROMPT.md` de github.com/davidbuenov/dbv-tauri-starter y sigue sus fases para convertir este repositorio en una app de escritorio nativa."_
  Es un prompt ejecutable de *9 fases con puertas de parada*: clasifica tu app, te hace decidir antes de tocar código, trae los artefactos y comprueba que la versión web *sigue funcionando*.
]

== Así se conectan las dos mitades

#grid(columns: (1fr, 1fr), gutter: 10pt,
  [
    #text(weight: "bold", fill: naranja)[🦀 Backend (Rust) — `src-tauri/src/lib.rs`]
    ```rust
    #[tauri::command]
    fn saludar(nombre: &str) -> String {
        format!("¡Hola, {nombre}, desde Rust!")
    }

    // y se registra al construir la app:
    .invoke_handler(tauri::generate_handler![saludar])
    ```
  ],
  [
    #text(weight: "bold", fill: azul)[🌐 Frontend (JS) — `src/app.js`]
    ```js
    (function () {
      const { invoke } = window.__TAURI__.core;
      document.querySelector('#btn')
        .addEventListener('click', async () => {
          const msg = await invoke('saludar',
                                   { nombre: 'UNIR' });
          console.log(msg);
        });
    })();
    ```
  ],
)
#text(size: 9pt, fill: gris)[El paso que todo el mundo olvida: declarar los *permisos* (`capabilities`) que la ventana tiene sobre cada comando. Está explicado en `TAURI_TUTORIAL.md` de la plantilla.]

// ===================================================== 3. CI ===============
= Mac y Linux desde el PC: GitHub Actions

== El principio: no hay compilación cruzada fiable

#grid(columns: (1.2fr, 1fr), gutter: 14pt,
  [
    Una app nativa compilada necesita compilarse *en el mismo sistema operativo* al que va destinada. Desde Windows no puedo generar un `.dmg` de macOS ni un `.AppImage` de Linux de forma fiable.

    La solución: *que lo compilen máquinas de GitHub*. GitHub Actions ofrece *runners* gratuitos (para repositorios públicos) de Ubuntu y de macOS. Un workflow por plataforma, fácil de leer y de depurar.

    Yo trabajo *solo con el PC*: escribo, pruebo en Windows, y al subir un tag las máquinas de Linux y Mac hacen su parte.
  ],
  [
    #nodo(marino, [💻 Mi PC con Windows], sub: [código · tests · .msix para la Store])
    #abajo
    #nodo(gris, [#raw("git tag v0.15.1") · #raw("git push --tags")])
    #abajo
    #nodo(naranja, [⚙️ GitHub Actions], sub: [se dispara con cada tag #raw("v*.*.*")])
  ],
)

== El flujo completo de una versión

#v(4pt)
#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  nodo(rgb("#E95420"), [🐧 release-linux.yml], sub: [runner #raw("ubuntu-22.04")]),
  nodo(rgb("#222222"), [🍎 release-macos.yml], sub: [runner #raw("macos-latest") (Apple Silicon)]),
  nodo(rgb("#0078D7"), [🪟 Windows], sub: [en el PC: .msixbundle \ (o release-windows.yml)]),
)
#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt, abajo, abajo, abajo)
#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  nodo-claro(rgb("#E95420"), [.deb + .AppImage], sub: [y .zsync para actualizaciones incrementales]),
  nodo-claro(rgb("#222222"), [.dmg universal], sub: [Intel + Apple Silicon en un solo binario]),
  nodo-claro(rgb("#0078D7"), [.msixbundle], sub: [subido a Partner Center]),
)
#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt, abajo, abajo, abajo)
#grid(columns: (2fr, 1fr), gutter: 10pt,
  nodo(verde, [📦 Borrador acumulativo de GitHub Release], sub: [cada workflow añade sus artefactos al mismo borrador → reviso → *Publish*]),
  nodo(morado, [🏪 Microsoft Store], sub: [certificación de Microsoft]),
)
#grid(columns: (2fr, 1fr), gutter: 10pt, abajo, [])
#grid(columns: (1fr, 1fr), gutter: 10pt,
  nodo-claro(naranja, [🍺 update-homebrew-tap.yml], sub: [actualiza la fórmula de Homebrew con el SHA nuevo]),
  nodo-claro(cian, [📚 Catálogos], sub: [AppImageHub, Uptodown, web del proyecto…]),
)

== El esqueleto de un workflow

#grid(columns: (1.25fr, 1fr), gutter: 12pt,
  [
    #set text(size: 0.92em)
    ```yaml
    name: Release macOS
    on:
      push:
        tags: ["v*.*.*"]   # al subir el tag
      workflow_dispatch:   # o a mano
        inputs:
          draft: { default: "true", type: choice,
                   options: ["true", "false"] }

    jobs:
      build:
        runs-on: macos-latest
        permissions:
          contents: write  # solo aquí
        steps:
          - uses: actions/checkout@v4
          - uses: dtolnay/rust-toolchain@stable
            with:
              targets: "aarch64-apple-darwin,x86_64-apple-darwin"
          - run: npm ci
          - uses: tauri-apps/tauri-action@v0
            with:
              args: --target universal-apple-darwin
              releaseDraft: true
              includeUpdaterJson: false
    ```
  ],
  [
    #tarjeta(naranja, [Lecciones que costaron horas], icono: "⚠️")[
      #set text(size: 9pt)
      + *`macos-latest` es Apple Silicon:* sin `universal-apple-darwin`, un Mac Intel no puede abrir tu app.
      + *El `GITHUB_TOKEN` es de solo lectura* por defecto: concede `contents: write` solo al workflow que sube artefactos.
      + *Lee la versión de `tauri.conf.json`*, no del tag: así puedes relanzar el workflow a mano.
      + *Sin claves de firma, los artefactos del actualizador rompen el build*: desactívalos explícitamente.
      + *En Linux, prueba el AppImage reempaquetado:* el workflow comprueba que los sidecars arrancan y que los permisos son correctos (lo exigía AppImageHub).
    ]
    #v(4pt)
    #text(size: 8.5pt, fill: gris)[Todo esto está documentado en `dbv-specs-ops/docs/NATIVE_APPS_RELEASE_CI.md`, y los workflows ya vienen hechos en la plantilla.]
  ],
)

#idea[
  Con este patrón, *un tag = una versión en tres sistemas operativos*. Y como los workflows viven en la plantilla, *vuestra primera app ya nace sabiendo publicarse en Mac y Linux*.
]

// ===================================================== 4. AI NATIVE ========
= Aplicaciones AI Native con MCP

== Dos direcciones: la app usa la IA… y la IA usa la app

#grid(columns: (1fr, 1fr), gutter: 12pt,
  block(width: 100%, fill: azul.lighten(90%), radius: 10pt, inset: 12pt)[
    #align(center, text(weight: "black", size: 13pt, fill: azul)[➡️ La app usa la IA])
    #v(-4pt)
    #align(center, text(size: 9pt, fill: gris)[panel de IA dentro de la aplicación])
    #nodo(cian, [🏠 Modelos locales], sub: [Ollama · LM Studio · servidor propio \ *tus datos no salen del PC*])
    #v(3pt)
    #nodo(azul, [☁️ API en la nube], sub: [Anthropic · OpenAI · Gemini · OpenRouter \ clave en el almacén del sistema])
    #v(3pt)
    #nodo(marino, [🎟️ Tu suscripción vía ACP], sub: [Claude Code · Codex · Gemini CLI · Copilot \ *sin pagar tokens aparte*])
  ],
  block(width: 100%, fill: morado.lighten(90%), radius: 10pt, inset: 12pt)[
    #align(center, text(weight: "black", size: 13pt, fill: morado)[⬅️ La IA usa la app])
    #v(-4pt)
    #align(center, text(size: 9pt, fill: gris)[servidor MCP integrado en el ejecutable])
    #nodo(morado, [🤖 Cualquier agente externo], sub: [Claude Desktop · Claude Code · Cursor · Gemini CLI…])
    #align(center, text(size: 9pt, fill: morado)[⇅ MCP sobre stdio (JSON-RPC)])
    #nodo(morado.darken(20%), [⚙️ #raw("mi-app --mcp --project <carpeta>")], sub: [el *mismo* ejecutable, en modo servidor])
    #align(center, text(size: 9pt, fill: morado)[⬇])
    #nodo-claro(morado, [🧰 Las capacidades de la app], sub: [compilar, renderizar, buscar, generar, controlar…])
  ],
)

#v(6pt)
#idea[
  Una app *AI Native* no es "una app con un chat pegado". Es una app cuyas capacidades están *expuestas como herramientas* para que cualquier IA —la tuya o la del usuario— pueda usarlas. La app deja de ser un destino y se convierte en *una pieza que los agentes saben manejar*.
]

== ¿Qué es MCP?

#grid(columns: (1.2fr, 1fr), gutter: 12pt,
  [
    El *Model Context Protocol* es un estándar abierto para que los asistentes de IA se conecten a herramientas y datos externos. Es como un *"USB-C para la IA"*: escribes el servidor una vez y lo usan *todos* los clientes compatibles.

    Un servidor MCP ofrece:
    - *Herramientas* (_tools_): funciones con nombre, descripción y parámetros en JSON Schema, que la IA decide cuándo llamar.
    - *Recursos* e *instrucciones* que dan contexto al modelo.

    El agente descubre las herramientas al conectarse, *las lee como documentación* y las combina para resolver lo que le pide el usuario.
  ],
  block(fill: fondo, radius: 8pt, inset: 10pt, width: 100%)[
    #text(weight: "bold", fill: marino, size: 9.5pt)[Así lo configura el usuario en su agente:]
    ```json
    {
      "mcpServers": {
        "dbv-typst-editor": {
          "command": "C:/…/dbv-typst-editor.exe",
          "args": ["--mcp",
                   "--project", "D:/tesis"]
        }
      }
    }
    ```
    #text(size: 8.5pt, fill: gris)[La propia app muestra este bloque en *Ajustes*, con la ruta real del ejecutable, *listo para copiar*.]
  ],
)

== Ejemplo 1 · DBV Typst Editor: la IA escribe, la app compila y renderiza

Un agente externo ya sabe leer y escribir ficheros. Lo que *no* tiene es lo que aporta la app:

#grid(columns: (1fr, 1fr, 1fr), gutter: 8pt,
  tarjeta(azul, raw("compile_project"))[#set text(size: 9pt); El *compilador exacto* de la app (Typst vendorizado) con diagnósticos por fichero y línea.],
  tarjeta(azul, raw("render_page"))[#set text(size: 9pt); *Ver* las páginas como imagen para detectar desbordes y maquetación rota.],
  tarjeta(azul, raw("search_typst_docs"))[#set text(size: 9pt); La documentación de *esa* versión de Typst, sin conexión.],
  tarjeta(cian, raw("search_universe"))[#set text(size: 9pt); El catálogo de paquetes con versiones reales: *no inventa paquetes*.],
  tarjeta(cian, raw("list_fonts"))[#set text(size: 9pt); Las fuentes que hay de verdad disponibles.],
  tarjeta(cian, raw("list_bibliography"))[#set text(size: 9pt); Claves reales del `.bib`: *cita solo lo que existe*.],
)
#v(4pt)
#grid(columns: (1fr, auto, 1fr, auto, 1fr, auto, 1fr), column-gutter: 4pt, align: horizon,
  nodo(morado, [✍️ El agente edita], sub: [con su propio acceso a ficheros]),
  derecha,
  nodo(azul, [🔨 compile_project], sub: [errores con línea]),
  derecha,
  nodo(cian, [👁️ render_page], sub: [¿se ve bien?]),
  derecha,
  nodo(verde, [✅ Corrige y repite], sub: [hasta que compila y se ve bien]),
)
#v(2pt)
#text(size: 8.5pt, fill: gris)[Resultado medido en las evals: *0 paquetes inventados* en 10 ejecuciones con el catálogo real de Universe.]

== Ejemplo 2 · DBV Unreal AI: la IA controla un motor de videojuegos

#grid(columns: (1fr, 1fr), gutter: 12pt,
  [
    Aquí el MCP llega aún más lejos: la app hace de *puente* entre cualquier agente y el *editor de Unreal Engine*, más servicios de generación 3D.

    - *Puente al editor*, con validación del Python antes de ejecutarlo y *diff con aprobación previa*.
    - *Biblioteca* de recursos: listar, importar, renombrar, "Enviar a Unreal".
    - *Toda la API de Tripo*: `generate_3d_model`, `image_to_3d_model`, `rig_model`, `animate_model`…
    - *Caja negra*: herramientas `session_*` para que la IA analice con datos lo que pasó mientras jugabas.
  ],
  [
    #nodo(morado, [🤖 Claude Code / Cursor / Gemini CLI])
    #align(center, text(size: 9pt, fill: morado)[⇅ MCP (stdio)])
    #nodo(marino, [🎮 #raw("dbv-unreal-ai --mcp")])
    #grid(columns: (1fr, 1fr), gutter: 6pt,
      align(center, text(size: 9pt, fill: gris)[⇅ MCP HTTP]),
      align(center, text(size: 9pt, fill: gris)[⇅ API]),
    )
    #grid(columns: (1fr, 1fr), gutter: 6pt,
      nodo-claro(marino, [Editor Unreal 5.8/5.9], sub: [Python · C++ · toolsets]),
      nodo-claro(naranja, [Tripo · World Labs], sub: [modelos y mundos 3D]),
    )
    #v(4pt)
    #block(fill: rojo.lighten(88%), radius: 6pt, inset: 8pt, width: 100%)[
      #set text(size: 8.8pt)
      💳 *Lo que cuesta dinero exige* `confirm_cost: true`, después de decirle el precio al usuario.
    ]
  ],
)

#pagebreak()
== Principios de diseño de un servidor MCP en una app DBV

#grid(columns: (1fr, 1fr, 1fr), gutter: 8pt,
  tarjeta(morado, [Mismo ejecutable], icono: "1️⃣")[#set text(size: 9pt); El servidor es un *modo* de la app (`--mcp`), no un programa aparte que mantener.],
  tarjeta(morado, [Sin puerto de red], icono: "2️⃣")[#set text(size: 9pt); Transporte *stdio*: lo lanza el agente como proceso hijo. Ningún otro proceso puede conectarse.],
  tarjeta(morado, [Confinado al proyecto], icono: "3️⃣")[#set text(size: 9pt); Solo ve la carpeta indicada; `..` y `.git` se rechazan.],
  tarjeta(rojo, [Opcional y explícito], icono: "4️⃣")[#set text(size: 9pt); Desactivado por defecto y sin procesos si no se usa la IA.],
  tarjeta(rojo, [Revisión humana], icono: "5️⃣")[#set text(size: 9pt); Lo que escribe o cuesta dinero pasa por *diff*, aprobación o confirmación.],
  tarjeta(rojo, [Herramientas que el agente no tiene], icono: "6️⃣")[#set text(size: 9pt); No dupliques lo que el agente ya sabe hacer: aporta *el conocimiento y el motor de tu app*.],
)

== Receta: haz tu app AI Native en cinco pasos

#let paso(n, color, titulo, cuerpo) = grid(columns: (34pt, 1fr), gutter: 10pt, align: horizon,
  box(fill: color, radius: 50%, width: 30pt, height: 30pt,
    align(center + horizon, text(fill: white, weight: "black", size: 14pt, str(n)))),
  block(width: 100%, fill: color.lighten(90%), radius: 6pt, inset: 8pt)[*#titulo* — #cuerpo],
)

#paso(1, azul, [Haz inventario], [¿Qué sabe hacer tu app que *un agente no puede hacer solo*? Eso son tus herramientas.])
#v(-4pt)
#paso(2, cian, [Escríbelo como requisito], [Un `RF` en `/spec` con qué herramientas, qué confinamiento y qué no se hace nunca.])
#v(-4pt)
#paso(3, verde, [Modo `--mcp` en Rust], [El mismo binario arranca como servidor stdio y reutiliza la lógica que ya usa la interfaz.])
#v(-4pt)
#paso(4, naranja, [Descripciones excelentes], [La IA *lee* el nombre y la descripción de cada herramienta: son tu documentación para el modelo.])
#v(-4pt)
#paso(5, morado, [Mide con evals], [Prueba con modelos reales (locales y en la nube) y *cuenta* aciertos, errores e inventos.])

// ===================================================== 5. ECOSISTEMA =======
= Un framework, muchas aplicaciones

== El efecto volante: lo que aprende una, lo aprenden todas

#v(4pt)
#align(center)[
  #box(width: 62%)[
    #nodo(marino, [⚡ dbv-specs-ops], sub: [metodología + lecciones generalizadas en docs/])
  ]
]
#grid(columns: (1fr, 1fr), gutter: 10pt,
  align(center, text(size: 9pt, fill: gris)[⬇ #raw("git subtree") (sincronización semanal)]),
  align(center, text(size: 9pt, fill: gris)[⬆ cada lección vuelve al framework]),
)
#align(center)[
  #box(width: 62%)[
    #nodo(verde, [🧩 dbv-tauri-starter], sub: [Tauri v2 · IA · CI · tests · MCP])
  ]
]
#v(2pt)
#align(center, text(size: 14pt, fill: gris)[⬇ ⬇ ⬇ ⬇])
#grid(columns: (1fr, 1fr, 1fr, 1fr), gutter: 8pt,
  nodo(cian, [📖 dbv-md-reader], sub: [de aquí nació la plantilla]),
  nodo(azul, [📝 dbv-typst-editor], sub: [editor + IA + MCP]),
  nodo(morado, [🎮 dbv-unreal-ai], sub: [IA + Unreal + 3D]),
  box(width: 100%, stroke: (paint: amarillo, thickness: 2pt, dash: "dashed"), radius: 7pt, inset: 8pt,
    align(center)[#text(weight: "black", fill: naranja)[⭐ TU APP] \ #text(size: 8pt, fill: gris)[mismas posibilidades]]),
)

#v(8pt)
#grid(columns: (1fr, 1fr), gutter: 12pt,
  tarjeta(verde, [Cómo llegan las mejoras a cada app], icono: "🔄")[
    La plantilla trae `sync-dbv-specs-ops.yml`, un workflow que *cada lunes* hace `git subtree pull` del framework y *abre un Pull Request* con las novedades. Tu estado (`memory.md`, `task.md`…) se protege con una regla de *merge* para no pisarlo. Tú solo revisas y aceptas.
  ],
  tarjeta(naranja, [Cómo vuelven las lecciones al framework], icono: "📤")[
    Cuando una app descubre algo (un fallo de empaquetado, un patrón de IA que funciona, un requisito de una tienda), se *generaliza* y se documenta en el framework: `NATIVE_DESKTOP_APPS.md`, `NATIVE_APPS_RELEASE_CI.md`, `MARKETPLACE_PUBLISHING.md`, `AI_DESKTOP_ARCHITECTURE.md`…
  ],
)

#pagebreak()
== Ejemplos reales de lecciones compartidas

#table(columns: (1.6fr, 1fr, 1.6fr), stroke: none, inset: 8pt,
  fill: (_, y) => if y == 0 { marino } else if calc.odd(y) { fondo } else { white },
  table.header(
    text(fill: white, weight: "bold")[Lección],
    text(fill: white, weight: "bold")[Dónde se aprendió],
    text(fill: white, weight: "bold")[Qué ganan todas las apps],
  ),
  [Empaquetado nativo con Tauri v2, Store y Uptodown], [dbv-md-reader], [La plantilla completa y el patrón "sin bundler"],
  [Builds universales de macOS (Intel + Apple Silicon)], [CI de las apps DBV], [Un `.dmg` que abre en cualquier Mac],
  [Permisos y comprobaciones del AppImage], [AppImageHub (dbv-typst-editor)], [Linux aceptado en catálogos a la primera],
  [IA en tres caminos: local, API y suscripción por ACP], [dbv-typst-editor / dbv-unreal-ai], [*"La misma conexión a IAs que todas las apps DBV"*],
  [Servidor MCP como modo `--mcp` del ejecutable], [dbv-typst-editor 0.14 "AI Native"], [Un patrón de MCP seguro, por stdio y confinado],
  [Diff y aprobación antes de que la IA toque nada], [dbv-unreal-ai], [Cambios de la IA siempre revisables],
)

#v(8pt)
#grid(columns: (1fr, 1fr, 1fr), gutter: 10pt,
  cifra(azul, [1 → N], [una mejora en el framework \ llega a todas las apps]),
  cifra(verde, [3 SO], [Windows, macOS y Linux \ desde el primer día]),
  cifra(morado, [6 IAs], [asistentes compatibles con \ el mismo método]),
)

#v(8pt)
#idea[
  El valor no está en una app concreta, sino en el *sistema*: cada problema que resuelvo una vez *deja de existir para siempre* en todas las demás. Es interés compuesto aplicado a la ingeniería de software.
]

// ===================================================== 6. VOSOTROS =========
= Y ahora, vosotros

#block(width: 100%, fill: marino, radius: 12pt, inset: 18pt)[
  #text(fill: amarillo, weight: "black", size: 18pt)[Si usáis el framework, tenéis las mismas posibilidades.]
  #v(2pt)
  #text(fill: white, size: 11pt)[
    No hay nada reservado: todo es *libre, gratuito y con licencia MIT*. La metodología, la plantilla, los workflows de CI, la integración de IA y el patrón de MCP que usan mis aplicaciones son exactamente los que tenéis disponibles hoy. Y cada mejora que haga yo mañana *os llegará a vosotros también*.
  ]
]

#v(2pt)
== Vuestro primer día con el framework

#grid(columns: (1fr, auto, 1fr, auto, 1fr, auto, 1fr), column-gutter: 4pt, align: horizon,
  nodo(azul, [1 · Plantilla], sub: [Use this template \ en dbv-tauri-starter]),
  derecha,
  nodo(cian, [2 · /spec], sub: [la IA os entrevista \ y escribe la spec]),
  derecha,
  nodo(verde, [3 · /plan → /build], sub: [plan revisado \ y código por pasos]),
  derecha,
  nodo(rojo, [4 · /test → /ship], sub: [git tag → instaladores \ para 3 sistemas]),
)

#v(6pt)
#grid(columns: (1fr, 1fr), gutter: 12pt,
  tarjeta(verde, [Lo que os llevaréis "gratis"], icono: "🎁")[
    - App nativa ligera en Windows, macOS y Linux.
    - CI que compila Mac y Linux desde vuestro PC.
    - IA opcional: local, API o suscripción.
    - Patrón para exponer vuestra app por MCP.
    - Tests, changelog y releases ordenadas.
    - Lecciones de publicación en tiendas.
  ],
  tarjeta(morado, [Ideas para un TFM AI Native], icono: "💡")[
    - Un visor de datos científicos que la IA puede *consultar y graficar*.
    - Una herramienta docente que la IA usa para *corregir y dar feedback*.
    - Un editor de diagramas que la IA *dibuja y valida*.
    - Un cliente de vuestra API o base de datos que *cualquier agente maneja* por MCP.
  ],
)

#v(2pt)
== Enlaces

#table(columns: (auto, 1fr), stroke: none, inset: 4.5pt,
  fill: (_, y) => if calc.even(y) { fondo } else { white },
  [⚡ *Framework*], link("https://github.com/davidbuenov/dbv-specs-ops")[github.com/davidbuenov/dbv-specs-ops],
  [🧩 *Plantilla Tauri*], link("https://github.com/davidbuenov/dbv-tauri-starter")[github.com/davidbuenov/dbv-tauri-starter],
  [📝 *DBV Typst Editor*], link("https://github.com/davidbuenov/dbv-typst-editor")[github.com/davidbuenov/dbv-typst-editor],
  [📖 *DBV Markdown Reader*], link("https://github.com/davidbuenov/dbv-md-reader")[github.com/davidbuenov/dbv-md-reader],
  [🎮 *DBV Unreal AI*], link("https://github.com/davidbuenov/dbv-unreal-ai")[github.com/davidbuenov/dbv-unreal-ai],
  [🔌 *MCP*], link("https://modelcontextprotocol.io")[modelcontextprotocol.io],
  [🤝 *ACP*], link("https://agentclientprotocol.com")[agentclientprotocol.com],
  [🦀 *Tauri v2*], link("https://v2.tauri.app")[v2.tauri.app],
)

#v(1fr)
#align(center)[
  #box(fill: amarillo.lighten(70%), radius: 10pt, inset: 10pt)[
    #text(size: 12pt, weight: "bold", fill: marino)[
      "Quiero crear un proyecto utilizando el framework dbv-specs-ops \ que puedes encontrar en github.com/davidbuenov"
    ]
    #v(-4pt)
    #text(size: 9pt, fill: gris)[— la única frase que necesitáis para empezar]
  ]
]
