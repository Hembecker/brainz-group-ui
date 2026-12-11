/*
 * Dados estáticos das páginas Temas e Tipografia.
 *
 * Os valores das marcas foram COPIADOS de packages/ui/src/styles/globals.css
 * (camada de marca). Servem só para mostrar as marcas lado a lado, porque os
 * papéis resolvem no :root e uma marca inativa não pode ser lida do CSS.
 * As amostras ao vivo (LiveScale) comparam a marca ativa com esta tabela e
 * avisam quando um valor daqui ficou desatualizado.
 */
import type { AppearanceId } from "@brainz-group/ui/brand/brands"

export const scaleSteps = [
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
] as const

export type ScaleStep = (typeof scaleSteps)[number]

/** Cada marca tem uma cor só: a escala Primária. */
export interface BrandPrimitives {
  primary: Record<ScaleStep, string>
  /** O passo da Primária que guarda a cor da marca. */
  primaryBase: ScaleStep
  ink: string
  fontSans: string
  /** De onde vem a escala, numa linha. */
  source: string
}

/** Por aparência: a marca no estilo padrão, ou o estilo (SyncFlow S1). */
export const brandPrimitives: Record<AppearanceId, BrandPrimitives> = {
  brainz: {
    primary: {
      "100": "#dfeafd",
      "200": "#bfd5fb",
      "300": "#97bcf8",
      "400": "#6da1f4",
      "500": "#4787f0",
      "600": "#2568d8",
      "700": "#1e53af",
      "800": "#1b448d",
      "900": "#1b3b74",
    },
    primaryBase: "500",
    ink: "#1d1d1b",
    fontSans: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
    source: "Paleta oficial da Brainz Group (brand/paleta-primaria.png).",
  },
  sesi: {
    primary: {
      "100": "#edf8ea",
      "200": "#cbecc8",
      "300": "#a2dda1",
      "400": "#75c459",
      "500": "#52ae32",
      "600": "#419128",
      "700": "#356e21",
      "800": "#095840",
      "900": "#05483b",
    },
    primaryBase: "500",
    ink: "#262626",
    fontSans: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
    source: "Tokens oficiais do SI Design System. Só modo claro.",
  },
  "syncflow-s1": {
    primary: {
      "100": "#f6fcf0",
      "200": "#ecf9de",
      "300": "#dff5c8",
      "400": "#cfefab",
      "500": "#bfe98d",
      "600": "#a6cf7d",
      "700": "#89b16b",
      "800": "#6b9157",
      "900": "#507646",
    },
    primaryBase: "500",
    ink: "#373636",
    fontSans: '"Inter Variable", ui-sans-serif, system-ui, sans-serif',
    source: "Escala S1 oficial do SyncFlow, sobre os neutros olive.",
  },
}

/**
 * Qual valor cada papel usa, no claro e no escuro. `token` pode ser uma
 * lista (um por linha na tabela); `dark` fica de fora numa marca sem modo
 * escuro (SESI); `group` abre um subtítulo na tabela.
 */
export interface RoleMapping {
  token: string | string[]
  light: string
  dark?: string
  usage: string
  group?: string
}

export const brandRoleMap: RoleMapping[] = [
  {
    token: "--primary",
    light: "Primária 600",
    dark: "Primária 600",
    usage: "Ação primária (Button padrão, Switch ligado, Checkbox marcado).",
  },
  {
    token: "--primary-hover",
    light: "Primária 700",
    dark: "Primária 700",
    usage: "Hover da ação primária.",
  },
  {
    token: "--primary-pressed",
    light: "Primária 800",
    dark: "Primária 800",
    usage: "Ação primária pressionada.",
  },
  {
    token: "--secondary",
    light: "Primária 100",
    dark: "Primária 900",
    usage:
      "Superfície secundária (Button e Badge secondary): um tom da própria Primária.",
  },
  {
    token: "--secondary-foreground",
    light: "Primária 800",
    dark: "Primária 100",
    usage: "Texto e ícones sobre o secondary.",
  },
  {
    token: "--secondary-hover",
    light: "Primária 200",
    dark: "Primária 800",
    usage: "Hover do secondary.",
  },
  {
    token: "--ring",
    light: "Primária 600",
    dark: "Primária 400",
    usage:
      "Anel de foco de todos os controles. No claro é a 600 desde 2026-11-16 (a 500 tinha 2,81:1 no fundo do campo).",
  },
  {
    token: "--link",
    light: "Primária 600",
    dark: "Primária 300",
    usage: "Texto de link (Button link, links em texto).",
  },
  {
    token: "--link-hover",
    light: "Primária 800",
    dark: "Primária 200",
    usage: "Hover do link.",
  },
  {
    token: "--chart-1 a --chart-5",
    light: "Primária 500 a 900",
    dark: "Primária 200 a 600",
    usage: "Séries dos gráficos (Chart).",
  },
  {
    token: "--sidebar-primary",
    light: "Primária 600",
    dark: "Primária 600",
    usage:
      "Papel do tema do shadcn para destaque de marca na barra lateral. Nenhum componente nem bloco daqui o usa hoje.",
  },
  {
    token: "--sidebar-ring",
    light: "Primária 600",
    dark: "Primária 400",
    usage: "Anel de foco dentro da barra lateral.",
  },
]

/**
 * Papéis que o SESI sobrescreve no bloco dele (globals.css, "SESI — papéis").
 * Só o claro: o SI Design System não tem modo escuro. Os demais papéis seguem
 * as tabelas da Brainz Group.
 */
export const sesiRoleOverrides: RoleMapping[] = [
  {
    group: "Ação e foco",
    token: ["--primary", "--sidebar-primary"],
    light: "Primária 700, texto branco",
    usage: "Branco na Pure (500) dá 2,8:1 e na 600, 3,96:1; na 700, 6,17:1.",
  },
  {
    group: "Ação e foco",
    token: ["--primary-hover", "--primary-pressed"],
    light: "Primária 800 / 900",
    usage: "8,46:1 e 10,52:1 com branco.",
  },
  {
    group: "Ação e foco",
    token: ["--ring", "--sidebar-ring"],
    light: "rosa Highlights/600 (#CA588A)",
    usage:
      "Rosa, como o foco do SI DS, num tom que passa: 3,92:1 na página e 3,98:1 no card (o #F673AD oficial tem 2,63:1).",
  },
  {
    group: "Ação e foco",
    token: ["--link", "--link-hover"],
    light: "Primária 700 / 900",
    usage: "6,17:1 e 10,52:1 no branco.",
  },
  {
    group: "Ação e foco",
    token: ["--destructive", "--destructive-hover"],
    light: "Error 700 / 800",
    usage:
      "A Error/Dark do SI DS (#FC4242) dá 3,5:1 com branco; a 700, 4,69:1.",
  },
  {
    group: "Ação e foco",
    token: "--chart-1 a --chart-5",
    light: "Primária 600 a 900 e #646464",
    usage:
      "Só a 600 a 900 passam de 3:1 no branco; a quinta série é o cinza Neutral/600.",
  },
  {
    group: "Neutros, página e campo",
    token: [
      "--foreground",
      "--card-foreground",
      "--popover-foreground",
      "--accent-foreground",
      "--sidebar-foreground",
      "--sidebar-accent-foreground",
    ],
    light: "Neutral 900 (#262626)",
    usage: "Texto principal: 14,9:1 na página e 15,1:1 no branco.",
  },
  {
    group: "Neutros, página e campo",
    token: "--muted-foreground",
    light: "Neutral 600 (#646464)",
    usage: "Texto de apoio e placeholder: 5,8:1 na página e 5,3:1 na muted.",
  },
  {
    group: "Neutros, página e campo",
    token: ["--muted", "--accent", "--sidebar-accent"],
    light: "Neutral 200 (#F2F2F2)",
    usage: "Superfícies discretas.",
  },
  {
    group: "Neutros, página e campo",
    token: ["--sidebar", "--rail"],
    light: "mist 50 / = --muted",
    usage:
      "A barra lateral e a trilha das Tabs ficam neutras: a barra branca e a trilha no tom do campo da Brainz Group acompanham a página tingida dela, que o SESI não usa.",
  },
  {
    group: "Neutros, página e campo",
    token: ["--border", "--sidebar-border"],
    light: "Neutral 300 (#DFDFDF)",
    usage: "Bordas decorativas, como no SI DS (1,33:1).",
  },
  {
    group: "Neutros, página e campo",
    token: "--input",
    light: "Neutral 600 (#646464)",
    usage: "Borda de controle (Button outline, Toggle, InputOTP): 5,8:1.",
  },
  {
    group: "Neutros, página e campo",
    token: "--page",
    light: "#F9FFF9 (Background/SESI/500)",
    usage:
      "Só o fundo da página. Cards, diálogos e controles continuam brancos.",
  },
  {
    group: "Neutros, página e campo",
    token: ["--field", "--field-border"],
    light: "branco / #DFDFDF",
    usage:
      "O campo contornado do SI DS. A borda oficial tem 1,33:1, aceita como o limite do campo da Brainz Group.",
  },
  {
    group: "Forma",
    token: "--radius",
    light: "0.104rem",
    usage:
      "~4px nos campos (3,7px) e nos botões (4,3px), com os cantos do luma; o Card fica com ~4,3px.",
  },
]

/**
 * Papéis que o SyncFlow S1 sobrescreve no bloco dele (globals.css,
 * "SyncFlow S1 — papéis"). Diferente do SESI, o S1 troca também todos os
 * neutros (Olive do preset b6tOz1yMq, no lugar da mist), nos dois modos.
 * Os contrastes vêm do script de conferência registrado no globals.css.
 */
export const syncflowRoleOverrides: RoleMapping[] = [
  {
    group: "Ação e foco",
    token: ["--primary", "--sidebar-primary"],
    light: "S1 900 (#507646), texto branco",
    dark: "S1 500 (#BFE98D), texto #373636",
    usage:
      "A escala S1 é clara (branco na 600 dá 1,8:1). Claro: 5,22:1 com branco. Escuro: 8,75:1 de texto.",
  },
  {
    group: "Ação e foco",
    token: ["--primary-hover", "--primary-pressed"],
    light: "S1 950 / #304D2D",
    dark: "S1 400 / S1 300",
    usage: "Os do SyncFlow, já sem transparência. Todos acima de 7:1.",
  },
  {
    group: "Ação e foco",
    token: ["--secondary", "--secondary-foreground"],
    light: "S1 200 / S1 950",
    dark: "#333D26 / S1 300",
    usage: "Texto 6,76:1 no claro e 9,82:1 no escuro.",
  },
  {
    group: "Ação e foco",
    token: "--secondary-hover",
    light: "S1 300",
    dark: "#455333",
    usage: "6,36:1 e 7,10:1 com o texto do secundário.",
  },
  {
    group: "Ação e foco",
    token: "--ring",
    light: "S1 800 (#6B9157)",
    dark: "S1 500",
    usage:
      "O foco do SyncFlow, sólido (lá é ring/30). Claro: 3,28:1 na página, 3,05:1 no campo. Escuro: 12,3:1 no card.",
  },
  {
    group: "Ação e foco",
    token: "--sidebar-ring",
    light: "S1 900 (A11Y)",
    dark: "S1 500",
    usage: "No item ativo da barra, a 800 daria 2,81:1; a 900 dá 4,06:1.",
  },
  {
    group: "Ação e foco",
    token: ["--link", "--link-hover"],
    light: "S1 900 / S1 950",
    dark: "S1 400 / S1 300",
    usage: "4,74:1 na página no claro; 15,5:1 no fundo no escuro.",
  },
  {
    group: "Ação e foco",
    token: ["--destructive", "--destructive-foreground"],
    light: "red 700 (A11Y) / branco",
    dark: "red 400 / olive 950",
    usage:
      "No claro, o red 600 das outras marcas tem 4,32:1 na página; o 700, 5,82:1.",
  },
  {
    group: "Ação e foco",
    token: "--chart-1 a --chart-5",
    light: "S1 800, 900, 950, olive 500 e 700",
    dark: "S1 500, 300, 700, 800, olive 400",
    usage:
      "Só verdes e neutros, todos acima de 3:1. O SyncFlow mistura o ciano do S3 e o azul do S5; aqui a marca tem uma cor só.",
  },
  {
    group: "Página, barra lateral e campo",
    token: "--page",
    light: "#F4F4F0",
    dark: "#0C0C09",
    usage:
      "O fundo da página do SyncFlow. No claro, cards, diálogos e controles continuam brancos.",
  },
  {
    group: "Página, barra lateral e campo",
    token: ["--sidebar", "--sidebar-accent"],
    light: "olive 50 / olive 0.915",
    dark: "olive 900 / olive 800",
    usage:
      "Barra lateral mais clara que a página, com o item ativo num tom de trilha, sem sombra.",
  },
  {
    group: "Página, barra lateral e campo",
    token: ["--field", "--rail"],
    light: "#ECECE7",
    dark: "olive 800",
    usage:
      "Campo preenchido e trilha das Tabs e do Skeleton: a olive 200 a 65% na página, já composta.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: ["--background", "--card", "--popover"],
    light: "branco",
    dark: "#0C0C09 / olive 900",
    usage: "No escuro, o fundo é o da página; cards e menus na olive 900.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: "--foreground",
    light: "olive 950",
    dark: "olive 50",
    usage: "17,8:1 na página no claro; 18,9:1 no escuro.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: "--muted-foreground",
    light: "olive 600 (A11Y)",
    dark: "olive 400",
    usage: "A olive 500 do preset dá 4,26:1 no branco; a 600, 6,91:1.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: ["--muted", "--accent"],
    light: "olive 100",
    dark: "olive 800",
    usage: "Superfícies discretas e hovers.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: "--border",
    light: "olive 200",
    dark: "branco a 8% (A11Y)",
    usage:
      "No escuro, 8% e não 10%, para o realce de sintaxe do Code Block manter 4,5:1 na linha realçada.",
  },
  {
    group: "Neutros (Olive no lugar da mist)",
    token: "--input",
    light: "olive 500 (A11Y)",
    dark: "branco a 40%",
    usage:
      "Borda de controle: 3,86:1 na página (a olive 200 do preset dá 1,23:1).",
  },
  {
    group: "Forma",
    token: "--radius",
    light: "0.625rem",
    dark: "0.625rem",
    usage:
      "O raio medium (default) do shadcn, o mesmo da Brainz Group: pílula nos controles e 26px no Card.",
  },
]

export const neutralRoleMap: RoleMapping[] = [
  {
    token: "--background",
    light: "branco",
    dark: "mist 950",
    usage: "Fundo da página.",
  },
  {
    token: "--foreground",
    light: "mist 950",
    dark: "mist 50",
    usage: "Texto principal.",
  },
  {
    token: "--page",
    light: "oklch(0.984 0.012 258) (#F5FAFF)",
    dark: "= --background",
    usage:
      "Fundo da página (body, área principal do Dashboard, Login e Cadastro), tingido na matiz do azul da marca. Os controles e os cards continuam brancos (--background), e o card se separa pela sombra e pelo contorno. Clara o bastante para o vermelho de erro (4,54:1) e o verde de sucesso (4,78:1) passarem nela.",
  },
  {
    token: "--rail",
    light: "mist 200 (o tom do campo)",
    dark: "= --muted",
    usage:
      "Trilha das Tabs, osso do Skeleton e blocos de exemplo do Dashboard. No claro tem o tom do campo, porque a --muted sumiria na página tingida (1,06:1); 1,19:1 na página.",
  },
  {
    token: ["--card", "--popover"],
    light: "branco",
    dark: "mist 900",
    usage: "Cartões, menus e diálogos.",
  },
  {
    token: ["--muted", "--accent"],
    light: "mist 100",
    dark: "mist 800",
    usage: "Superfícies discretas e destaque de itens de menu.",
  },
  {
    token: "--muted-foreground",
    light: "mist 600 (A11Y)",
    dark: "mist 400",
    usage: "Texto de apoio (descrições, placeholders).",
  },
  {
    token: "--border",
    light: "mist 200",
    dark: "branco a 10%",
    usage: "Bordas decorativas.",
  },
  {
    token: "--input",
    light: "mist 500 (A11Y)",
    dark: "branco a 40% (A11Y)",
    usage: "Borda de controle (Button outline, Toggle, InputOTP, Progress).",
  },
  {
    token: "--field",
    light: "mist 200",
    dark: "mist 800",
    usage: "Fundo dos campos (Input, Select, Textarea).",
  },
  {
    token: "--field-border",
    light: "transparente",
    dark: "transparente",
    usage:
      "Borda dos campos. Transparente na Brainz Group (campo preenchido, sem borda); o SESI a usa.",
  },
  {
    token: "--destructive",
    light: "red 600",
    dark: "red 400",
    usage: "Ações destrutivas e erros (PROVISÓRIO).",
  },
  {
    token: ["--success", "--success-foreground"],
    light: "green 700 / branco",
    dark: "green 400 / mist 950",
    usage:
      "Sucesso e variação favorável (KPI). Igual em todas as marcas, como o vermelho de erro: 5,0:1 no branco no claro, 11,3:1 no fundo no escuro.",
  },
  {
    token: "--sidebar",
    light: "branco",
    dark: "mist 900",
    usage: "Fundo da barra lateral, mais claro que a página no claro.",
  },
  {
    token: ["--sidebar-accent", "--sidebar-accent-foreground"],
    light: "Primária 100 / mist 900",
    dark: "mist 800 / mist 50",
    usage:
      "Item ativo e hover da barra lateral. No claro o fundo fica no tom da marca e o texto na escala neutra, como no SyncFlow S1: 14,3:1 de texto, e o anel tem 4,3:1 nele.",
  },
]

/**
 * Pares medidos ao vivo na tabela de tokens semânticos. `against` é o fundo
 * (ou o texto) contra o qual o papel é medido; `min` é o mínimo WCAG
 * (4,5 texto, 3 não texto); sem `min`, o papel é decorativo ou foi uma escolha
 * anotada no globals.css. `notes` traz os números anotados no globals.css para
 * a Brainz Group (claro / escuro).
 */
export interface ContrastPair {
  token: string
  against: string
  label: string
  min?: number
  /** Texto exibido no lugar de "decorativo" quando o par não tem mínimo. */
  status?: string
  notes: string
}

export const contrastPairs: ContrastPair[] = [
  {
    token: "--foreground",
    against: "--background",
    label: "texto no fundo",
    min: 4.5,
    notes: "19,7:1 / 19,0:1",
  },
  {
    token: "--foreground",
    against: "--page",
    label: "texto na página",
    min: 4.5,
    notes: "18,8:1 / 19,0:1",
  },
  {
    token: "--muted-foreground",
    against: "--background",
    label: "texto de apoio no fundo",
    min: 4.5,
    notes: "7,4:1 / 8,1:1",
  },
  {
    token: "--muted-foreground",
    against: "--muted",
    label: "texto de apoio na muted",
    min: 4.5,
    notes: "6,6:1 / 6,1:1",
  },
  {
    token: "--primary-foreground",
    against: "--primary",
    label: "texto na primary",
    min: 4.5,
    notes: "5,2:1 / 5,2:1",
  },
  {
    token: "--primary-foreground",
    against: "--primary-hover",
    label: "texto na primary-hover",
    min: 4.5,
    notes: "7,2:1 / 7,2:1",
  },
  {
    token: "--secondary-foreground",
    against: "--secondary",
    label: "texto na secondary",
    min: 4.5,
    notes: "7,7:1 / 9,0:1",
  },
  {
    token: "--secondary-foreground",
    against: "--secondary-hover",
    label: "texto na secondary-hover",
    min: 4.5,
    notes: "6,3:1 / 7,7:1",
  },
  {
    token: "--primary",
    against: "--card",
    label: "primária no card (Checkbox marcado, Switch ligado)",
    min: 3,
    notes: "5,2:1 / 3,35:1",
  },
  {
    token: "--link",
    against: "--background",
    label: "link no fundo",
    min: 4.5,
    notes: "5,2:1 / 10,2:1",
  },
  {
    token: "--ring",
    against: "--background",
    label: "anel de foco no fundo",
    min: 3,
    notes: "5,2:1 / 7,6:1",
  },
  {
    token: "--ring",
    against: "--page",
    label: "anel de foco na página",
    min: 3,
    notes: "4,9:1 / 7,6:1",
  },
  {
    token: "--ring",
    against: "--card",
    label: "anel de foco no card",
    min: 3,
    notes: "5,2:1 / 6,7:1",
  },
  {
    token: "--sidebar-ring",
    against: "--sidebar",
    label: "anel de foco na barra lateral",
    min: 3,
    notes: "5,2:1 / 6,7:1",
  },
  {
    token: "--input",
    against: "--background",
    label: "borda de controle no fundo",
    min: 3,
    notes: "4,6:1 / 3,8:1",
  },
  {
    token: "--destructive",
    against: "--background",
    label: "texto de erro no fundo (FieldError)",
    min: 4.5,
    notes: "4,8:1 / 6,8:1",
  },
  {
    token: "--success",
    against: "--background",
    label: "texto de sucesso no fundo (KPI)",
    min: 4.5,
    notes: "5,0:1 / 11,3:1",
  },
  {
    token: "--chart-1",
    against: "--background",
    label: "série 1 no fundo",
    min: 3,
    notes: "3,5:1 / 13,3:1",
  },
  {
    token: "--chart-2",
    against: "--background",
    label: "série 2 no fundo",
    min: 3,
    notes: "5,2:1 / 10,2:1",
  },
  {
    token: "--chart-3",
    against: "--background",
    label: "série 3 no fundo",
    min: 3,
    notes: "7,2:1 / 7,6:1",
  },
  {
    token: "--chart-4",
    against: "--background",
    label: "série 4 no fundo",
    min: 3,
    notes: "9,3:1 / 5,6:1",
  },
  {
    token: "--chart-5",
    against: "--background",
    label: "série 5 no fundo",
    min: 3,
    notes: "10,9:1 / 3,8:1",
  },
  {
    token: "--sidebar-primary-foreground",
    against: "--sidebar-primary",
    label: "papel do tema, sem uso hoje",
    min: 4.5,
    notes: "5,2:1 / 5,2:1",
  },
  {
    token: "--border",
    against: "--background",
    label: "borda decorativa",
    notes: "1,2:1 / ~1,25:1 (decorativa)",
  },
  {
    token: "--field",
    against: "--background",
    label: "limite do campo preenchido",
    status: "escolha do usuário (A11Y)",
    notes: "1,25:1 / 1,33:1 (escolha do usuário, A11Y)",
  },
  {
    token: "--field-border",
    against: "--background",
    label: "borda do campo (o limite quando o campo não tem preenchimento)",
    status: "escolha do usuário (A11Y)",
    notes:
      "transparente nos dois modos (SESI claro: 1,33:1 no branco, 1,31:1 na página, escolha do usuário)",
  },
]
