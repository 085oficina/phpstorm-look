import * as assert from 'node:assert';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import * as vscode from 'vscode';
import { EXTENSION_ID, STATE_KEYS, THEMES } from '../constants';
import { fontDirectories, fontFamilyWantsJetBrainsMono, isJetBrainsMonoInstalled } from '../fontCheck';
import { applyThemes, isApplied, restoreThemes } from '../themeSwitcher';

class MemoryMemento implements vscode.Memento {
  private readonly data = new Map<string, unknown>();
  keys(): readonly string[] {
    return [...this.data.keys()];
  }
  get<T>(key: string, defaultValue?: T): T | undefined {
    return this.data.has(key) ? (this.data.get(key) as T) : defaultValue;
  }
  async update(key: string, value: unknown): Promise<void> {
    if (value === undefined) {
      this.data.delete(key);
    } else {
      // Mesmo comportamento do globalState real: serializa em JSON.
      this.data.set(key, JSON.parse(JSON.stringify(value)));
    }
  }
}

const extension = () => {
  const ext = vscode.extensions.getExtension(EXTENSION_ID);
  assert.ok(ext, `extensão ${EXTENSION_ID} não carregou`);
  return ext;
};

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));

suite('Manifesto e assets', () => {
  const root = () => extension().extensionPath;
  const manifest = () => extension().packageJSON;

  test('color themes existem e têm as cores principais do New UI', () => {
    const [darkEntry, lightEntry] = manifest().contributes.themes;
    const dark = readJson(join(root(), darkEntry.path));
    const light = readJson(join(root(), lightEntry.path));
    assert.strictEqual(dark.colors['editor.background'], '#1E1F22');
    assert.strictEqual(dark.colors['sideBar.background'], '#2B2D30');
    assert.strictEqual(dark.colors['tab.activeBorder'], '#3574F0');
    assert.strictEqual(dark.colors['editor.selectionBackground'], '#214283');
    assert.strictEqual(light.colors['editor.background'], '#FFFFFF');
    for (const theme of [dark, light]) {
      assert.strictEqual(theme.semanticHighlighting, true);
      for (const color of ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White']) {
        assert.ok(theme.colors[`terminal.ansi${color}`], `falta terminal.ansi${color}`);
        assert.ok(theme.colors[`terminal.ansiBright${color}`], `falta terminal.ansiBright${color}`);
      }
    }
  });

  test('toda definição do file icon theme aponta para um SVG que existe', () => {
    const entry = manifest().contributes.iconThemes[0];
    const themePath = join(root(), entry.path);
    const theme = readJson(themePath);
    for (const [id, def] of Object.entries<{ iconPath: string }>(theme.iconDefinitions)) {
      assert.ok(existsSync(join(dirname(themePath), def.iconPath)), `${id}: ${def.iconPath} não existe`);
    }
    const ids = new Set(Object.keys(theme.iconDefinitions));
    for (const section of [theme, theme.light, theme.highContrast]) {
      for (const map of ['fileExtensions', 'fileNames', 'languageIds', 'folderNames', 'folderNamesExpanded']) {
        for (const [key, ref] of Object.entries<string>(section[map] ?? {})) {
          assert.ok(ids.has(ref), `${map}.${key} aponta para ${ref}, que não existe`);
        }
      }
    }
    assert.strictEqual(theme.fileExtensions.php, 'php');
    assert.strictEqual(theme.fileExtensions['blade.php'], 'laravel');
    assert.strictEqual(theme.folderNames.vendor, 'phpstorm-folder-excluded');
    assert.strictEqual(theme.folderNames.node_modules, 'phpstorm-folder-excluded');
    assert.strictEqual(theme.hidesExplorerArrows, false);
    assert.ok(existsSync(join(dirname(themePath), 'material', 'LICENSE.txt')), 'licença MIT do Material precisa ir junto');
  });

  test('product icon theme tem fonte e ícones', () => {
    const entry = manifest().contributes.productIconThemes[0];
    const themePath = join(root(), entry.path);
    const theme = readJson(themePath);
    assert.ok(existsSync(join(dirname(themePath), theme.fonts[0].src[0].path)));
    for (const id of ['files', 'search', 'source-control', 'debug-alt', 'extensions', 'chevron-right', 'close']) {
      assert.ok(theme.iconDefinitions[id], `falta o ícone ${id}`);
    }
  });

  test('gramática do Blade é injetada no HTML do PHP', () => {
    const [grammar] = manifest().contributes.grammars;
    assert.deepStrictEqual(grammar.injectTo, ['text.html.php']);
    const rules = readJson(join(root(), grammar.path));
    assert.strictEqual(rules.scopeName, grammar.scopeName);
    assert.match(rules.injectionSelector, /- \(meta\.embedded\.block\.php/, 'não pode mexer no código depois de <?php');
    const directive = new RegExp(rules.repository.directive.match);
    assert.ok(directive.test('@forelse'));
    assert.ok(!directive.test('contato@loja.com'), 'e-mail não é diretiva');
  });

  test('todo atalho tem comando e tecla, e os de editor dependem do foco no editor', () => {
    const editorOnly = new Set([
      'editor.action.revealDefinition',
      'editor.action.copyLinesDownAction',
      'editor.action.deleteLines',
      'editor.action.quickFix',
      'editor.action.formatDocument',
      'editor.action.smartSelect.expand',
      'editor.action.moveLinesUpAction',
    ]);
    for (const kb of manifest().contributes.keybindings) {
      assert.ok(kb.command, 'atalho sem comando');
      assert.ok(kb.key ?? kb.mac, `${kb.command} sem tecla`);
      if (editorOnly.has(kb.command)) {
        assert.match(kb.when ?? '', /editorTextFocus/, `${kb.command} sem editorTextFocus`);
      }
    }
  });

  test('configurationDefaults chegam nas configurações efetivas', () => {
    const editor = vscode.workspace.getConfiguration('editor');
    assert.strictEqual(editor.get('fontSize'), 13);
    assert.strictEqual(editor.get('multiCursorModifier'), 'alt');
    assert.strictEqual(editor.get('minimap.enabled'), false);
    assert.strictEqual(vscode.workspace.getConfiguration('files').get('autoSave'), 'onFocusChange');
    assert.ok(fontFamilyWantsJetBrainsMono(editor.get<string>('fontFamily')));
  });

  test('comandos registrados', async () => {
    await extension().activate();
    const commands = await vscode.commands.getCommands(true);
    for (const id of ['phpstormLook.applyAll', 'phpstormLook.restore', 'phpstormLook.checkFont', 'phpstormLook.openWelcome']) {
      assert.ok(commands.includes(id), `${id} não registrado`);
    }
  });
});

suite('Aplicar e restaurar temas', () => {
  const workbench = () => vscode.workspace.getConfiguration('workbench');
  const global = (key: string) => workbench().inspect<string>(key)?.globalValue;

  setup(async () => {
    for (const key of ['colorTheme', 'iconTheme', 'productIconTheme']) {
      await workbench().update(key, undefined, vscode.ConfigurationTarget.Global);
    }
  });

  test('aplica os três temas no Global e restaura o estado anterior', async () => {
    await workbench().update('colorTheme', 'Default Light Modern', vscode.ConfigurationTarget.Global);
    const state = new MemoryMemento();

    await applyThemes(state, 'dark');
    assert.strictEqual(global('colorTheme'), THEMES.dark);
    assert.strictEqual(global('iconTheme'), THEMES.fileIcons);
    assert.strictEqual(global('productIconTheme'), THEMES.productIcons);
    assert.ok(isApplied());

    assert.strictEqual(await restoreThemes(state), true);
    assert.strictEqual(global('colorTheme'), 'Default Light Modern');
    assert.strictEqual(global('iconTheme'), undefined, 'iconTheme não estava definido e deve ser removido');
    assert.strictEqual(global('productIconTheme'), undefined);
    assert.strictEqual(state.get(STATE_KEYS.previousThemes), undefined);
  });

  test('trocar de Dark para Light não perde o tema original', async () => {
    await workbench().update('colorTheme', 'Solarized Dark', vscode.ConfigurationTarget.Global);
    const state = new MemoryMemento();

    await applyThemes(state, 'dark');
    await applyThemes(state, 'light');
    assert.strictEqual(global('colorTheme'), THEMES.light);

    await restoreThemes(state);
    assert.strictEqual(global('colorTheme'), 'Solarized Dark');
  });

  test('restaurar sem ter aplicado não mexe em nada', async () => {
    await workbench().update('colorTheme', 'Solarized Dark', vscode.ConfigurationTarget.Global);
    assert.strictEqual(await restoreThemes(new MemoryMemento()), false);
    assert.strictEqual(global('colorTheme'), 'Solarized Dark');
  });
});

suite('Detecção da fonte', () => {
  let dir: string;

  setup(() => {
    dir = mkdtempSync(join(tmpdir(), 'phpstorm-look-fonts-'));
  });
  teardown(() => rmSync(dir, { recursive: true, force: true }));

  test('acha JetBrains Mono em subpasta', async () => {
    mkdirSync(join(dir, 'truetype', 'jetbrains'), { recursive: true });
    writeFileSync(join(dir, 'truetype', 'jetbrains', 'JetBrainsMono-Regular.ttf'), '');
    assert.strictEqual(await isJetBrainsMonoInstalled([dir]), true);
  });

  test('não acha quando só há outras fontes ou a pasta não existe', async () => {
    writeFileSync(join(dir, 'FiraCode-Regular.ttf'), '');
    assert.strictEqual(await isJetBrainsMonoInstalled([dir, join(dir, 'nao-existe')]), false);
  });

  test('pastas por plataforma', () => {
    assert.ok(fontDirectories('darwin').includes('/Library/Fonts'));
    assert.ok(fontDirectories('win32', { WINDIR: 'C:\\Windows' }).some((d) => d.endsWith('Fonts')));
    assert.ok(fontDirectories('linux', {}).includes('/usr/share/fonts'));
  });

  test('só pede a fonte quando a família configurada usa JetBrains Mono', () => {
    assert.strictEqual(fontFamilyWantsJetBrainsMono("'JetBrains Mono', Menlo"), true);
    assert.strictEqual(fontFamilyWantsJetBrainsMono('Fira Code'), false);
    assert.strictEqual(fontFamilyWantsJetBrainsMono(undefined), false);
  });
});
