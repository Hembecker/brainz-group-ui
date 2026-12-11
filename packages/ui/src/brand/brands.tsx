/*
 * Registro de marcas e estilos. As cores e a fonte ficam no globals.css
 * (camada de marca, `:root[data-brand="<id>"]`, e de estilo,
 * `[data-style="<id>"]`); aqui fica o que o CSS não carrega: nome, logo,
 * símbolo e se a marca é ilustrativa (cores, fonte ou logo fora do material
 * oficial).
 *
 * Marca e estilo (2026-12-11, pedido do usuário): as marcas são a Brainz
 * Group e o SESI. Cada marca tem estilos; o primeiro é o padrão (`default`).
 * Um estilo de produto mora dentro de uma marca: o SyncFlow S1 é um produto da
 * Brainz Group, então é um estilo dela, e não uma terceira marca (foi uma
 * marca até a 0.1.0). Um estilo pode trazer a identidade do produto (nome,
 * logo e símbolo); sem isso, vale a da marca.
 *
 * Para adicionar uma marca: um bloco `:root[data-brand="<id>"]` no
 * globals.css com a escala Primária (uma cor só) que cumpre o contrato de
 * contraste, e uma entrada aqui. Para um estilo: um bloco com
 * `[data-style="<id>"]` restrito à marca e uma entrada em `styles`. Nenhum
 * componente muda.
 */
import * as React from "react"

import { BrainzLogo, BrainzMark } from "./brainz-logo"
import { SesiLogo, SesiMark } from "./sesi-logo"
import { SyncflowLogo, SyncflowS1Mark } from "./syncflow-logo"

export type BrandId = "brainz" | "sesi"

/** Estilos de todas as marcas. `default` é o estilo padrão de cada uma. */
export type StyleId = "default" | "syncflow-s1"

/**
 * Chave de uma aparência (marca + estilo): o id da marca no estilo padrão, ou
 * o id do estilo. Serve para tabelas que mudam por aparência (escalas e
 * tokens da documentação, modos de teste).
 */
export type AppearanceId = "brainz" | "sesi" | "syncflow-s1"

type LogoComponent = React.ComponentType<
  React.ComponentProps<"svg"> & { title?: string }
>

/** O que aparece na tela: o nome, o logo e o símbolo. */
interface Identity {
  /** Nome exibido (logo, título, seletores). */
  name: string
  /** Uma frase sobre a origem dos valores, para a documentação. */
  description: string
  /** true quando cores, fonte ou logo não vêm de um material oficial. */
  illustrative: boolean
  /** Logo completo; usa currentColor para a parte em tinta. */
  Logo: LogoComponent
  /** Símbolo, para espaços pequenos. */
  Mark: LogoComponent
  /**
   * Como aparece no cabeçalho dos blocos (Dashboard, Login e Cadastro):
   * "mark" é o símbolo com o nome em texto; "logo" é o logo completo, que já
   * traz o nome (o nome continua para o leitor de tela, em texto `sr-only`).
   * Com a barra do Dashboard recolhida, vale o símbolo.
   */
  headerLogo: "mark" | "logo"
}

export interface StyleDefinition extends Partial<Identity> {
  id: StyleId
  /** Nome do estilo no seletor ("Padrão", "SyncFlow S1"). */
  label: string
}

export interface BrandDefinition extends Identity {
  id: BrandId
  /** Estilos da marca; o primeiro é o padrão (`default`). */
  styles: [StyleDefinition, ...StyleDefinition[]]
}

/** A marca e o estilo resolvidos, com a identidade que vale na tela. */
export interface Appearance extends Identity {
  /** Chave única da aparência (veja `AppearanceId`). */
  key: AppearanceId
  /** Id da marca (o que vai no `data-brand`). */
  id: BrandId
  brand: BrandDefinition
  style: StyleDefinition
}

export const defaultBrandId: BrandId = "brainz"
export const defaultStyleId: StyleId = "default"

const defaultStyle: StyleDefinition = { id: "default", label: "Padrão" }

export const brands: Record<BrandId, BrandDefinition> = {
  brainz: {
    id: "brainz",
    name: "Brainz Group",
    description:
      "Marca padrão. Uma cor só: a Primária da paleta oficial (brand/paleta-primaria.png, base 500 = #4787F0).",
    illustrative: false,
    Logo: BrainzLogo,
    Mark: BrainzMark,
    headerLogo: "mark",
    styles: [
      defaultStyle,
      {
        id: "syncflow-s1",
        label: "SyncFlow S1",
        name: "SyncFlow S1",
        description:
          "Estilo do produto SyncFlow, módulo S1, dentro da Brainz Group: uma cor só, o verde do S1 (500 = #BFE98D), sobre os neutros Olive do preset shadcn b6tOz1yMq, com os ajustes do SyncFlow S1 da Vitru (fundo da página, barra lateral e raio de 0.625rem, o mesmo da Brainz Group). Logo e símbolo oficiais do SyncFlow (brand/syncflow-logo.svg e brand/syncflow-s1-simbolo.svg).",
        illustrative: false,
        Logo: SyncflowLogo,
        Mark: SyncflowS1Mark,
        headerLogo: "mark",
      },
    ],
  },
  sesi: {
    id: "sesi",
    name: "SESI",
    description:
      "Tokens oficiais do SI Design System (Sistema Indústria): uma cor só, o verde (Pure #52AE32), neutros, vermelho de erro, Inter, raio de 4px e o fundo da página #F9FFF9. O logo e o símbolo são os oficiais do SI DS (brand/sesi-logo.svg e brand/sesi-simbolo.svg).",
    illustrative: false,
    Logo: SesiLogo,
    Mark: SesiMark,
    // O SESI aparece com o logo colorido completo nos cabeçalhos (pedido do
    // usuário em 2026-11-16); o favicon fica para a barra recolhida.
    headerLogo: "logo",
    styles: [defaultStyle],
  },
}

export const brandList = Object.values(brands)

/** Os ids dos estilos de todas as marcas, sem repetir. */
export const styleIds = [
  ...new Set(brandList.flatMap((brand) => brand.styles.map((s) => s.id))),
] as StyleId[]

export function isBrandId(value: unknown): value is BrandId {
  // `Object.hasOwn`, e não `in`: o `in` aceitaria chaves herdadas do
  // Object.prototype ("toString", "constructor"), que não são marcas.
  return typeof value === "string" && Object.hasOwn(brands, value)
}

function build(brand: BrandDefinition, style: StyleDefinition): Appearance {
  // A identidade do estilo (se ele tiver uma) ganha da marca, campo a campo.
  return {
    name: style.name ?? brand.name,
    description: style.description ?? brand.description,
    illustrative: style.illustrative ?? brand.illustrative,
    Logo: style.Logo ?? brand.Logo,
    Mark: style.Mark ?? brand.Mark,
    headerLogo: style.headerLogo ?? brand.headerLogo,
    key: (style.id === "default" ? brand.id : style.id) as AppearanceId,
    id: brand.id,
    brand,
    style,
  }
}

/** Todas as aparências: cada marca em cada estilo, na ordem do registro. */
export const appearanceList: Appearance[] = brandList.flatMap((brand) =>
  brand.styles.map((style) => build(brand, style))
)

export const appearances = Object.fromEntries(
  appearanceList.map((appearance) => [appearance.key, appearance])
) as Record<AppearanceId, Appearance>

/**
 * A aparência de uma marca e um estilo. Valores desconhecidos caem no padrão:
 * uma marca desconhecida vira a padrão, e um estilo que a marca não tem vira o
 * estilo padrão dela (o SyncFlow S1 no SESI vale o SESI, como no CSS).
 */
export function resolveAppearance(brandId: unknown, styleId: unknown) {
  const brand = brands[isBrandId(brandId) ? brandId : defaultBrandId]
  const style = brand.styles.find((s) => s.id === styleId) ?? brand.styles[0]
  return appearances[
    (style.id === "default" ? brand.id : style.id) as AppearanceId
  ]
}
