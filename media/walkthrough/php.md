# PHP como no PhpStorm

**Intelephense** (`bmewburn.vscode-intelephense-client`) traz autocomplete, ir para definição, referências, renomear e diagnóstico de PHP.

**PHP Debug** (`xdebug.php-debug`) conecta no Xdebug para debug com breakpoint.

## Desative o PHP Language Features nativo

Com o Intelephense instalado, o suporte de PHP que vem no VS Code duplica sugestões e diagnósticos. Para desativar:

1. Abra Extensões e busque `@builtin php`.
2. Em **PHP Language Features**, clique em **Desabilitar (Workspace)** ou **Desabilitar**.

O realce de sintaxe (PHP Language Basics) continua ligado.
