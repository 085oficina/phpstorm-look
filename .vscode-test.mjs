import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
	files: 'out/test/**/*.test.js',
	// Trocar tema escreve no settings.json do host de teste e recarrega o tema: passa de 2s fácil.
	mocha: { timeout: 20000 },
});
