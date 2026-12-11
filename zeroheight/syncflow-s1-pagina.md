# Rascunho: página "SyncFlow S1" no Zeroheight

> **Rascunho para revisão. Não publicar sem aprovação.**
> O MCP do Zeroheight respondeu, em 2026-12-02, "No styleguides in this
> organization have MCP access via login enabled. An admin can enable access in
> each styleguide's MCP settings." Por isso nada foi criado nem importado no
> Zeroheight: esta página e o `syncflow-s1.tokens.json` ficam prontos para
> alguém com acesso colar e importar.

## 1. Onde entra

- **Styleguide:** o do Brainz Group UI (ainda não identificado, porque o MCP
  não lista nenhum styleguide). O styleguide 77902 ("SI Design System") é do
  cliente SESI e **não** é o destino.
- **Marca e estilo:** desde 2026-12-11 o SyncFlow S1 é um **estilo da marca
  Brainz Group** (`data-style="syncflow-s1"`), e não uma terceira marca. Onde a
  página de temas lista as marcas "Brainz Group" e "SESI", o SyncFlow S1 entra
  dentro da Brainz Group, como o estilo dela ao lado do padrão. Se a página usa
  um embed do Storybook, troque a URL do embed por
  `https://brainz-group-ui.vercel.app/?path=/docs/temas--docs&globals=style:syncflow-s1`
  (claro) e `…&globals=style:syncflow-s1;mode:dark` (escuro). Esse endereço
  só funciona depois do push desta branch para a `master`.
- **Token Manager** (o caminho da importação por JSON):
  1. Tokens › **Create token set** › nome: `SyncFlow S1`;
  2. **JSON import**, enviar `zeroheight/syncflow-s1.tokens.json`;
  3. **Continue** › **Finish**.

  O arquivo é W3C DTCG: cores em hex sRGB (sem `oklch`), apelidos
  `{syncflow-s1.…}` e 128 tokens. A importação por JSON não tem modos
  documentados, então o claro e o escuro vêm como dois grupos
  (`semantic.light` e `semantic.dark`), e não como dois modos de uma coleção.
  Se o styleguide sincroniza tokens por repositório (GitHub), aponte para o
  mesmo arquivo.

## 2. Texto da página

### SyncFlow S1

O estilo do produto SyncFlow no módulo S1, dentro da marca Brainz Group. Ele usa os mesmos componentes, as
mesmas stories, a mesma tipografia (Inter) e as mesmas regras de
acessibilidade da Brainz Group e do SESI. Só os tokens mudam.

- **Uma cor só, o verde do S1** (500 = `#BFE98D`). O ciano do S3 e o azul do
  S5 aparecem só no gradiente do logo do SyncFlow.
- **Neutros Olive** do preset shadcn `b6tOz1yMq` (estilo luma, base olive,
  raio `0.875rem`).
- **Ajustes do SyncFlow S1:**
  - fundo da página `#F4F4F0` no claro e `#0C0C09` no escuro;
  - barra lateral olive 50, com o item ativo num tom de trilha, sem sombra
    (desde 2026-12-02 o SyncFlow trocou os tons da página e da barra);
  - campos e trilha das Tabs no mesmo tom (`#ECECE7`);
  - raio maior.
- **Erro e fonte:** o vermelho de erro e a Inter são os mesmos das outras
  marcas.

#### Como usar

```html
<!-- claro -->
<html lang="pt-BR" data-style="syncflow-s1"></html>
<!-- escuro -->
<html lang="pt-BR" data-style="syncflow-s1" class="dark"></html>
```

```ts
import { setStyle } from "@brainz-group/ui/brand/use-brand"
setStyle("syncflow-s1")
```

O estilo (`data-style`) e o modo (`.dark`) são independentes. A marca
(`data-brand`) é a Brainz Group, a padrão; no SESI, o estilo não muda nada.

- **Voltar ao estilo padrão:** tire o atributo ou passe `"default"`.
- **`data-module`:** o do SyncFlow não é lido aqui.
- **Fora do escopo:** a adoção no app do SyncFlow.

### Mapa dos tokens

As primitivas ficam em `primitive.s1` (50 a 950) e `primitive.olive` (50 a
950). O nome CSS de cada papel é `--<papel>`.

| Papel                            | Claro                                  | Escuro                            | Nota                             |
| -------------------------------- | -------------------------------------- | --------------------------------- | -------------------------------- |
| page                             | `#F4F4F0`                              | `#0C0C09`                         | Fundo da página                  |
| background / card / popover      | branco                                 | `#0C0C09` / olive 900 / olive 900 |                                  |
| foreground                       | olive 950                              | olive 50                          | 17,8:1 / 18,9:1                  |
| primary / -foreground            | S1 900 / branco                        | S1 500 / grafite `#373636`        | 5,22:1 / 8,75:1                  |
| primary-hover / -pressed         | S1 950 / `#304D2D`                     | S1 400 / S1 300                   |                                  |
| secondary / -foreground / -hover | S1 200 / S1 950 / S1 300               | `#333D26` / S1 300 / `#455333`    | 6,76:1 / 9,82:1                  |
| muted / accent                   | olive 100                              | olive 800                         |                                  |
| muted-foreground                 | olive 600 (A11Y)                       | olive 400                         | 6,91:1 / 8,43:1                  |
| border                           | olive 200                              | branco a 8% (A11Y)                | decorativa                       |
| input                            | olive 500 (A11Y)                       | branco a 40% (A11Y)               | 4,26:1 / 3,79:1                  |
| field / rail                     | `#ECECE7`                              | olive 800                         | campo sem borda; trilha das Tabs |
| ring                             | S1 800                                 | S1 500                            | 3,05:1 no campo / 12,3:1 no card |
| link / link-hover                | S1 900 / S1 950                        | S1 400 / S1 300                   | 4,74:1 / 15,5:1                  |
| chart-1…5                        | S1 800, 900, 950, olive 500, olive 700 | S1 500, 300, 700, 800, olive 400  | ≥3:1                             |
| sidebar                          | olive 50                               | olive 900                         |                                  |
| sidebar-accent                   | `#E3E3DD`                              | olive 800                         | item ativo                       |
| sidebar-ring                     | S1 900 (A11Y)                          | S1 500                            | 4,06:1 no item ativo             |
| sidebar-primary                  | S1 900 / branco                        | S1 500 / grafite                  |                                  |
| destructive                      | red 700 (A11Y)                         | red 400, texto olive 950          | 5,82:1 na página / 6,77:1        |
| success                          | green 700                              | green 400                         | igual em todas as marcas         |

**Ajustes de acessibilidade em relação ao SyncFlow da Vitru** (marcados como
A11Y):

| Token                    | Aqui                      | Motivo                                                                                              |
| ------------------------ | ------------------------- | --------------------------------------------------------------------------------------------------- |
| muted-foreground (claro) | olive 600                 | A olive 500 do preset dá 4,26:1 no branco.                                                          |
| input (claro)            | olive 500                 | A olive 200 do preset dá 1,23:1.                                                                    |
| input (escuro)           | branco a 40%              | No SyncFlow é 15%.                                                                                  |
| field (claro)            | `#ECECE7`, opaco          | O tom do SyncFlow (olive 200 a 65% na página), já composto; na olive 200 o anel cairia para 2,94:1. |
| sidebar-ring (claro)     | S1 900                    | A S1 800 tem 2,81:1 no item ativo.                                                                  |
| destructive (claro)      | red 700                   | O red 600 tem 4,32:1 na página `#F4F4F0`.                                                           |
| Anel de foco             | sólido, 3px, afastado 2px | No SyncFlow é `ring/30`.                                                                            |
| Gráficos                 | só verdes S1 e Olive      | O SyncFlow mistura o S3 e o S5, e o s5-300 dá 2,53:1.                                               |
| border (escuro)          | branco a 8%               | Com 10% sobre a olive 800, a linha realçada de um bloco de código ficaria com 4,44:1.               |
| Misturas de cor          | hex fixos                 | Os `color-mix` com transparência do SyncFlow viraram hex.                                           |

### Estados dos componentes

As imagens estão em `zeroheight/capturas/`, em pares claro/escuro. As do claro foram feitas antes da troca de tons de 2026-12-02 (página, barra lateral e campos) e precisam ser refeitas:

| Componente | Estado                              | Arquivos                                            |
| ---------- | ----------------------------------- | --------------------------------------------------- |
| Button     | primário com foco (S1 900 / S1 500) | `syncflow-s1-button-primario-{claro,escuro}.png`    |
| Button     | contorno com foco por teclado       | `syncflow-s1-button-{claro,escuro}.png`             |
| Button     | secundário                          | `syncflow-s1-button-secundario-{claro,escuro}.png`  |
| Button     | destrutivo                          | `syncflow-s1-button-destrutivo-{claro,escuro}.png`  |
| Tabs       | foco na aba selecionada             | `syncflow-s1-tabs-foco-aba-{claro,escuro}.png`      |
| Tabs       | aba selecionada, foco no painel     | `syncflow-s1-tabs-{claro,escuro}.png`               |
| Input      | foco                                | `syncflow-s1-input-{claro,escuro}.png`              |
| Input      | inválido                            | `syncflow-s1-input-invalido-{claro,escuro}.png`     |
| Table      | padrão                              | `syncflow-s1-table-{claro,escuro}.png`              |
| Table      | linha selecionada (Checkbox)        | `syncflow-s1-table-selecao-{claro,escuro}.png`      |
| Sidebar    | item ativo (Início)                 | `syncflow-s1-sidebar-item-ativo-{claro,escuro}.png` |
| Sidebar    | menu da equipe aberto               | `syncflow-s1-sidebar-{claro,escuro}.png`            |

### Testes

A bateria de stories com o axe roda no S1 claro e no S1 escuro
(`npm run test:syncflow-s1 -w @workspace/storybook`). O CI roda essa bateria
junto com a da Brainz Group (claro, escuro e RTL) e a do SESI.
