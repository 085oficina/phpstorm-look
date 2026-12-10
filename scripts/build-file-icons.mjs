// Gera o file icon theme a partir do Material Icon Theme (MIT, Material Extensions).
// Copia os SVGs e a licença para icons/file/material/ e reaproveita o mapeamento
// completo (extensões, nomes de arquivo, pastas e variantes light), com dois
// ajustes no estilo do PhpStorm:
//   - vendor e node_modules ficam acinzentados, como pasta "excluded";
//   - as setas de expandir pasta continuam visíveis.
//
// Rodar com: npm run build:file-icons
// Origem: a versão mais nova instalada em ~/.vscode/extensions/pkief.material-icon-theme-*,
// ou a pasta indicada em MATERIAL_ICON_THEME_DIR.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'icons', 'file');
const svgDir = join(outDir, 'material');

function findMaterial() {
  if (process.env.MATERIAL_ICON_THEME_DIR) {
    return process.env.MATERIAL_ICON_THEME_DIR;
  }
  const extDir = join(homedir(), '.vscode', 'extensions');
  const versions = readdirSync(extDir)
    .filter((name) => name.startsWith('pkief.material-icon-theme-'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  if (versions.length === 0) {
    throw new Error('Material Icon Theme não encontrado. Instale a extensão ou defina MATERIAL_ICON_THEME_DIR.');
  }
  return join(extDir, versions.at(-1));
}

const material = findMaterial();
const source = JSON.parse(readFileSync(join(material, 'dist', 'material-icons.json'), 'utf8'));
const version = JSON.parse(readFileSync(join(material, 'package.json'), 'utf8')).version;

// Limpa saídas antigas (inclusive os ícones próprios da versão anterior).
for (const old of ['dark', 'light', 'material']) {
  rmSync(join(outDir, old), { recursive: true, force: true });
}
mkdirSync(svgDir, { recursive: true });

// Copia só os SVGs referenciados e reescreve os caminhos.
const iconDefinitions = {};
for (const [id, def] of Object.entries(source.iconDefinitions)) {
  const file = def.iconPath.split('/').pop();
  const from = join(material, 'icons', file);
  if (!existsSync(from)) {
    continue;
  }
  copyFileSync(from, join(svgDir, file));
  iconDefinitions[id] = { iconPath: `./material/${file}` };
}
copyFileSync(join(material, 'LICENSE.txt'), join(svgDir, 'LICENSE.txt'));

// Pasta "excluded": a pasta do próprio Material, cinza e mais apagada.
const greyed = (file) =>
  readFileSync(join(material, 'icons', file), 'utf8')
    .replace(/fill="#[0-9a-fA-F]{6}"/g, 'fill="#868A91"')
    .replace('<path', '<path opacity="0.55"');
writeFileSync(join(svgDir, 'phpstorm-folder-excluded.svg'), greyed('folder.svg'));
writeFileSync(join(svgDir, 'phpstorm-folder-excluded-open.svg'), greyed('folder-open.svg'));
iconDefinitions['phpstorm-folder-excluded'] = { iconPath: './material/phpstorm-folder-excluded.svg' };
iconDefinitions['phpstorm-folder-excluded-open'] = { iconPath: './material/phpstorm-folder-excluded-open.svg' };

const known = (id) => id in iconDefinitions;
const clean = (map = {}) => Object.fromEntries(Object.entries(map).filter(([, id]) => known(id)));

function section(src) {
  const out = {};
  for (const key of ['fileExtensions', 'fileNames', 'languageIds', 'folderNames', 'folderNamesExpanded', 'rootFolderNames', 'rootFolderNamesExpanded']) {
    if (src[key]) {
      out[key] = clean(src[key]);
    }
  }
  return out;
}

const theme = {
  iconDefinitions,
  file: source.file,
  folder: source.folder,
  folderExpanded: source.folderExpanded,
  rootFolder: source.rootFolder,
  rootFolderExpanded: source.rootFolderExpanded,
  ...section(source),
  light: section(source.light ?? {}),
  highContrast: section(source.highContrast ?? {}),
  hidesExplorerArrows: false,
};
for (const name of ['vendor', 'node_modules']) {
  theme.folderNames[name] = 'phpstorm-folder-excluded';
  theme.folderNamesExpanded[name] = 'phpstorm-folder-excluded-open';
  for (const variant of [theme.light, theme.highContrast]) {
    delete variant.folderNames?.[name];
    delete variant.folderNamesExpanded?.[name];
  }
}

writeFileSync(join(outDir, 'phpstorm-look-icon-theme.json'), JSON.stringify(theme, null, 2) + '\n');
console.log(`icons/file: ${Object.keys(iconDefinitions).length} ícones do Material Icon Theme ${version}`);
