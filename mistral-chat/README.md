# Mistral Chat

App web mínimo de chat usando a API da Mistral com o SDK oficial em TypeScript.
O modelo usado é `mistral-small-latest` e a `MISTRAL_API_KEY` fica apenas no
servidor — o navegador nunca a vê.

Aplicação independente do plugin Obsidian deste repositório: vive em
`mistral-chat/` com o próprio `package.json` e não afeta o build do plugin.

## Estrutura

```
src/server.ts     Servidor Express (TypeScript): serve a UI e expõe POST /api/chat
public/index.html Interface de chat (HTML/CSS/JS puro, sem framework)
```

## Como rodar localmente

1. Instale as dependências:

   ```bash
   cd mistral-chat
   npm install
   ```

2. Configure sua chave da Mistral:

   ```bash
   cp .env.example .env
   # edite o .env e coloque sua chave:
   # MISTRAL_API_KEY=...
   ```

3. Em modo de desenvolvimento (recarrega a cada alteração):

   ```bash
   npm run dev
   ```

4. Ou em produção:

   ```bash
   npm run build
   npm start
   ```

Abra http://localhost:3000 no navegador.

## API

`POST /api/chat`

```json
{ "messages": [{ "role": "user", "content": "Olá!" }] }
```

Resposta: `{ "reply": "..." }`
