import * as vscode from 'vscode';
import { EXTENSION_ID, FONT_DOWNLOAD_URL, FONT_NAME, RECOMMENDED_EXTENSIONS, STATE_KEYS } from './constants';
import { fontFamilyWantsJetBrainsMono, isJetBrainsMonoInstalled } from './fontCheck';
import { applyThemes, overrideWarnings, restoreThemes, type Variant } from './themeSwitcher';

const LABEL_DARK = 'Dark';
const LABEL_LIGHT = 'Light';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('phpstormLook.applyAll', () => applyAllCommand(context)),
    vscode.commands.registerCommand('phpstormLook.restore', () => restoreCommand(context)),
    vscode.commands.registerCommand('phpstormLook.checkFont', () => checkFont(context, true)),
    vscode.commands.registerCommand('phpstormLook.openWelcome', () => openWelcome()),
  );

  void runOnboarding(context);
}

export function deactivate(): void {}

// ---------------------------------------------------------------------------
// Comandos
// ---------------------------------------------------------------------------

/** "PhpStorm Look: Aplicar tudo": pergunta antes (modal) e já escolhe Dark ou Light. */
async function applyAllCommand(context: vscode.ExtensionContext): Promise<void> {
  const choice = await vscode.window.showInformationMessage(
    'Aplicar o visual inspirado no PhpStorm?',
    {
      modal: true,
      detail:
        'Troca o color theme, os ícones de arquivo e os ícones da interface nas suas configurações globais. ' +
        'Os temas atuais ficam guardados e voltam com "PhpStorm Look: Restaurar".',
    },
    LABEL_DARK,
    LABEL_LIGHT,
  );
  if (choice === undefined) {
    return;
  }
  await apply(context, choice === LABEL_DARK ? 'dark' : 'light');
}

async function apply(context: vscode.ExtensionContext, variant: Variant): Promise<void> {
  await applyThemes(context.globalState, variant);

  const warnings = overrideWarnings();
  if (warnings.length > 0) {
    void vscode.window.showWarningMessage(`Visual aplicado, mas pode não aparecer: ${warnings.join(' ')}`);
    return;
  }

  const undo = await vscode.window.showInformationMessage('Visual do PhpStorm aplicado.', 'Desfazer');
  if (undo === 'Desfazer') {
    await restoreCommand(context);
  }
}

async function restoreCommand(context: vscode.ExtensionContext): Promise<void> {
  const restored = await restoreThemes(context.globalState);
  void vscode.window.showInformationMessage(
    restored ? 'Temas anteriores restaurados.' : 'Nada para restaurar: o visual do PhpStorm Look não foi aplicado por esta extensão.',
  );
}

async function openWelcome(): Promise<void> {
  await vscode.commands.executeCommand('workbench.action.openWalkthrough', `${EXTENSION_ID}#welcome`, false);
}

// ---------------------------------------------------------------------------
// Onboarding (roda uma vez, depois do startup)
// ---------------------------------------------------------------------------

async function runOnboarding(context: vscode.ExtensionContext): Promise<void> {
  if (context.extensionMode === vscode.ExtensionMode.Test) {
    return;
  }

  if (!context.globalState.get<boolean>(STATE_KEYS.onboardingShown)) {
    await context.globalState.update(STATE_KEYS.onboardingShown, true);
    void offerApply(context);
    void recommendExtensions(context);
  }

  await checkFont(context, false);
}

async function offerApply(context: vscode.ExtensionContext): Promise<void> {
  const choice = await vscode.window.showInformationMessage(
    'PhpStorm Look instalado. Quer deixar o VS Code com o visual do PhpStorm (tema, ícones de arquivo e ícones da interface)?',
    'Aplicar visual do PhpStorm',
    'Agora não',
  );
  if (choice !== 'Aplicar visual do PhpStorm') {
    return;
  }

  // O clique já é a confirmação; falta só a variante.
  const kind = vscode.window.activeColorTheme.kind;
  const prefersLight = kind === vscode.ColorThemeKind.Light || kind === vscode.ColorThemeKind.HighContrastLight;
  const items: (vscode.QuickPickItem & { variant: Variant })[] = [
    { label: LABEL_DARK, description: 'New UI Dark', variant: 'dark' },
    { label: LABEL_LIGHT, description: 'New UI Light', variant: 'light' },
  ];
  if (prefersLight) {
    items.reverse();
  }
  const picked = await vscode.window.showQuickPick(items, { title: 'PhpStorm Look', placeHolder: 'Escolha a variante do tema' });
  if (picked) {
    await apply(context, picked.variant);
  }
}

async function checkFont(context: vscode.ExtensionContext, manual: boolean): Promise<void> {
  const config = vscode.workspace.getConfiguration();
  if (!manual) {
    const enabled = config.get<boolean>('phpstormLook.onboarding.checkFont', true);
    const dismissed = context.globalState.get<boolean>(STATE_KEYS.fontWarningDismissed);
    if (!enabled || dismissed || !fontFamilyWantsJetBrainsMono(config.get<string>('editor.fontFamily'))) {
      return;
    }
  }

  if (await isJetBrainsMonoInstalled()) {
    if (manual) {
      void vscode.window.showInformationMessage(`${FONT_NAME} está instalada.`);
    }
    return;
  }

  const download = `Baixar ${FONT_NAME}`;
  const never = 'Não avisar de novo';
  const choice = await vscode.window.showWarningMessage(
    `A fonte ${FONT_NAME} não está instalada. Até instalar, o editor usa Menlo ou Consolas.`,
    download,
    ...(manual ? [] : [never]),
  );
  if (choice === download) {
    await vscode.env.openExternal(vscode.Uri.parse(FONT_DOWNLOAD_URL));
  } else if (choice === never) {
    await context.globalState.update(STATE_KEYS.fontWarningDismissed, true);
  }
}

async function recommendExtensions(context: vscode.ExtensionContext): Promise<void> {
  if (context.globalState.get<boolean>(STATE_KEYS.extensionsRecommended)) {
    return;
  }
  const missing = RECOMMENDED_EXTENSIONS.filter((ext) => vscode.extensions.getExtension(ext.id) === undefined);
  if (missing.length === 0) {
    return;
  }
  await context.globalState.update(STATE_KEYS.extensionsRecommended, true);

  const names = missing.map((ext) => ext.name).join(' e ');
  const buttons = missing.map((ext) => `Ver ${ext.name}`);
  const choice = await vscode.window.showInformationMessage(
    `Para PHP, recomendo ${names}. Com o Intelephense, desative o "PHP Language Features" nativo para não ter sugestões duplicadas.`,
    ...buttons,
  );
  const selected = missing.find((ext) => choice === `Ver ${ext.name}`);
  if (selected) {
    await vscode.commands.executeCommand('extension.open', selected.id);
  }
}
