# Arquitetura de Modais

## Visão Geral

- `ModalService` orquestra abertura, conteúdo e confirmação dos modais.
- `ModalDialog` é o componente base de UI que renderiza cabeçalho, corpo e rodapé.
- A lógica de confirmação foi refatorada para um mapa de ações por tipo (`ACTIONS`).

## Onde está no código

- `src/components/modais/modalService/modalService.jsx`
- `src/components/modais/modalDialog/modalDialog.jsx`

## Fluxo de uso

- Um componente pai mantém um `ref` para `ModalService` e chama `openModal(type, data)`.
- `ModalService` guarda estado `{ isOpen, type, data, isLoading }` e renderiza `ModalDialog` com base em `getModalConfig()`.
- Ao confirmar, `handleModalConfirm` executa `ACTIONS[type](data)` e fecha o modal.

## Ações por tipo

- O `switch` foi substituído por `ACTIONS`, um objeto `tipo → função async`.
- Exemplo de estrutura:

```js
const ACTIONS = {
  'adicionar-amigo': async (data) => fetch('/api/adicionar-amigo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: data.userId }) }),
  'denunciar': async (data) => fetch('/api/denunciar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: data.userId, motivo: data.motivo || 'Comportamento inadequado' }) }),
  // ...demais tipos
};
```

## Configuração de conteúdo

- `getModalConfig()` define `title`, `confirmText`, `confirmButtonClass` e `content` JSX por tipo.
- Mantém os conteúdos existentes (incluindo `ProfileThumb` e blocos de aviso).

## Como abrir uma modal

```jsx
// Exemplo a partir de um componente pai
const modalRef = useRef(null);

// abrir -- chamado em um handler especifico no componente q utiliza a modal.
modalRef.current?.openModal('denunciar', { userId, onSuccess: () => {/* ... */} });
```

## Adicionar um novo tipo de modal

1. Adicione a ação em `ACTIONS['novo-tipo'] = async (data) => { ... }`.
2. Adicione a configuração em `getModalConfig()` para `novo-tipo` com `title`, `confirmText`, `confirmButtonClass`, `content`.
3. Abra com `openModal('novo-tipo', data)`.

## Tratamento de sucesso/erro

- Em sucesso: fecha a modal e chama `data.onSuccess()` se existir.
- Em erro: loga e chama `data.onError(error)` se existir.

## Operações (ACTIONS)

- Localização: `src/components/modais/modalService/modalService.jsx:5`.
- Cada chave do objeto representa um tipo de modal e sua operação HTTP.

### adicionar-amigo
- Endpoint: `POST /api/adicionar-amigo`
- Body: `{ userId }`
- Código: `src/components/modais/modalService/modalService.jsx:6`

### adicionar-fa
- Endpoint: `POST /api/adicionar-fa`
- Body: `{ userId }`
- Código: `src/components/modais/modalService/modalService.jsx:9`

### apadrinhar
- Endpoint: `POST /api/apadrinhar`
- Body: `{ userId }`
- Código: `src/components/modais/modalService/modalService.jsx:12`

### denunciar
- Endpoint: `POST /api/denunciar`
- Body: `{ userId, motivo? }` (padrão: `Comportamento inadequado`)
- Código: `src/components/modais/modalService/modalService.jsx:15`

### bloquear
- Endpoint: `POST /api/bloquear`
- Body: `{ userId }`
- Código: `src/components/modais/modalService/modalService.jsx:18`

### enviar-recado
- Endpoint: `POST /api/enviar-recado`
- Body: `{ userId, mensagem }`
- Código: `src/components/modais/modalService/modalService.jsx:21`

### deletar-foto
- Endpoint: `DELETE /api/fotos/:photoId`
- Body: sem corpo
- Código: `src/components/modais/modalService/modalService.jsx:24`

### alterar-privacidade
- Endpoint: `PATCH /api/fotos/:photoId/privacidade`
- Body: `{ privacidade }` (`publica` | `privada`)
- Código: `src/components/modais/modalService/modalService.jsx:27`

### Resposta e erros
- Em todas as operações, se `response.ok` for falso, um erro é lançado.
- Em sucesso: `closeModal()` e `data.onSuccess?.()`.
- Em erro: `console.error` e `modal.data?.onError(error)`.

## Remoção do ponteModal e padrão único

- A implementação local `ponteModal` foi removida para evitar duplicação de estado e UI.
- A `ModalDialog` deve ser renderizada apenas pelo `ModalService`.
- Os componentes acionam modais via `ref` exposto por `ModalService`.

### Como renderizar
- Renderize o `ModalService` uma única vez no componente de página/contêiner.
- Exemplo: `src/components/perfil-midia.jsx:409`.

### Como abrir
```jsx
const modalRef = useRef(null);
// ...
<ModalService ref={modalRef} />
// ...
modalRef.current?.openModal('denunciar', { userId: 'USER_123' });
```

### Migração de handlers
- Qualquer chamada anterior de `openModal` local deve apontar para `modalRef.current?.openModal(type, data)`.
- Conteúdos específicos devem ser definidos em `getModalConfig()` do `ModalService`.
