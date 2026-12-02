# @hembecker/brainz-group-ui

Design System da Big Brain (Brainz Group UI): componentes shadcn/ui (versão
Base UI), blocos, tokens e as marcas Brainz Group, SESI e SyncFlow S1, com modo
claro e escuro.

A documentação completa, com cada componente, fica no Storybook:
https://brainz-group-ui.vercel.app

## Instalar

O pacote é privado, no GitHub Packages. Você precisa de acesso ao pacote e de
um token clássico do GitHub com `read:packages`, guardado na variável
`NPM_TOKEN`. No `.npmrc` do projeto:

```ini
@hembecker:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

```sh
npm install @hembecker/brainz-group-ui react react-dom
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
import "@hembecker/brainz-group-ui/globals.css" // a entrada do Tailwind e os tokens
import { Button } from "@hembecker/brainz-group-ui/components/button"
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

| Caminho                                   | Conteúdo                                        |
| ----------------------------------------- | ----------------------------------------------- |
| `@hembecker/brainz-group-ui/globals.css`  | tokens de todas as marcas e entrada do Tailwind |
| `@hembecker/brainz-group-ui/components/*` | componentes (`button`, `dialog`, `sidebar`…)    |
| `@hembecker/brainz-group-ui/blocks/*`     | blocos (`dashboard`, `login`, `signup`…)        |
| `@hembecker/brainz-group-ui/brand/*`      | registro de marcas, logos e `use-brand`         |
| `@hembecker/brainz-group-ui/hooks/*`      | hooks (`use-mobile`…)                           |
| `@hembecker/brainz-group-ui/lib/*`        | utilitários (`utils`, `highlighter`)            |

Inclui uma cópia do `shadcn/tailwind.css` (MIT, Copyright (c) 2023 shadcn),
com o aviso de licença no próprio arquivo (`styles/shadcn-tailwind.css`).
