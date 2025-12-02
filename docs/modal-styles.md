# Estilos das Modais

## Estrutura de UI

- `ModalDialog` define cabeçalho, corpo e rodapé com divisores visuais.
- Texto e espaçamentos foram ajustados para legibilidade e consistência.

## Dividers

- Foram adicionadas linhas divisórias entre cabeçalho, corpo e rodapé.
- Impacto: separação clara de seções, melhorando hierarquia visual.

## Overlay

- Overlay utiliza `bg-black/50` para um escurecimento suave do fundo.
- Mantém foco no conteúdo da modal sem esconder completamente o contexto.

## Corpo da modal

- Classe `modal-body` no conteúdo principal padroniza espaçamentos internos.
- Conteúdos de aviso utilizam blocos `bg-*-50` com `border` e `text-*` para semântica.

## Alinhamento do `ProfileThumb`

- `position="static"` em modais como “Denunciar” e “Bloquear” elimina sobreposições.
- Resultado: preview do perfil aparece antes do bloco de aviso, melhorando leitura.

## Ajustes práticos

- Evitar `position: absolute` no corpo da modal para componentes de preview.
- Usar classes utilitárias para transições e hover nos botões de confirmação.

## Remoção de CSS global e uso de utilitários

- Regras genéricas em `style.css` para `.modal-body` foram removidas.
- O alinhamento passa a ser feito diretamente nos conteúdos com Tailwind:
  - `flex items-center gap-3` para alinhar thumb e textos.
  - `position="static"` no `ProfileThumb` quando exibido dentro de modais.
