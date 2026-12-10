import { readdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const FONT_FILE_PATTERN = /jetbrains\s*-?mono/i;
const MAX_DEPTH = 4;

/** Pastas de fonte do sistema e do usuário em cada plataforma. */
export function fontDirectories(platform: NodeJS.Platform = process.platform, env: NodeJS.ProcessEnv = process.env): string[] {
  const home = homedir();
  if (platform === 'darwin') {
    return [join(home, 'Library', 'Fonts'), '/Library/Fonts', '/System/Library/Fonts', '/Network/Library/Fonts'];
  }
  if (platform === 'win32') {
    const dirs = [join(env.WINDIR ?? 'C:\\Windows', 'Fonts')];
    if (env.LOCALAPPDATA) {
      dirs.push(join(env.LOCALAPPDATA, 'Microsoft', 'Windows', 'Fonts'));
    }
    return dirs;
  }
  const dataHome = env.XDG_DATA_HOME ?? join(home, '.local', 'share');
  return [join(dataHome, 'fonts'), join(home, '.fonts'), '/usr/share/fonts', '/usr/local/share/fonts'];
}

async function containsFont(dir: string, depth: number): Promise<boolean> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return false;
  }
  for (const entry of entries) {
    if (entry.isFile() && FONT_FILE_PATTERN.test(entry.name)) {
      return true;
    }
  }
  if (depth >= MAX_DEPTH) {
    return false;
  }
  for (const entry of entries) {
    if (entry.isDirectory() && (await containsFont(join(dir, entry.name), depth + 1))) {
      return true;
    }
  }
  return false;
}

/** Procura arquivos JetBrainsMono* nas pastas de fonte. Só lê, nunca instala nada. */
export async function isJetBrainsMonoInstalled(dirs: string[] = fontDirectories()): Promise<boolean> {
  for (const dir of dirs) {
    if (await containsFont(dir, 0)) {
      return true;
    }
  }
  return false;
}

/** True quando a família configurada no editor pede a JetBrains Mono. */
export function fontFamilyWantsJetBrainsMono(fontFamily: string | undefined): boolean {
  return fontFamily !== undefined && /jetbrains mono/i.test(fontFamily);
}
