<p align="center">
  <img src="media/icon.png" width="96" alt="PhpStorm Look">
</p>

<h1 align="center">PhpStorm Look</h1>

<p align="center">
  O VS Code com cara, atalhos e jeito do PhpStorm.<br>
  <sub>Inspirado no PhpStorm New UI. Extensão não oficial, sem nenhuma ligação com a JetBrains.</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/VS_Code-1.146%2B-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="VS Code 1.146+">
  <img src="https://img.shields.io/badge/PHP-8.x_·_Blade-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="PHP 8 e Blade">
  <img src="https://img.shields.io/badge/Keymap-macOS_·_Windows_·_Linux-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="Keymap para macOS, Windows e Linux">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-3574F0?style=flat&labelColor=2B2D30&color=3574F0" alt="Licença MIT"></a>
</p>

<p align="center">
  <img src="media/demo.gif" alt="PhpStorm Look em uso: Shift Shift, Go to File, terminal no Alt+F12, Cmd+1 e troca entre Dark e Light">
</p>

<p align="center"><a href="media/demo.mp4">Vídeo em MP4 (1080p)</a></p>

Passei anos no PhpStorm. Quando fui para o VS Code, o que mais incomodava não era a falta de recurso, era a memória muscular: Shift Shift não abria nada, Cmd+B escondia a barra lateral, Alt+Enter não fazia o que eu esperava e as cores pareciam de outro planeta.

Esta extensão resolve isso num pacote só. Instala, escolhe Dark ou Light e pronto: mesmas cores do New UI, mesmos atalhos, mesmo comportamento.

## Instalar

Procure **PhpStorm Look** na aba de extensões, ou:

```bash
code --install-extension GabrielCordeiro.phpstorm-look
```

Também dá para instalar o `.vsix` direto: **Extensões > ... > Install from VSIX**.

Na primeira vez aparece um aviso perguntando se você quer aplicar o visual. Clique em **Aplicar visual do PhpStorm**, escolha Dark ou Light e é isso. Se preferir depois, rode **PhpStorm Look: Aplicar tudo** na paleta de comandos.

Mudou de ideia? **PhpStorm Look: Restaurar** volta exatamente os temas que você usava antes.

## O que vem no pacote

| | |
|---|---|
| **Color theme Dark e Light** | Paleta do New UI: editor `#1E1F22`, painéis `#2B2D30`, aba ativa com sublinhado azul `#3574F0`. Pinta a interface inteira, terminal com as 16 cores ANSI, diff, peek view, notificações e quick input. |
| **Sintaxe de verdade** | Keyword laranja, string verde, `$variável` roxa, função azul, constante roxa em itálico, atributo PHP `#[...]` amarelado, PHPDoc em verde itálico. Testado em PHP, Blade, TS/JS, JSON, YAML, SQL, HTML, CSS e Markdown. |
| **Tokens semânticos** | Funciona com Intelephense e TypeScript: classe, enum, método estático em itálico, propriedade, parâmetro e `$this`. |
| **Blade** | `@extends`, `@section`, `@forelse` e as outras diretivas como keyword; `{{ }}` e `{!! !!}` com PHP colorido dentro; `{{-- --}}` como comentário. Sem instalar nada a mais. |
| **Ícones de arquivo** | Os ícones do [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), mais de 1.200 tipos. `vendor` e `node_modules` ficam acinzentados como pasta excluída no PhpStorm. |
| **Ícones da interface** | Traço fino no estilo do New UI: explorer, busca, git, debug, extensões, setas, fechar e o resto. |
| **Keymap do PhpStorm** | macOS e Windows/Linux, com `when` em cada atalho para não quebrar terminal, diff e quick input. |
| **Comportamento** | JetBrains Mono 13px, sticky scroll como o header de método, sem minimap, autosave ao trocar de foco, Cmd+clique vai para a definição. |

## Galeria

| PHP | Blade |
|---|---|
| ![PHP no tema Dark](media/screenshots/dark-php.png) | ![Blade no tema Dark](media/screenshots/dark-blade.png) |

| TypeScript | Enum PHP |
|---|---|
| ![TypeScript no tema Dark](media/screenshots/dark-typescript.png) | ![Enum PHP no tema Dark](media/screenshots/dark-enum.png) |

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
| ![PHP no tema Light](media/screenshots/light-php.png) | ![Blade no tema Light](media/screenshots/light-blade.png) | ![TypeScript no tema Light](media/screenshots/light-typescript.png) |

## Atalhos

| Ação | macOS | Windows / Linux | Comando do VS Code |
|---|---|---|---|
| Search Everywhere | `Shift` `Shift` | `Shift` `Shift` | `workbench.action.quickOpen` |
| Find Action | `Cmd+Shift+A` | `Ctrl+Shift+A` | `workbench.action.showCommands` |
| Ir para classe (símbolo) | `Cmd+O` | `Ctrl+N` | `workbench.action.showAllSymbols` |
| Ir para arquivo | `Cmd+Shift+O` | `Ctrl+Shift+N` | `workbench.action.quickOpen` |
| Arquivos recentes | `Cmd+E` | `Ctrl+E` | `workbench.action.quickOpen` |
| Ir para definição | `Cmd+B` ou `Cmd+clique` | `Ctrl+B` ou `Ctrl+clique` | `editor.action.revealDefinition` |
| Ir para implementação | `Cmd+Alt+B` | `Ctrl+Alt+B` | `editor.action.goToImplementation` |
| Referências | `Alt+F7` | `Alt+F7` | `references-view.findReferences` |
| Renomear | `Shift+F6` | `Shift+F6` | `editor.action.rename` / `renameFile` |
| Duplicar linha | `Cmd+D` | `Ctrl+D` | `editor.action.copyLinesDownAction` |
| Próxima ocorrência (multicursor) | `Ctrl+G` | `Alt+J` | `editor.action.addSelectionToNextFindMatch` |
| Ir para linha | `Cmd+L` | `Ctrl+G` (padrão) | `workbench.action.gotoLine` |
| Apagar linha | `Cmd+Backspace` | `Ctrl+Y` | `editor.action.deleteLines` |
| Comentário de linha | `Cmd+/` | `Ctrl+/` | `editor.action.commentLine` |
| Comentário de bloco | `Cmd+Alt+/` | `Ctrl+Shift+/` | `editor.action.blockComment` |
| Formatar | `Cmd+Alt+L` | `Ctrl+Alt+L` | `editor.action.formatDocument` / `formatSelection` |
| Organizar imports | `Ctrl+Alt+O` | `Ctrl+Alt+O` | `editor.action.organizeImports` |
| Quick fix | `Alt+Enter` | `Alt+Enter` | `editor.action.quickFix` |
| Gerar (no editor) | `Cmd+N` | `Alt+Insert` | `editor.action.sourceAction` |
| Novo arquivo (no Project) | `Cmd+N` | `Alt+Insert` | `explorer.newFile` |
| Estrutura do arquivo | `Cmd+F12` | `Ctrl+F12` | `workbench.action.gotoSymbol` |
| Abrir/fechar Project | `Cmd+1` | `Alt+1` | `workbench.view.explorer` / `closeSidebar` |
| Terminal | `Alt+F12` | `Alt+F12` | `workbench.action.terminal.toggleTerminal` |
| Commit | `Cmd+K` | `Ctrl+K` | `workbench.view.scm` |
| Push | `Cmd+Shift+K` | `Ctrl+Shift+K` | `git.push` |
| Pull (Update Project) | `Cmd+T` | `Ctrl+T` | `git.pull` |
| Rodar | `Ctrl+R` | `Shift+F10` | `workbench.action.debug.run` |
| Debug | `Ctrl+D` | `Shift+F9` | `workbench.action.debug.start` |
| Buscar no projeto | `Cmd+Shift+F` | `Ctrl+Shift+F` | `workbench.action.findInFiles` |
| Substituir no projeto | `Cmd+Shift+R` | `Ctrl+Shift+R` | `workbench.action.replaceInFiles` |
| Expandir / reduzir seleção | `Alt+↑` / `Alt+↓` | `Alt+↑` / `Alt+↓` | `editor.action.smartSelect.expand` / `shrink` |
| Mover instrução | `Cmd+Shift+↑` / `↓` | `Ctrl+Shift+↑` / `↓` | `editor.action.moveLinesUpAction` / `Down` |
| Mover linha | `Alt+Shift+↑` / `↓` | `Alt+Shift+↑` / `↓` | `editor.action.moveLinesUpAction` / `Down` |

Os atalhos de editor só valem com o foco no editor (`editorTextFocus`). Os que conflitam com o shell, como `Ctrl+R`, `Ctrl+D`, `Ctrl+E`, `Ctrl+N` e `Ctrl+Y`, têm `!terminalFocus`: dentro do terminal eles continuam indo para o shell.

### Conflitos conhecidos

| Atalho | O que o VS Code fazia | Como recuperar |
|---|---|---|
| `Cmd+K` / `Ctrl+K` | Início dos acordes (`Cmd+K Cmd+S`, `Cmd+K Cmd+T`...) | Desligue `phpstormLook.keymap.vcsShortcuts` nas configurações. Ele também desliga push e pull. |
| `Cmd+T` / `Ctrl+T` | Ir para símbolo no workspace | Use `Cmd+O` / `Ctrl+N`, que agora fazem isso. |
| `Cmd+B` / `Ctrl+B` | Mostrar/esconder barra lateral | Use `Cmd+1` / `Alt+1`. Fora do editor o `Cmd+B` continua igual. |
| `Cmd+D` (macOS) | Adicionar próxima ocorrência | Agora é `Ctrl+G`, como no PhpStorm. |
| `Cmd+O` (macOS) | Abrir arquivo do disco | Use **File > Open** ou `Cmd+Shift+O` para arquivo do projeto. |
| `Cmd+Shift+O` (macOS) | Símbolo no arquivo | Agora é `Cmd+F12`. |
| `Cmd+Shift+R` (macOS) | Menu de refactor | O mesmo menu aparece no `Alt+Enter` e no clique direito > Refactor. |
| `Cmd+L` (macOS) | Selecionar linha | Clique no número da linha ou use `Cmd+Shift+→` a partir do começo. |
| `Ctrl+R` (macOS) | Abrir recentes | Agora roda o projeto; recentes estão em `Cmd+E`. |
| `Ctrl+D` (macOS) | Apagar caractere à direita (estilo Emacs) | Agora inicia o debug; use `Fn+Backspace`. |
| `Ctrl+Y` (Windows/Linux) | Refazer | Use `Ctrl+Shift+Z`. |
| `Ctrl+Shift+K` (Windows/Linux) | Apagar linha | Use `Ctrl+Y`, como no PhpStorm. |
| `Ctrl+N` (Windows/Linux) | Novo arquivo | Use `Alt+Insert` no Project. |
| `Alt+Shift+↑/↓` (Windows/Linux) | Copiar linha para cima/baixo | Use `Ctrl+D`. |
| `Alt+↑/↓` | Mover linha | Agora é `Alt+Shift+↑/↓`. |
| `Ctrl+Alt+L` (Linux) | Bloquear a tela em alguns ambientes | Troque o atalho do sistema ou remapeie no VS Code. |

Qualquer atalho pode ser trocado em **Preferences > Keyboard Shortcuts** (busque por `phpstormLook` ou pelo comando).

## Configurações que a extensão muda

Tudo via `configurationDefaults`: a extensão só muda o **padrão**. Nada é escrito no seu `settings.json`, e o que você já configurou continua valendo.

```jsonc
{
  "editor.fontFamily": "'JetBrains Mono', Menlo, Monaco, Consolas, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 13,
  "editor.lineHeight": 1.5,
  "editor.multiCursorModifier": "alt",      // Cmd+clique vai para a definição
  "editor.minimap.enabled": false,
  "editor.renderLineHighlight": "all",
  "editor.guides.indentation": true,
  "editor.guides.highlightActiveIndentation": false,
  "editor.guides.bracketPairs": false,
  "editor.stickyScroll.enabled": true,      // header de método fixo, como no PhpStorm
  "editor.formatOnSave": false,             // você decide
  "breadcrumbs.enabled": true,
  "workbench.tree.indent": 16,
  "workbench.tree.renderIndentGuides": "none",
  "explorer.compactFolders": false,
  "files.autoSave": "onFocusChange"         // o PhpStorm salva sozinho
}
```

Os temas (color, ícones de arquivo e ícones da interface) só mudam quando você pede, pelo aviso inicial ou por **PhpStorm Look: Aplicar tudo**.

## Comandos

| Comando | O que faz |
|---|---|
| **PhpStorm Look: Aplicar tudo** | Pergunta Dark ou Light e ativa os três temas de uma vez, no escopo Global. Guarda os temas anteriores. |
| **PhpStorm Look: Restaurar** | Volta os temas que estavam antes de aplicar. |
| **PhpStorm Look: Verificar fonte JetBrains Mono** | Diz se a fonte está instalada e mostra o link para baixar. |
| **PhpStorm Look: Abrir guia de boas-vindas** | Abre o passo a passo na tela de boas-vindas do VS Code. |

## PHP como no PhpStorm

A extensão não força nenhuma dependência, mas recomenda duas:

- **[Intelephense](https://marketplace.visualstudio.com/items?itemName=bmewburn.vscode-intelephense-client)**: autocomplete, ir para definição, referências, renomear e diagnóstico. É o que deixa o `Cmd+B`, o `Alt+F7` e o `Shift+F6` úteis em PHP.
- **[PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug)**: debug com Xdebug, usando o `Ctrl+D` / `Shift+F9`.

**Desative o PHP Language Features nativo** quando usar o Intelephense. O VS Code já vem com um suporte básico de PHP que mostra sugestões e diagnósticos próprios; com os dois ligados aparecem sugestões duplicadas e avisos repetidos. Em Extensões, busque `@builtin php` e desabilite **PHP Language Features**. O realce de sintaxe (PHP Language Basics) continua.

## Limitações

O VS Code não é o PhpStorm, e algumas coisas não dá para copiar:

- **Refactorings do PhpStorm** (extrair método, mudar assinatura, inline, mover classe) não existem no VS Code. O `Alt+Enter` mostra o que o Intelephense e o TypeScript oferecem, que é bem menos.
- **Shift Shift** abre o Quick Open, que busca arquivos (e símbolos com `#`, comandos com `>`). Não busca ações, classes e arquivos juntos numa lista só como o Search Everywhere.
- **Cmd+O (classes)** usa a busca de símbolos do workspace: depende do language server. Em PHP precisa do Intelephense.
- **Mover instrução** (`Cmd+Shift+↑/↓`) move linhas, não blocos sintáticos inteiros.
- **Commit (`Cmd+K`)** abre o painel de Source Control. Não existe o diálogo de commit com checklist e análise de código.
- **Botão de fechar na aba**: o VS Code sempre mostra o botão na aba ativa e só no hover nas outras. Não dá para esconder só na ativa.
- **Fonte**: a extensão não instala a JetBrains Mono. Ela avisa e mostra o link.
- **Tool windows** (Database, HTTP Client, Services) não têm equivalente direto.

## Desenvolvimento

```bash
npm install
npm run build:assets   # regera temas, ícones de arquivo e a fonte dos ícones da interface
npm test               # compila, roda o lint e os testes dentro do VS Code
npm run package        # gera o .vsix
```

- `scripts/palettes.mjs` tem as duas paletas; `scripts/build-themes.mjs` gera os color themes a partir delas.
- `scripts/build-file-icons.mjs` copia os ícones do Material Icon Theme instalado na sua máquina (ou de `MATERIAL_ICON_THEME_DIR`) e reaproveita o mapeamento dele.
- `scripts/build-product-icons.py` transforma os SVGs de `icons/product/svg/` numa fonte `.woff` (precisa de `pip install picosvg fonttools` num venv em `.venv`).
- `samples/laravel-app` é o projeto de exemplo usado nos testes e nos prints. Abra a pasta da extensão no VS Code e aperte `F5`.

Achou cor estranha em alguma linguagem? [Abre uma issue](https://github.com/GabrielCordeiroBarrosoTeles/phpstorm-look/issues) com print que eu ajusto.

## Créditos e licenças

- **Ícones de arquivo**: [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), Copyright (c) 2025 Material Extensions, licença MIT. A licença original vai junto em `icons/file/material/LICENSE.txt`.
- **Ícones da interface**: desenho próprio.
- **JetBrains Mono**: fonte da JetBrains sob a SIL Open Font License 1.1. A extensão só aponta para ela, não a distribui.
- **PhpStorm** e **JetBrains** são marcas da JetBrains s.r.o. Esta extensão é um projeto independente, inspirado no visual do PhpStorm, e não é oficial, nem endossada ou mantida pela JetBrains. Nenhum arquivo da JetBrains foi copiado.

## Apoiar

Se a extensão te poupou umas horas de memória muscular e quiser pagar um café: [GitHub Sponsors](https://github.com/sponsors/GabrielCordeiroBarrosoTeles) ou PIX pelo QR code.

<img src="media/pix-card.png" width="200" alt="QR code PIX">

Do mesmo autor: [Caret Midnight](https://marketplace.visualstudio.com/items?itemName=GabrielCordeiro.caret-midnight), tema escuro quase preto com um azul só para destaque.

## Licença

[MIT](LICENSE)
