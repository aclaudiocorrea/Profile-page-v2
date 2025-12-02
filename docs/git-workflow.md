# Fluxo de Git para Refatoração

## Baseline e branch

- Repositório inicializado e `.gitignore` atualizado com padrões Node/Vite.
- Branch de trabalho: `refactor/modals`.
- Commit baseline contendo o estado inicial do projeto.

## Checkpoint

- Criado `checkpoint: pre-refactor modals` antes das mudanças.
- Uso: ponto seguro de retorno em caso de regressões.

## Commits de refatoração

- `refactor: ModalService usando mapa de acoes por tipo` aplicando o novo `ACTIONS`.

## Reversões

- Para voltar ao checkpoint (PowerShell sem `&&`):

```
git log --oneline
git checkout refactor/modals
git reset --hard <SHA_DO_CHECKPOINT>
```

## Boas práticas

- Commits pequenos e descritivos com escopo claro.
- Evitar combinações de comandos com `&&` no PowerShell; execute em linhas separadas.
- Sempre validar com `npm run build` após alterações relevantes.

