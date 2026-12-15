<p align="center">
  <img src="media/icon.png" width="96" alt="PhpStorm Look">
</p>

<h1 align="center">PhpStorm Look</h1>

<p align="center">
  VS Code with the look, shortcuts and feel of PhpStorm.<br>
  <sub>Inspired by the PhpStorm New UI. Unofficial extension, not affiliated with JetBrains.</sub>
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.phpstorm-look"><img src="https://vsmarketplacebadges.dev/version-short/GabrielCordeiro.phpstorm-look.svg?label=Marketplace&labelColor=2B2D30&color=3574F0" alt="VS Code Marketplace version"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.phpstorm-look"><img src="https://vsmarketplacebadges.dev/installs-short/GabrielCordeiro.phpstorm-look.svg?label=Installs&labelColor=2B2D30&color=3574F0" alt="Installs"></a>
  <img src="https://img.shields.io/badge/VS_Code-1.146%2B-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="VS Code 1.146+">
  <img src="https://img.shields.io/badge/PHP-8.x_·_Blade-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="PHP 8 and Blade">
  <img src="https://img.shields.io/badge/Keymap-macOS_·_Windows_·_Linux-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="Keymap for macOS, Windows and Linux">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="MIT License"></a>
</p>
<p align="center">
  <img src="media/demo.gif" alt="PhpStorm Look in action: Shift Shift, Go to File, terminal on Alt+F12, Cmd+1 and switching between Dark and Light">
</p>

I spent years in PhpStorm. When I moved to VS Code, the missing features were not the problem. Muscle memory was: Shift Shift opened nothing, Cmd+B hid the sidebar, Alt+Enter did not do what I expected and the colors looked like they came from another planet.

This extension fixes all of that in one package. Install it, pick Dark or Light and you are done: the same New UI colors, the same shortcuts, the same behavior.

## Install

Install it from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.phpstorm-look), search for **PhpStorm Look** in the Extensions view, or run:

```bash
code --install-extension GabrielCordeiro.phpstorm-look
```

You can also grab the `.vsix` from the [latest release](https://github.com/GabrielCordeiroBarrosoTeles/phpstorm-look/releases/latest) and use **Extensions > ... > Install from VSIX**.

On first launch a notification asks whether you want to apply the look. Click **Aplicar visual do PhpStorm**, pick Dark or Light and that is it. To do it later, run **PhpStorm Look: Aplicar tudo** from the Command Palette.

Changed your mind? **PhpStorm Look: Restaurar** brings back exactly the themes you had before.

> The extension UI (notifications and command names) is in Portuguese for now. The README quotes the names exactly as they appear in VS Code.

## What's in the box

| | |
|---|---|
| **Dark and Light color themes** | The New UI palette: editor `#1E1F22`, panels `#2B2D30`, active tab with a blue `#3574F0` underline. Covers the whole workbench, the terminal with all 16 ANSI colors, diff, peek view, notifications and quick input. |
| **Proper syntax colors** | Orange keywords, green strings, purple `$variables`, blue functions, purple italic constants, yellowish PHP `#[...]` attributes, green italic PHPDoc. Tested with PHP, Blade, TS/JS, JSON, YAML, SQL, HTML, CSS and Markdown. |
| **Semantic tokens** | Works with Intelephense and TypeScript: classes, enums, italic static methods, properties, parameters and `$this`. |
| **Blade** | `@extends`, `@section`, `@forelse` and every other directive colored as a keyword; `{{ }}` and `{!! !!}` with highlighted PHP inside; `{{-- --}}` as a comment. Nothing else to install. |
| **File icons** | The [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme) icons, over 1,200 file types. `vendor` and `node_modules` are greyed out like excluded folders in PhpStorm. |
| **Product icons** | Thin strokes in the New UI style: explorer, search, git, debug, extensions, chevrons, close and the rest. |
| **PhpStorm keymap** | macOS and Windows/Linux, with a `when` clause on every shortcut so the terminal, diff and quick input keep working. |
| **Behavior** | JetBrains Mono 13px, sticky scroll like the method header, no minimap, autosave on focus change, Cmd+click goes to definition. |

## Gallery

| PHP | Blade |
|---|---|
| ![PHP in the Dark theme](media/screenshots/dark-php.png) | ![Blade in the Dark theme](media/screenshots/dark-blade.png) |

| TypeScript | PHP enum |
|---|---|
| ![TypeScript in the Dark theme](media/screenshots/dark-typescript.png) | ![PHP enum in the Dark theme](media/screenshots/dark-enum.png) |

| Search Everywhere (Shift Shift) | Terminal (Alt+F12) |
|---|---|
| ![Search Everywhere](media/screenshots/dark-search-everywhere.png) | ![Terminal](media/screenshots/dark-terminal.png) |

| SQL | docker-compose |
|---|---|
| ![SQL](media/screenshots/dark-sql.png) | ![YAML](media/screenshots/dark-yaml.png) |

| CSS | Markdown |
|---|---|
| ![CSS](media/screenshots/dark-css.png) | ![Markdown](media/screenshots/dark-markdown.png) |

### Light

| PHP | Blade | TypeScript |
|---|---|---|
| ![PHP in the Light theme](media/screenshots/light-php.png) | ![Blade in the Light theme](media/screenshots/light-blade.png) | ![TypeScript in the Light theme](media/screenshots/light-typescript.png) |

## Shortcuts

| Action | macOS | Windows / Linux | VS Code command |
|---|---|---|---|
| Search Everywhere | `Shift` `Shift` | `Shift` `Shift` | `workbench.action.quickOpen` |
| Find Action | `Cmd+Shift+A` | `Ctrl+Shift+A` | `workbench.action.showCommands` |
| Go to class (symbol) | `Cmd+O` | `Ctrl+N` | `workbench.action.showAllSymbols` |
| Go to file | `Cmd+Shift+O` | `Ctrl+Shift+N` | `workbench.action.quickOpen` |
| Recent files | `Cmd+E` | `Ctrl+E` | `workbench.action.quickOpen` |
| Go to definition | `Cmd+B` or `Cmd+click` | `Ctrl+B` or `Ctrl+click` | `editor.action.revealDefinition` |
| Go to implementation | `Cmd+Alt+B` | `Ctrl+Alt+B` | `editor.action.goToImplementation` |
| Find usages | `Alt+F7` | `Alt+F7` | `references-view.findReferences` |
| Rename | `Shift+F6` | `Shift+F6` | `editor.action.rename` / `renameFile` |
| Duplicate line | `Cmd+D` | `Ctrl+D` | `editor.action.copyLinesDownAction` |
| Next occurrence (multi-cursor) | `Ctrl+G` | `Alt+J` | `editor.action.addSelectionToNextFindMatch` |
| Go to line | `Cmd+L` | `Ctrl+G` (default) | `workbench.action.gotoLine` |
| Delete line | `Cmd+Backspace` | `Ctrl+Y` | `editor.action.deleteLines` |
| Line comment | `Cmd+/` | `Ctrl+/` | `editor.action.commentLine` |
| Block comment | `Cmd+Alt+/` | `Ctrl+Shift+/` | `editor.action.blockComment` |
| Reformat code | `Cmd+Alt+L` | `Ctrl+Alt+L` | `editor.action.formatDocument` / `formatSelection` |
| Optimize imports | `Ctrl+Alt+O` | `Ctrl+Alt+O` | `editor.action.organizeImports` |
| Quick fix | `Alt+Enter` | `Alt+Enter` | `editor.action.quickFix` |
| Generate (in the editor) | `Cmd+N` | `Alt+Insert` | `editor.action.sourceAction` |
| New file (in Project) | `Cmd+N` | `Alt+Insert` | `explorer.newFile` |
| File structure | `Cmd+F12` | `Ctrl+F12` | `workbench.action.gotoSymbol` |
| Toggle Project | `Cmd+1` | `Alt+1` | `workbench.view.explorer` / `closeSidebar` |
| Terminal | `Alt+F12` | `Alt+F12` | `workbench.action.terminal.toggleTerminal` |
| Commit | `Cmd+K` | `Ctrl+K` | `workbench.view.scm` |
| Push | `Cmd+Shift+K` | `Ctrl+Shift+K` | `git.push` |
| Update Project (pull) | `Cmd+T` | `Ctrl+T` | `git.pull` |
| Run | `Ctrl+R` | `Shift+F10` | `workbench.action.debug.run` |
| Debug | `Ctrl+D` | `Shift+F9` | `workbench.action.debug.start` |
| Find in files | `Cmd+Shift+F` | `Ctrl+Shift+F` | `workbench.action.findInFiles` |
| Replace in files | `Cmd+Shift+R` | `Ctrl+Shift+R` | `workbench.action.replaceInFiles` |
| Extend / shrink selection | `Alt+↑` / `Alt+↓` | `Alt+↑` / `Alt+↓` | `editor.action.smartSelect.expand` / `shrink` |
| Move statement | `Cmd+Shift+↑` / `↓` | `Ctrl+Shift+↑` / `↓` | `editor.action.moveLinesUpAction` / `Down` |
| Move line | `Alt+Shift+↑` / `↓` | `Alt+Shift+↑` / `↓` | `editor.action.moveLinesUpAction` / `Down` |

Editor shortcuts only fire when the editor has focus (`editorTextFocus`). The ones that clash with the shell, like `Ctrl+R`, `Ctrl+D`, `Ctrl+E`, `Ctrl+N` and `Ctrl+Y`, carry `!terminalFocus`: inside the terminal they still go to the shell.

### Known conflicts

| Shortcut | What VS Code used to do | How to get it back |
|---|---|---|
| `Cmd+K` / `Ctrl+K` | Starts chords (`Cmd+K Cmd+S`, `Cmd+K Cmd+T`...) | Turn off `phpstormLook.keymap.vcsShortcuts` in Settings. It also turns off push and pull. |
| `Cmd+T` / `Ctrl+T` | Go to symbol in workspace | Use `Cmd+O` / `Ctrl+N`, which do that now. |
| `Cmd+B` / `Ctrl+B` | Toggle sidebar | Use `Cmd+1` / `Alt+1`. Outside the editor `Cmd+B` still works as before. |
| `Cmd+D` (macOS) | Add next occurrence | Now `Ctrl+G`, like in PhpStorm. |
| `Cmd+O` (macOS) | Open file from disk | Use **File > Open**, or `Cmd+Shift+O` for project files. |
| `Cmd+Shift+O` (macOS) | Go to symbol in file | Now `Cmd+F12`. |
| `Cmd+Shift+R` (macOS) | Refactor menu | The same menu is on `Alt+Enter` and right click > Refactor. |
| `Cmd+L` (macOS) | Select line | Click the line number, or `Cmd+Shift+→` from the start of the line. |
| `Ctrl+R` (macOS) | Open recent | Now runs the project; recent files are on `Cmd+E`. |
| `Ctrl+D` (macOS) | Delete right (Emacs style) | Now starts debugging; use `Fn+Backspace`. |
| `Ctrl+Y` (Windows/Linux) | Redo | Use `Ctrl+Shift+Z`. |
| `Ctrl+Shift+K` (Windows/Linux) | Delete line | Use `Ctrl+Y`, like in PhpStorm. |
| `Ctrl+N` (Windows/Linux) | New file | Use `Alt+Insert` in Project. |
| `Alt+Shift+↑/↓` (Windows/Linux) | Copy line up/down | Use `Ctrl+D`. |
| `Alt+↑/↓` | Move line | Now `Alt+Shift+↑/↓`. |
| `Ctrl+Alt+L` (Linux) | Locks the screen on some desktops | Change the system shortcut or remap it in VS Code. |

Any shortcut can be changed in **Preferences > Keyboard Shortcuts** (search for `phpstormLook` or the command).

## Settings the extension changes

Everything goes through `configurationDefaults`: the extension only changes the **defaults**. Nothing is written to your `settings.json`, and whatever you already set keeps winning.

```jsonc
{
  "editor.fontFamily": "'JetBrains Mono', Menlo, Monaco, Consolas, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 13,
  "editor.lineHeight": 1.5,
  "editor.multiCursorModifier": "alt",      // Cmd+click goes to definition
  "editor.minimap.enabled": false,
  "editor.renderLineHighlight": "all",
  "editor.guides.indentation": true,
  "editor.guides.highlightActiveIndentation": false,
  "editor.guides.bracketPairs": false,
  "editor.stickyScroll.enabled": true,      // pinned method header, like PhpStorm
  "editor.formatOnSave": false,             // your call
  "breadcrumbs.enabled": true,
  "workbench.tree.indent": 16,
  "workbench.tree.renderIndentGuides": "none",
  "explorer.compactFolders": false,
  "files.autoSave": "onFocusChange"         // PhpStorm saves on its own
}
```

The themes (color, file icons and product icons) only change when you ask, through the first-run notification or **PhpStorm Look: Aplicar tudo**.

## Commands

| Command | What it does |
|---|---|
| **PhpStorm Look: Aplicar tudo** (Apply all) | Asks Dark or Light and turns on all three themes at once, in the Global scope. Remembers your previous themes. |
| **PhpStorm Look: Restaurar** (Restore) | Brings back the themes you had before applying. |
| **PhpStorm Look: Verificar fonte JetBrains Mono** (Check font) | Tells you whether the font is installed and shows the download link. |
| **PhpStorm Look: Abrir guia de boas-vindas** (Open walkthrough) | Opens the step-by-step guide on the VS Code Welcome page. |

## PHP like in PhpStorm

The extension does not force any dependency, but it recommends two:

- **[Intelephense](https://marketplace.visualstudio.com/items?itemName=bmewburn.vscode-intelephense-client)**: completion, go to definition, find usages, rename and diagnostics. It is what makes `Cmd+B`, `Alt+F7` and `Shift+F6` useful in PHP.
- **[PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug)**: Xdebug debugging, on `Ctrl+D` / `Shift+F9`.

**Disable the built-in PHP Language Features** when using Intelephense. VS Code ships basic PHP support with its own suggestions and diagnostics; with both on you get duplicated suggestions and repeated warnings. In Extensions, search `@builtin php` and disable **PHP Language Features**. Syntax highlighting (PHP Language Basics) stays.

## Limitations

VS Code is not PhpStorm, and some things cannot be copied:

- **PhpStorm refactorings** (extract method, change signature, inline, move class) do not exist in VS Code. `Alt+Enter` shows what Intelephense and TypeScript offer, which is a lot less.
- **Shift Shift** opens Quick Open, which searches files (symbols with `#`, commands with `>`). It does not mix actions, classes and files in one list like Search Everywhere.
- **Cmd+O (classes)** uses workspace symbol search, so it depends on the language server. For PHP you need Intelephense.
- **Move statement** (`Cmd+Shift+↑/↓`) moves lines, not whole syntax blocks.
- **Commit (`Cmd+K`)** opens the Source Control view. There is no commit dialog with a checklist and code analysis.
- **Tab close button**: VS Code always shows it on the active tab and on hover for the others. It cannot be hidden on the active tab only.
- **Font**: the extension does not install JetBrains Mono. It warns you and shows the link.
- **Tool windows** (Database, HTTP Client, Services) have no direct equivalent.

## Development

```bash
npm install
npm run build:assets   # rebuilds color themes, file icons and the product icon font
npm test               # compiles, lints and runs the tests inside VS Code
npm run package        # builds the .vsix
```

- `scripts/palettes.mjs` holds both palettes; `scripts/build-themes.mjs` generates the color themes from them.
- `scripts/build-file-icons.mjs` copies the icons from the Material Icon Theme installed on your machine (or from `MATERIAL_ICON_THEME_DIR`) and reuses its mapping.
- `scripts/build-product-icons.py` turns the SVGs in `icons/product/svg/` into a `.woff` font (needs `pip install picosvg fonttools` in a `.venv`).
- `samples/laravel-app` is the sample project used by the tests and the screenshots. Open the extension folder in VS Code and press `F5`.

Found a weird color in some language? [Open an issue](https://github.com/GabrielCordeiroBarrosoTeles/phpstorm-look/issues) with a screenshot and I will fix it.

Questions, ideas or a setup to show off? Join the conversation in the [085 Discussions](https://github.com/085oficina/.github/discussions/5).

## Credits and licenses

- **File icons**: [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), Copyright (c) 2025 Material Extensions, MIT License. The original license ships in `icons/file/material/LICENSE.txt`.
- **Product icons**: original design.
- **JetBrains Mono**: a JetBrains font under the SIL Open Font License 1.1. The extension only links to it and does not distribute it.
- **PhpStorm** and **JetBrains** are trademarks of JetBrains s.r.o. This extension is an independent project inspired by the PhpStorm look. It is not official, nor endorsed or maintained by JetBrains. No JetBrains files were copied.

## Support

If the extension saved you a few hours of muscle memory and you want to buy me a coffee: [GitHub Sponsors](https://github.com/sponsors/GabrielCordeiroBarrosoTeles), or PIX (Brazil) with the QR code.

<img src="media/pix-card.png" width="200" alt="PIX QR code">

Also by me: [Caret Midnight](https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.caret-midnight), an almost-black dark theme with a single blue accent.

## License

[MIT](LICENSE)
