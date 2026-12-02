# @brainz-group/ui

Design System da Big Brain (Brainz Group UI): componentes shadcn/ui (versão
Base UI), blocos, tokens e as marcas Brainz Group, SESI e SyncFlow S1, com modo
claro e escuro.

A documentação completa, com cada componente, fica no Storybook:
https://brainz-group-ui.vercel.app

## Instalar

O pacote é público no npm, sem token nem `.npmrc`:

```sh
npm install @brainz-group/ui react react-dom
npm install -D tailwindcss @tailwindcss/vite @vitejs/plugin-react vite
```

Requisitos (`peerDependencies`): React 19.2 ou mais novo e Tailwind 4.3 ou
mais novo. Conferido com Vite 8.

## Usar

```ts
// vite.config.ts
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({ plugins: [react(), tailwindcss()] })
```

```tsx
// src/main.tsx
import "@brainz-group/ui/globals.css" // a entrada do Tailwind e os tokens
import { Button } from "@brainz-group/ui/components/button"
```

O `globals.css` já traz o `@import "tailwindcss"`: não importe o Tailwind de
novo.

A marca e o modo ficam no `<html>`:

```html
<html lang="pt-BR" data-brand="syncflow-s1" class="dark"></html>
```

- **Marca:** `data-brand` aceita `brainz` (o padrão, também sem o atributo),
  `sesi` e `syncflow-s1`.
- **Modo escuro:** a classe `dark`.

## Caminhos de import

| Caminho                         | Conteúdo                                        |
| ------------------------------- | ----------------------------------------------- |
| `@brainz-group/ui/globals.css`  | tokens de todas as marcas e entrada do Tailwind |
| `@brainz-group/ui/components/*` | componentes (`button`, `dialog`, `sidebar`…)    |
| `@brainz-group/ui/blocks/*`     | blocos (`dashboard`, `login`, `signup`…)        |
| `@brainz-group/ui/brand/*`      | registro de marcas, logos e `use-brand`         |
| `@brainz-group/ui/hooks/*`      | hooks (`use-mobile`…)                           |
| `@brainz-group/ui/lib/*`        | utilitários (`utils`, `highlighter`)            |

Licença: todos os direitos reservados à Big Brain (`UNLICENSED`). O pacote é
público para instalar, mas o uso fora dos projetos da Big Brain não está
licenciado.

Inclui uma cópia do `shadcn/tailwind.css` (MIT, Copyright (c) 2023 shadcn),
com o aviso de licença no próprio arquivo (`styles/shadcn-tailwind.css`).
