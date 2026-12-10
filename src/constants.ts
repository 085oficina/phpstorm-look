export const EXTENSION_ID = 'GabrielCordeiro.phpstorm-look';

export const THEMES = {
  dark: 'phpstorm-look-dark',
  light: 'phpstorm-look-light',
  fileIcons: 'phpstorm-look-icons',
  productIcons: 'phpstorm-look-product-icons',
} as const;

export const STATE_KEYS = {
  previousThemes: 'phpstormLook.previousThemes',
  onboardingShown: 'phpstormLook.onboardingShown',
  fontWarningDismissed: 'phpstormLook.fontWarningDismissed',
  extensionsRecommended: 'phpstormLook.extensionsRecommended',
} as const;

export const RECOMMENDED_EXTENSIONS = [
  { id: 'bmewburn.vscode-intelephense-client', name: 'Intelephense' },
  { id: 'xdebug.php-debug', name: 'PHP Debug' },
] as const;

export const FONT_DOWNLOAD_URL = 'https://www.jetbrains.com/lp/mono/';
export const FONT_NAME = 'JetBrains Mono';
