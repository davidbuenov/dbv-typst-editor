// ============================================================================
//  Clase Máster UNIR — Cómo construyo aplicaciones nativas y AI Native
//  con dbv-specs-ops + dbv-tauri-starter
//  Autor: David Bueno Vallejo · Licencia MIT
//  Paquetes de Typst Universe: fletcher (diagramas con flechas) y codly
//  (bloques de código). Tras la primera compilación quedan en la caché local
//  y el documento compila sin conexión.
// ============================================================================

#import "@preview/fletcher:0.6.0" as fletcher: diagram, node, edge
#import "@preview/codly:2.0.0" as codly
#import "@preview/codly-languages:0.1.10": codly-languages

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

// Bloques de código con codly: tema claro, icono del lenguaje y números de línea.
#show: codly.lang-set_(languages: codly-languages)
#show: codly.theme("github-light", accent: rgb("#1d6fd6"))
#show raw.where(block: true): set text(size: 8pt)
#show raw.where(block: true): codly.new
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

// Nodos para los diagramas de fletcher (relleno sólido o claro con borde).
#let fn(pos, color, titulo, sub: none, name: none, width: 3.6cm, ..args) = node(
  pos,
  box(width: width - 14pt, {
    set par(justify: false)
    text(fill: white, weight: "bold", size: 9.5pt, titulo)
    if sub != none { linebreak(); text(fill: white.transparentize(12%), size: 7.6pt, sub) }
  }),
  fill: color, stroke: none, shape: "rect", corner-radius: 6pt, inset: 7pt,
  name: name, ..args,
)
#let fn-claro(pos, color, titulo, sub: none, name: none, width: 3.6cm, ..args) = node(
  pos,
  box(width: width - 14pt, {
    set par(justify: false)
    text(fill: color.darken(30%), weight: "bold", size: 9.5pt, titulo)
    if sub != none { linebreak(); text(fill: gris, size: 7.6pt, sub) }
  }),
  fill: color.lighten(88%), stroke: 1.2pt + color, shape: "rect", corner-radius: 6pt, inset: 7pt,
  name: name, ..args,
)
// Arista con etiqueta pequeña sobre fondo blanco.
#let fe(..args, stroke: 1.1pt + gris) = edge(..args, stroke: stroke, label-fill: white)
#let et(cuerpo) = text(size: 7.8pt, fill: gris, cuerpo)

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

#v(2pt)
#let fase(pos, color, cmd, nombre, sale, name) = node(
  pos,
  box(width: 5.1cm - 16pt, {
    set par(justify: false)
    box(fill: color, radius: 10pt, inset: (x: 7pt, y: 3pt), text(fill: white, weight: "black", size: 8.5pt, raw(cmd)))
    h(5pt)
    text(weight: "bold", size: 9.5pt, fill: color.darken(30%), nombre)
    linebreak()
    text(size: 7.8pt, sale)
  }),
  fill: color.lighten(90%), stroke: 1.2pt + color, shape: "rect", corner-radius: 8pt,
  inset: 8pt, name: name,
)
#align(center, diagram(
  spacing: (6mm, 8mm),
  fase((0, 0), azul, "/spec", [Especificar], [Requisitos (RF) con criterios de aceptación. *Spec before code.*], <spec>),
  fase((1, 0), cian, "/plan", [Planificar], [Revisión de arquitecto adversaria, riesgos y plan por tareas.], <plan>),
  fase((2, 0), verde, "/build", [Construir], [Implementación incremental, por pasos pequeños.], <build>),
  fase((2, 2), naranja, "/test", [Probar], [Tests y *evals* obligatorios; cifras medidas.], <test>),
  fase((1, 2), morado, "/code-simplify", [Simplificar], [Revisión por pases; refactor sin cambiar la conducta.], <simp>),
  fase((0, 2), rojo, "/ship", [Publicar], [Versión, changelog, tag, release y tiendas.], <ship>),
  node((1, 1), {
    text(fill: white, weight: "bold", size: 9.5pt)[🧠 #raw("memory.md") + #raw("task.md")]
    linebreak()
    text(fill: white, size: 7.6pt)[decisiones (ADR) y "Snapshot de Contexto": \ si la sesión se corta, se sigue desde aquí]
  }, fill: marino, stroke: none, shape: "rect", corner-radius: 8pt, inset: 8pt, width: 6.2cm, name: <mem>),
  fe(<spec>, <plan>, "-|>"),
  fe(<plan>, <build>, "-|>"),
  fe(<build>, <test>, "-|>", et[código \ listo]),
  fe(<test>, <simp>, "-|>"),
  fe(<simp>, <ship>, "-|>"),
  fe(<ship>, <spec>, "-|>", et[siguiente \ versión], stroke: 1.6pt + rojo),
  fe(<mem>, <plan>, "<|-|>", stroke: (paint: morado, thickness: 1pt, dash: "dashed")),
  fe(<mem>, <simp>, "<|-|>", stroke: (paint: morado, thickness: 1pt, dash: "dashed")),
))
#align(center, text(size: 9pt, fill: gris)[
  Fase opcional: #chip(gris, raw("/maintain")) para diagnosticar un fallo encontrado en producción y devolverlo al ciclo.
])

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
    #align(center, diagram(
      spacing: (4mm, 9mm),
      fn((0, 0), gris, [💻 Sistema operativo], sub: [Windows · macOS · Linux], name: <so>, width: 7.4cm),
      fn((0, 1), naranja, [🦀 Núcleo en Rust], sub: [comandos #raw("#[tauri::command]") · ficheros · red · keyring], name: <rust>, width: 7.4cm),
      fn((0, 2), azul, [🌐 Interfaz en el WebView del sistema], sub: [HTML · CSS · JS (IIFE, sin bundler)], name: <web>, width: 7.4cm),
      fe(<so>, <rust>, "-|>", et[arranca]),
      fe(<web>, <rust>, "<|-|>", et[#raw("invoke()") ⇄ eventos]),
    ))
    #v(4pt)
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
    #codly.new(```rust
    #[tauri::command]
    fn saludar(nombre: &str) -> String {
        format!("¡Hola, {nombre}, desde Rust!")
    }

    // y se registra al construir la app:
    .invoke_handler(tauri::generate_handler![saludar])
    ```, highlighted: ((line: 1), (line: 7)))
  ],
  [
    #text(weight: "bold", fill: azul)[🌐 Frontend (JS) — `src/app.js`]
    #codly.new(```js
    (function () {
      const { invoke } = window.__TAURI__.core;
      document.querySelector('#btn')
        .addEventListener('click', async () => {
          const msg = await invoke('saludar',
                                   { nombre: 'UNIR' });
          console.log(msg);
        });
    })();
    ```, highlighted: ((line: 5),))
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
    #cifra(naranja, [1 tag], [se convierte en instaladores para  Windows, macOS y Linux])
    #v(-4pt)
    #cifra(verde, [0 Mac · 0 Linux], [máquinas propias necesarias: \ compilan los *runners* de GitHub])
  ],
)

== El flujo completo de una versión

#v(2pt)
#let lin = rgb("#E95420")
#let mac = rgb("#222222")
#let win = rgb("#0078D7")
#align(center, diagram(
  spacing: (9mm, 8mm),
  fn((0, 0), marino, [💻 Mi PC con Windows], sub: [#raw("git tag v0.15.1") \ #raw("git push --tags")], name: <pc>, width: 4.7cm),
  fn((1, 0), naranja, [⚙️ GitHub Actions], sub: [se dispara con cada tag #raw("v*.*.*")], name: <gha>, width: 4.7cm),
  fn((0, 1), lin, [🐧 release-linux.yml], sub: [runner #raw("ubuntu-22.04")], name: <lin>, width: 4.7cm),
  fn((1, 1), mac, [🍎 release-macos.yml], sub: [runner #raw("macos-latest") (Apple Silicon)], name: <mac>, width: 4.7cm),
  fn((2, 1), win, [🪟 Windows, en mi PC], sub: [empaquetado en local \ (o #raw("release-windows.yml"))], name: <win>, width: 4.7cm),
  fn-claro((0, 2), lin, [.deb + .AppImage], sub: [y .zsync para actualizar por partes], name: <deb>, width: 4.7cm),
  fn-claro((1, 2), mac, [.dmg universal], sub: [Intel + Apple Silicon en un binario], name: <dmg>, width: 4.7cm),
  fn-claro((2, 2), win, [.msixbundle], sub: [firmado por la Store], name: <msix>, width: 4.7cm),
  fn((0.5, 3), verde, [📦 Borrador acumulativo de GitHub Release], sub: [cada workflow añade sus artefactos → reviso → *Publish*], name: <rel>, width: 9cm),
  fn((2, 3), morado, [🏪 Microsoft Store], sub: [Partner Center · certificación], name: <store>, width: 4.7cm),
  fn-claro((0, 4), naranja, [🍺 Homebrew tap], sub: [#raw("update-homebrew-tap.yml") pone el SHA nuevo], name: <brew>, width: 4.7cm),
  fn-claro((1, 4), cian, [📚 Catálogos], sub: [AppImageHub, Uptodown, web…], name: <cat>, width: 4.7cm),
  fe(<pc>, <gha>, "-|>", stroke: 1.8pt + naranja),
  fe(<gha>, <lin>, "-|>"),
  fe(<gha>, <mac>, "-|>"),
  fe(<lin>, <deb>, "-|>"),
  fe(<mac>, <dmg>, "-|>"),
  fe(<win>, <msix>, "-|>"),
  fe(<deb>, <rel>, "-|>"),
  fe(<dmg>, <rel>, "-|>"),
  fe(<msix>, <store>, "-|>", et[subida]),
  fe(<rel>, <brew>, "-|>"),
  fe(<rel>, <cat>, "-|>"),
))

== El esqueleto de un workflow

#grid(columns: (1.25fr, 1fr), gutter: 12pt,
  [
    #set text(size: 0.92em)
    #codly.new(```yaml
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
    ```, highlighted: ((line: 12, color: rgb("#fde2c4")), (line: 14, color: rgb("#fde2c4")), (line: 19, color: rgb("#fde2c4")), (line: 23, color: rgb("#fde2c4")), (line: 25, color: rgb("#fde2c4"))))
  ],
  [
    #tarjeta(naranja, [Lecciones que costaron horas], icono: "⚠️")[
      #set text(size: 9pt)
      + *`macos-latest` es Apple Silicon* (l. 12, 19, 23): sin `universal-apple-darwin`, un Mac Intel no puede abrir tu app.
      + *El `GITHUB_TOKEN` es de solo lectura* por defecto (l. 14): concede `contents: write` solo al workflow que sube artefactos.
      + *Lee la versión de `tauri.conf.json`*, no del tag: así puedes relanzar el workflow a mano.
      + *Sin claves de firma, los artefactos del actualizador rompen el build* (l. 25): desactívalos explícitamente.
      + *En Linux, prueba el AppImage reempaquetado:* el workflow comprueba que los sidecars arrancan y que los permisos son correctos (lo exigía AppImageHub).
    ]
    #v(4pt)
    #set par(justify: false)
    #text(size: 8.5pt, fill: gris)[Las líneas en ámbar son las de cada lección. Todo está documentado en `dbv-specs-ops/docs/NATIVE_APPS_RELEASE_CI.md`, y los workflows ya vienen hechos en la plantilla.]
  ],
)

#idea[
  Con este patrón, *un tag = una versión en tres sistemas operativos*. Y como los workflows viven en la plantilla, *vuestra primera app ya nace sabiendo publicarse en Mac y Linux*.
]

// ===================================================== 4. AI NATIVE ========
= Aplicaciones AI Native con MCP

== Dos direcciones: la app usa la IA… y la IA usa la app

#align(center, diagram(
  spacing: (10mm, 7mm),
  node((0, -1), text(weight: "black", size: 12pt, fill: azul)[➡️ La app usa la IA], stroke: none),
  node((2, -1), text(weight: "black", size: 12pt, fill: morado)[⬅️ La IA usa la app], stroke: none),
  fn((0, 0), cian, [🏠 Modelos locales], sub: [Ollama · LM Studio · servidor propio \ *tus datos no salen del PC*], name: <loc>, width: 4.6cm),
  fn((0, 1), azul, [☁️ API en la nube], sub: [Anthropic · OpenAI · Gemini · OpenRouter \ clave en el almacén del sistema], name: <api>, width: 4.6cm),
  fn((0, 2), marino, [🎟️ Tu suscripción vía ACP], sub: [Claude Code · Codex · Gemini CLI · Copilot \ *sin pagar tokens aparte*], name: <acp>, width: 4.6cm),
  node((1, 1), {
    set par(justify: false)
    text(size: 22pt)[🖥️]
    linebreak()
    text(weight: "black", size: 11pt, fill: marino)[Tu app]
    linebreak()
    text(size: 7.6pt, fill: gris)[Tauri v2 \ panel de IA \ modo #raw("--mcp")]
  }, fill: amarillo.lighten(75%), stroke: 2pt + amarillo, shape: "rect", corner-radius: 10pt, inset: 9pt, width: 3cm, name: <app>),
  fn((2, 0), morado, [🤖 Agentes externos], sub: [Claude Desktop · Claude Code \ Cursor · Gemini CLI…], name: <ag>, width: 4.6cm),
  fn((2, 1), morado.darken(25%), [⚙️ #raw("mi-app --mcp")], sub: [el *mismo* ejecutable, \ en modo servidor], name: <mcp>, width: 4.6cm),
  fn-claro((2, 2), morado, [🧰 Capacidades de la app], sub: [compilar, renderizar, buscar, \ generar, controlar…], name: <cap>, width: 4.6cm),
  fe(<app>, <loc>, "-|>", et[HTTP], stroke: 1.3pt + azul),
  fe(<app>, <api>, "-|>", et[HTTP], stroke: 1.3pt + azul),
  fe(<app>, <acp>, "-|>", et[ACP], stroke: 1.3pt + azul),
  fe(<ag>, <mcp>, "<|-|>", et[MCP · stdio], stroke: 1.3pt + morado),
  fe(<mcp>, <app>, "--", stroke: (paint: morado, thickness: 1.3pt, dash: "dashed")),
  fe(<mcp>, <cap>, "-|>", stroke: 1.3pt + morado),
))

#v(6pt)
#idea[
  Una app *AI Native* no es "una app con un chat pegado". Es una app cuyas capacidades están *expuestas como herramientas* para que cualquier IA —la tuya o la del usuario— pueda usarlas. La app deja de ser un destino y se convierte en *una pieza que los agentes saben manejar*.
]

== ¿Qué es MCP?

#block(breakable: false, grid(columns: (1.2fr, 1fr), gutter: 12pt,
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
))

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
#align(center, diagram(
  spacing: (7mm, 6mm),
  fn((0, 0), morado, [✍️ El agente edita], sub: [con su propio acceso \ a los ficheros], name: <ed>, width: 3.4cm),
  fn((1, 0), azul, [🔨 #raw("compile_project")], sub: [errores con \ fichero y línea], name: <co>, width: 3.4cm),
  fn((2, 0), cian, [👁️ #raw("render_page")], sub: [¿se ve bien \ la página?], name: <re>, width: 3.4cm),
  fn((3, 0), verde, [✅ Listo], sub: [compila y \ se ve bien], name: <ok>, width: 3.4cm),
  fe(<ed>, <co>, "-|>"),
  fe(<co>, <re>, "-|>"),
  fe(<re>, <ok>, "-|>", et[sí]),
  fe(<re>, <ed>, "-|>", et[no: corrige y repite], bend: 35deg, stroke: 1.4pt + rojo),
))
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
    #align(center, diagram(
      spacing: (4mm, 9mm),
      fn((0.5, 0), morado, [🤖 Claude Code / Cursor / Gemini CLI], name: <ag>, width: 6.8cm),
      fn((0.5, 1), marino, [🎮 #raw("dbv-unreal-ai --mcp")], sub: [valida, enseña el diff y pide permiso], name: <ua>, width: 6.8cm),
      fn-claro((0, 2), marino, [Editor Unreal 5.8/5.9], sub: [Python · C++ · toolsets], name: <ue>, width: 3.7cm),
      fn-claro((1, 2), naranja, [Tripo · World Labs], sub: [modelos y mundos 3D], name: <tr>, width: 3.7cm),
      fe(<ag>, <ua>, "<|-|>", et[MCP · stdio], stroke: 1.3pt + morado),
      fe(<ua>, <ue>, "<|-|>", et[MCP HTTP]),
      fe(<ua>, <tr>, "<|-|>", et[API]),
    ))
    #v(4pt)
    #block(fill: rojo.lighten(88%), radius: 6pt, inset: 8pt, width: 100%)[
      #set text(size: 8.8pt)
      💳 *Lo que cuesta dinero exige* `confirm_cost: true`, después de decirle el precio al usuario.
    ]
  ],
)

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

#v(2pt)
#align(center, diagram(
  spacing: (5mm, 11mm),
  fn((1.5, 0), marino, [⚡ dbv-specs-ops], sub: [metodología + lecciones generalizadas en #raw("docs/")], name: <fw>, width: 7cm),
  fn((1.5, 1), verde, [🧩 dbv-tauri-starter], sub: [Tauri v2 · IA · CI · tests · MCP], name: <st>, width: 7cm),
  fn((0, 2), cian, [📖 dbv-md-reader], sub: [de aquí nació la plantilla], name: <md>, width: 3.7cm),
  fn((1, 2), azul, [📝 dbv-typst-editor], sub: [editor + IA + MCP], name: <ty>, width: 3.7cm),
  fn((2, 2), morado, [🎮 dbv-unreal-ai], sub: [IA + Unreal + 3D], name: <un>, width: 3.7cm),
  node((3, 2), box(width: 3.7cm - 16pt)[#text(weight: "black", fill: naranja)[⭐ TU APP] \ #text(size: 7.6pt, fill: gris)[las mismas posibilidades]],
    stroke: (paint: amarillo, thickness: 2pt, dash: "dashed"), fill: amarillo.lighten(85%), shape: "rect", corner-radius: 6pt, inset: 8pt, name: <tu>),
  fe(<fw>, <st>, "-|>", et[#raw("git subtree") · cada lunes], stroke: 1.5pt + verde),
  fe(<st>, <md>, "-|>", stroke: 1.2pt + verde),
  fe(<st>, <ty>, "-|>", stroke: 1.2pt + verde),
  fe(<st>, <un>, "-|>", stroke: 1.2pt + verde),
  fe(<st>, <tu>, "-|>", stroke: 1.2pt + verde),
  fe(<md>, <fw>, "-|>", et[lecciones \ aprendidas], bend: 45deg, stroke: 1.6pt + naranja),
  fe(<tu>, <fw>, "-|>", et[y las \ vuestras], bend: -45deg, stroke: (paint: naranja, thickness: 1.6pt, dash: "dashed")),
))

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
