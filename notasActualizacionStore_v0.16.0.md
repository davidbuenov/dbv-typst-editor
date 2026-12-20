# Notas de actualización v0.16.0 — Microsoft Store

Textos listos para copiar en Partner Center. Store ID `9PCPSVTNJMP0`. Actualiza la 0.15.1 (publicada en la Store el 2026-11-23).

---

## 1. "Novedades de esta versión" / "What's new in this version"

Campo del envío: **Descripciones de la Store → Novedades de esta versión** (límite 1.500 caracteres; 1113 el texto en español y 1068 el inglés).

### 🇪🇸 Español

```text
Versión 0.16.0: la IA pregunta lo que tú decidas, y el editor muestra el código tal y como lo escribes.

• Cinco niveles de autonomía para los agentes de IA, desde «Preguntar todo» hasta «Total». De fábrica, leer el proyecto no pregunta; modificar y ejecutar, sí.
• Escribe a la IA mientras trabaja, mira qué está haciendo y adjúntale imágenes y documentos con 📎 o Ctrl+V.
• Cursor y OpenCode se suman a los agentes que puedes conectar.
• El editor muestra <= como lo escribes, no como «≤». Las ligaduras son opcionales y puedes elegir la fuente del editor.
• De un documento suelto a su carpeta con un clic, sin perder los cambios ni el cursor. Al abrir un .typ de un proyecto conocido se abre su carpeta.
• Interfaz ampliable del 80 al 200 % con Ctrl +/-, texto con más contraste en los 10 temas y diálogos que se manejan enteros con el teclado.
• Archivo ▸ Salir (Ctrl+Q).
• Arreglos: los proyectos en carpetas de red funcionan con Claude Code y Antigravity; «Detener» responde también mientras arranca un agente; y conectar una IA ya no falla con «El sistema no puede mover el archivo a otra unidad de disco».
```

### 🇬🇧 English

```text
Version 0.16.0: the AI asks as much as you decide, and the editor shows code exactly as you type it.

• Five autonomy levels for AI agents, from "Ask for everything" to "Full". By default, reading the project does not ask; changing files and running commands do.
• Write to the AI while it works, see what it is doing, and attach images and documents with 📎 or Ctrl+V.
• Cursor and OpenCode join the agents you can connect.
• The editor shows <= as you type it, not as "≤". Ligatures are optional and you can choose the editor font.
• Go from a single document to its folder in one click, keeping your changes and cursor. Opening a .typ from a known project opens its folder.
• Interface size from 80 to 200% with Ctrl +/-, stronger text contrast in all 10 themes, and dialogs you can use entirely from the keyboard.
• File ▸ Quit (Ctrl+Q).
• Fixes: projects in network folders work with Claude Code and Antigravity; "Stop" also responds while an agent is starting; and connecting an AI no longer fails with "The system cannot move the file to a different disk drive".
```

---

## 2. Notas para la certificación (Additional Testing Info)

Campo del envío: **Envíos → Notas para la certificación**.

```text
SUBMISSION NOTES — v0.16.0 (Minor Release over 0.15.1)

WHAT'S NEW IN 0.16.0:
- Optional AI agents: five autonomy levels chosen by the user. The default asks for permission before changing files or running commands.
- The user can write to the AI while it works, see its current activity, and attach images and text documents.
- Cursor CLI and OpenCode added to the optional agents that can be connected.
- Editor font selector and programming ligatures preference (ligatures are off by default).
- A single .typ document can be turned into its project folder without closing it. Opening a .typ that belongs to a known project opens the project folder (can be turned off in Preferences).
- Interface size from 80 to 200% (Ctrl +, Ctrl -, Ctrl 0), improved text contrast in all themes, full keyboard operation of dialogs.
- File > Quit (Ctrl+Q).
- Fixed AI agents and the language server with projects stored in network folders, "Stop" while an agent is starting, and saving an AI connection in the packaged (MSIX) app.

CREDENTIALS:
None required. Every feature of the editor works offline without any account. The optional AI assistant and read-only `--mcp` mode are off unless the user configures their own local server, CLI tool, or API key; keys remain in the Windows Credential Manager, never in a file.

QUICK 2-MINUTE TESTING GUIDE:
1. Launch DBV Typst Editor and open File > New document… > "Blank project". Create it in any temporary folder: the live preview appears on the right.
2. In `main.typ`, type a raw block containing a <= b. The editor shows the two characters as typed. Open Preferences > "Editor font…", pick another font and see the editor change; the exported PDF is not affected.
3. Click an empty area of the header and press Ctrl + three times, then Ctrl 0: the whole interface grows and returns to its normal size.
4. Close the app. In File Explorer, double-click the `main.typ` of that project: it opens with its whole project folder in the Files panel.
5. Type something new and choose File > Quit (Ctrl+Q): the app saves the change, or asks before closing if automatic saving is off.
6. Optional, no account needed: open the AI panel. With no AI connected it only offers "Connect an AI…" and makes no network request.

ADDITIONAL TECHNICAL CONTEXT:
- Same two bundled sidecars (`typst.exe` 0.15.1 and `tinymist.exe`), `templates/`, and `resources/typst-docs.json.gz`.
- No new network destinations unless explicitly initiated by the user (Typst Universe packages, manual update check, user-configured AI provider/CLI, or confirmed Google Fonts font install).
- No background telemetry, advertising, or tracking. Privacy policy: https://davidbuenov.github.io/dbv-typst-editor/privacy.html
```

---

## 3. Checklist de verificación del paquete MSIX

- [x] `typst.exe`, `tinymist.exe`, `templates\` (69 ficheros) y `resources\typst-docs.json.gz` dentro del paquete. *(verificado el 2026-12-20)*
- [x] `AppxManifest.xml` con `Version="0.16.0.0"`, un único `<Extensions>`, la asociación `.typ` y `Alias="dbv-typst-editor.exe"`. *(verificado)*
- [x] `src-tauri\target\msix\dbv-typst-editor_0.16.0.0.msixbundle`: **79,1 MB** (82.950.426 bytes), del orden de la 0.15.1. *(verificado)*
- [ ] Instalar el `.msixbundle` en local (certificado de pruebas + `signtool` + `Add-AppxPackage`) y pasar la guía de prueba de 2 minutos.
- [x] En Partner Center → Envíos → Paquetes: subir `src-tauri/target/msix/dbv-typst-editor_0.16.0.0.msixbundle`.
- [ ] En Partner Center → Descripciones de la Store: copiar `descripcionStore_es.md` y `descripcionStore_en.md` (Descripción, Novedades y Características cambian en esta versión).
- [ ] Opcional: capturas nuevas. Las de `docs/screenshots/` son de la 0.15 y no enseñan los niveles de autonomía ni los adjuntos.
