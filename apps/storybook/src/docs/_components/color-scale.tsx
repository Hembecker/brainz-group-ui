/*
 * Amostras de cor da página Temas.
 *
 * Estes helpers DOCUMENTAM os tokens, então usam a paleta --bb-* e os hex
 * copiados do globals.css nas amostras. O resto (texto, bordas, fundo) usa só
 * papéis semânticos. A raiz leva `sb-unstyled` para o CSS das páginas Docs
 * não restilizar o conteúdo.
 */
import * as React from "react"

import { ChevronRightIcon } from "lucide-react"

import { Badge } from "@brainz-group/ui/components/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@brainz-group/ui/components/collapsible"
import {
  appearanceList,
  appearances,
  defaultBrandId,
  defaultStyleId,
  type AppearanceId,
} from "@brainz-group/ui/brand/brands"
import { useAppearanceId, useBrand } from "@brainz-group/ui/brand/use-brand"
import { cn } from "@brainz-group/ui/lib/utils"

import { brandPrimitives, scaleSteps } from "./theme-data"
import {
  contrast,
  formatRatio,
  parseThemeKey,
  toRgba,
  useResolvedTokens,
  useThemeKey,
  type Rgba,
} from "./use-theme"

/** Fundo das páginas Docs com o tema do sistema, fora do decorator. */
export function DocsSurface({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "sb-unstyled my-6 rounded-2xl border border-border bg-background p-4 font-sans text-foreground sm:p-6",
        className
      )}
      {...props}
    />
  )
}

/**
 * Marca, estilo e modo ativos, com o logo (o do estilo, se ele tiver um).
 * Atualiza com a barra de ferramentas.
 */
export function ActiveTheme() {
  const brand = useBrand()
  const { mode } = parseThemeKey(useThemeKey())
  const { Logo } = brand
  return (
    <DocsSurface className="flex flex-wrap items-center gap-4">
      <Logo className="h-6 w-auto text-foreground" />
      <p
        className="flex flex-wrap items-center gap-2 text-sm"
        aria-live="polite"
      >
        <span>
          Marca ativa:{" "}
          <strong className="font-semibold">{brand.brand.name}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Estilo <strong className="font-semibold">{brand.style.label}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>Modo {mode === "dark" ? "escuro" : "claro"}</span>
        {brand.illustrative ? (
          <Badge variant="outline">Marca ilustrativa</Badge>
        ) : null}
      </p>
      {brand.id === "sesi" && mode === "dark" ? (
        <p className="w-full text-sm">
          O SESI não tem modo escuro: o SI Design System define só o claro.
        </p>
      ) : null}
      <p className="w-full text-sm text-muted-foreground">
        Troque a marca em{" "}
        <strong className="font-medium text-foreground">Marca</strong>, o estilo
        do produto em{" "}
        <strong className="font-medium text-foreground">Estilo</strong> e o modo
        em <strong className="font-medium text-foreground">Modo</strong>, na
        barra de ferramentas do Storybook: tudo nesta página acompanha. O
        SyncFlow S1 é um estilo da Brainz Group; no SESI, ele não muda nada.
      </p>
    </DocsSurface>
  )
}

const WHITE = "#ffffff"
// Mist 950, o fundo do modo escuro (referência do contrato de contraste).
const MIST_950 = "oklch(0.148 0.004 228.8)"

const primaryNames = scaleSteps.map((step) => `--bb-primary-${step}`)

function ratioText(color: Rgba | null, against: Rgba | null) {
  return color && against ? formatRatio(contrast(color, against)) : "—"
}

/**
 * Escala Primária da marca ATIVA, lida ao vivo do CSS. Mostra o hex atual e o
 * contraste com o branco e com a mist 950, os fundos do contrato.
 */
export function LiveScale() {
  const { key, values } = useResolvedTokens(primaryNames)
  const { brand } = parseThemeKey(key)
  const brandId: AppearanceId = Object.hasOwn(appearances, brand)
    ? (brand as AppearanceId)
    : "brainz"
  const primitives = brandPrimitives[brandId]
  const expected = primitives.primary
  const references = React.useMemo(
    () => ({ white: toRgba(WHITE), dark: toRgba(MIST_950) }),
    []
  )

  const stale = scaleSteps.filter((step) => {
    const live = values[`--bb-primary-${step}`]?.hex
    return live && live !== expected[step]
  })

  return (
    <DocsSurface>
      <p className="mb-3 text-sm font-medium">
        Primária · {appearances[brandId].name}
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-3">
        {scaleSteps.map((step) => {
          const token = values[`--bb-primary-${step}`]
          return (
            <li key={step} className="grid gap-1 text-xs">
              <span
                aria-hidden="true"
                className="h-12 rounded-lg border border-border"
                style={{ background: `var(--bb-primary-${step})` }}
              />
              <span className="font-medium">
                {step}
                {step === primitives.primaryBase ? " (base)" : ""}
              </span>
              <code className="font-mono text-muted-foreground">
                {token?.hex ?? "…"}
              </code>
              <span className="text-muted-foreground">
                branco {ratioText(token?.rgba ?? null, references.white)}
              </span>
              <span className="text-muted-foreground">
                mist 950 {ratioText(token?.rgba ?? null, references.dark)}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {stale.length
          ? `Atenção: os passos ${stale.join(", ")} diferem da tabela estática desta página (theme-data.ts). Atualize a tabela com os valores do globals.css.`
          : "Valores lidos agora do CSS carregado (globals.css)."}
      </p>
    </DocsSurface>
  )
}

/** O gradiente da marca ativa (--bb-gradient), usado no símbolo do logo. */
export function GradientSwatch() {
  return (
    <DocsSurface className="grid gap-2">
      <span
        aria-hidden="true"
        className="h-16 rounded-xl"
        style={{ background: "var(--bb-gradient)" }}
      />
      <p className="text-sm text-muted-foreground">
        <code className="font-mono">--bb-gradient</code>, de cima para baixo: na
        Brainz Group, o gradiente do logo (Primária 500 → #305BA3, o fim do
        gradiente no SVG oficial); no SESI, Primária 500 (Pure) → 700; no
        SyncFlow S1, S1 500 → 900, como o símbolo do módulo. Decorativo (não
        carrega texto); disponível para fundos, sem uso nos componentes.
      </p>
    </DocsSurface>
  )
}

function PrimaryRow({ id }: { id: AppearanceId }) {
  const { primary: values, primaryBase: base } = brandPrimitives[id]
  return (
    <ul
      aria-label="Escala Primária"
      className="grid grid-cols-[repeat(auto-fit,minmax(4.25rem,1fr))] gap-2"
    >
      {scaleSteps.map((step) => (
        <li key={step} className="grid gap-1 text-xs">
          <span
            aria-hidden="true"
            className="h-10 rounded-lg border border-border"
            style={{ background: values[step] }}
          />
          <span className="font-medium">
            {step}
            {step === base ? " · base" : ""}
          </span>
          <span className="text-muted-foreground tabular-nums">
            {values[step]}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** O nome da primeira família da pilha ("Inter Variable"). */
function fontName(stack: string) {
  return (
    stack
      .split(",")[0]
      ?.trim()
      .replace(/^["']|["']$/g, "") ?? stack
  )
}

/**
 * Todas as marcas e estilos instalados, um por linha, com os hex copiados do
 * globals.css (uma aparência inativa não pode ser lida do CSS, porque os
 * papéis resolvem no :root). A ativa fica aberta e em destaque; as outras
 * ficam recolhidas. Trocar a marca ou o estilo na barra abre a nova e recolhe
 * as demais, e cada uma abre e fecha à mão pelo cabeçalho.
 */
export function BrandScales() {
  const activeId = useAppearanceId()
  const [open, setOpen] = React.useState<
    Partial<Record<AppearanceId, boolean>>
  >(() => ({ [activeId]: true }))
  // A troca de marca na barra abre a nova e recolhe as outras. Ajuste de
  // estado durante o render, como pede o React, em vez de um efeito.
  const [openedFor, setOpenedFor] = React.useState(activeId)
  if (openedFor !== activeId) {
    setOpenedFor(activeId)
    setOpen({ [activeId]: true })
  }

  return (
    <div className="sb-unstyled my-6 grid gap-3 font-sans">
      {appearanceList.map((brand) => {
        const primitives = brandPrimitives[brand.key]
        const active = brand.key === activeId
        const isOpen = open[brand.key] ?? false
        const isStyle = brand.style.id !== defaultStyleId
        return (
          <Collapsible
            key={brand.key}
            open={isOpen}
            onOpenChange={(next) =>
              setOpen((current) => ({ ...current, [brand.key]: next }))
            }
            render={
              <section
                aria-labelledby={`marca-${brand.key}`}
                className={cn(
                  "rounded-2xl border bg-background text-foreground",
                  active ? "border-primary shadow-sm" : "border-border"
                )}
              />
            }
          >
            <h3 id={`marca-${brand.key}`} className="text-base">
              <CollapsibleTrigger className="group/trigger flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl p-4 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <ChevronRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[panel-open]/trigger:rotate-90 motion-reduce:transition-none rtl:rotate-180 rtl:group-data-[panel-open]/trigger:rotate-90"
                />
                <span className="font-semibold">{brand.name}</span>
                <span className="text-xs text-muted-foreground">
                  {isStyle
                    ? `estilo da ${brand.brand.name} · ${brand.style.id}`
                    : brand.id}
                </span>
                {active ? <Badge>Ativa</Badge> : null}
                {brand.id === defaultBrandId && !isStyle ? (
                  <Badge variant="secondary">Padrão</Badge>
                ) : null}
                {brand.illustrative ? (
                  <Badge variant="outline">Ilustrativo</Badge>
                ) : null}
                <span
                  aria-hidden="true"
                  className="ms-auto hidden h-4 overflow-hidden rounded-sm border border-border sm:flex"
                >
                  {scaleSteps.map((step) => (
                    <span
                      key={step}
                      className="w-3"
                      style={{ background: primitives.primary[step] }}
                    />
                  ))}
                </span>
              </CollapsibleTrigger>
            </h3>
            <CollapsibleContent className="grid gap-4 px-4 pb-4">
              <p className="text-sm text-muted-foreground">
                {primitives.source}
              </p>
              <PrimaryRow id={brand.key} />
              <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <dt className="text-muted-foreground">Tinta do logo</dt>
                  <dd className="flex items-center gap-1.5 tabular-nums">
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-sm border border-border"
                      style={{ background: primitives.ink }}
                    />
                    {primitives.ink}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="text-muted-foreground">Fonte</dt>
                  <dd style={{ fontFamily: primitives.fontSans }}>
                    {fontName(primitives.fontSans)}
                  </dd>
                </div>
              </dl>
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </div>
  )
}
