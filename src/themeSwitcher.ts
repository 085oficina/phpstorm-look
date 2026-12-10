import * as vscode from 'vscode';
import { STATE_KEYS, THEMES } from './constants';

export type Variant = 'dark' | 'light';

/** Valores globais (settings.json do usuário) antes de aplicar. `undefined` = não estava definido. */
export interface ThemeSnapshot {
  colorTheme?: string;
  iconTheme?: string;
  productIconTheme?: string;
}

type ThemeSetting = keyof ThemeSnapshot;

const SETTINGS: readonly ThemeSetting[] = ['colorTheme', 'iconTheme', 'productIconTheme'];
const OUR_COLOR_THEMES: readonly string[] = [THEMES.dark, THEMES.light];

function workbench(): vscode.WorkspaceConfiguration {
  return vscode.workspace.getConfiguration('workbench');
}

function readGlobal(setting: ThemeSetting): string | undefined {
  return workbench().inspect<string>(setting)?.globalValue;
}

export function targetThemes(variant: Variant): Required<ThemeSnapshot> {
  return {
    colorTheme: variant === 'dark' ? THEMES.dark : THEMES.light,
    iconTheme: THEMES.fileIcons,
    productIconTheme: THEMES.productIcons,
  };
}

export function isApplied(): boolean {
  const current = readGlobal('colorTheme');
  return current !== undefined && OUR_COLOR_THEMES.includes(current);
}

/**
 * Aplica os três temas no escopo Global. Guarda o estado anterior uma única vez,
 * para que aplicar de novo (ou trocar Dark por Light) não perca o tema original.
 */
export async function applyThemes(state: vscode.Memento, variant: Variant): Promise<void> {
  const hasSnapshot = state.get<ThemeSnapshot>(STATE_KEYS.previousThemes) !== undefined;
  if (!hasSnapshot && !isApplied()) {
    const snapshot: ThemeSnapshot = {};
    for (const setting of SETTINGS) {
      snapshot[setting] = readGlobal(setting);
    }
    await state.update(STATE_KEYS.previousThemes, snapshot);
  }

  const target = targetThemes(variant);
  for (const setting of SETTINGS) {
    await workbench().update(setting, target[setting], vscode.ConfigurationTarget.Global);
  }
}

/** Volta os temas guardados. Retorna false quando não há nada para restaurar. */
export async function restoreThemes(state: vscode.Memento): Promise<boolean> {
  const snapshot = state.get<ThemeSnapshot>(STATE_KEYS.previousThemes);
  if (snapshot === undefined) {
    return false;
  }
  for (const setting of SETTINGS) {
    // undefined remove a chave do settings.json, que é exatamente o estado anterior.
    await workbench().update(setting, snapshot[setting], vscode.ConfigurationTarget.Global);
  }
  await state.update(STATE_KEYS.previousThemes, undefined);
  return true;
}

/** Motivos pelos quais o tema aplicado no Global pode não aparecer. */
export function overrideWarnings(): string[] {
  const warnings: string[] = [];
  const color = workbench().inspect<string>('colorTheme');
  if (color?.workspaceValue !== undefined || color?.workspaceFolderValue !== undefined) {
    warnings.push('Este workspace define workbench.colorTheme e isso tem prioridade sobre o Global.');
  }
  if (vscode.workspace.getConfiguration('window').get<boolean>('autoDetectColorScheme')) {
    warnings.push('window.autoDetectColorScheme está ligado: o VS Code usa o tema preferido do sistema (workbench.preferredDarkColorTheme / preferredLightColorTheme).');
  }
  return warnings;
}
