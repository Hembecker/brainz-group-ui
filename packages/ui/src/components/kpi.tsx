"use client"

import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react"
import { cn } from "cn"

/*
 * KPI — componente da Big Brain (pedido do usuário em 2026-12-02), para todas
 * as marcas (Brainz Group, SESI e SyncFlow S1). Não existe no shadcn/ui: a
 * composição segue a do Card (partes com `data-slot`, sem props de conteúdo) e
 * a anatomia segue o MetricCard do SyncFlow (rótulo e valor em cima, ação no
 * canto, variação e mini-barras embaixo), só como referência: nada é
 * importado de lá.
 *
 *   ┌───────────────────────────────────┐
 *   │ Rótulo                      [ação] │  KpiHeader: KpiLabel + KpiAction
 *   │ 1.234 %                            │  KpiValue (+ KpiUnit)
 *   │ ↑ 2,1% vs. mês anterior    ▁▂▃▅▆█ │  KpiFooter: KpiTrend ou
 *   └───────────────────────────────────┘  KpiDescription + KpiBars
 *
 * Decisões:
 * - Só papéis do tema, sem cor com opacidade: superfície `card` com contorno
 *   `ring-border`, o raio, o recuo de 24px e a sombra do Card (`rounded-4xl`, `p-6`, `shadow-md`); rótulo e
 *   contexto em `muted-foreground`; variação favorável em `success`,
 *   desfavorável em `destructive` (texto, no card: 5,0:1 e 4,8:1 no claro).
 * - Sem altura fixa nem corte de texto: o rótulo e o valor quebram linha, para
 *   funcionar a 320px e com zoom de 200%. O valor usa `tabular-nums`.
 * - O valor chega formatado (quem usa formata com `Intl.NumberFormat` no
 *   idioma da página); o componente não formata número.
 * - O card é um `role="group"` com o nome do `KpiLabel` (`aria-labelledby`,
 *   ligado sozinho pelo contexto). Ele não é clicável: uma ação vai num
 *   botão dentro do `KpiAction`, com nome específico ("Ampliar Receita").
 * - A direção e o sentido da variação nunca ficam só na seta ou na cor: o
 *   `KpiTrend` escreve em `sr-only` "Alta, favorável:" antes do número. As
 *   palavras vêm de `labels` (padrão em português), para outros idiomas.
 * - As mini-barras (`KpiBars`) são um `role="img"` cujo nome lê a série
 *   inteira ("Últimos 6 meses: jul 120, ago 98…"). A barra mais recente de um
 *   histórico fica em `chart-1`; as outras em `input` (borda de controle, 3:1
 *   ou mais). Um ponto sem dado (`null`) fica vazio, nunca uma barra zero,
 *   e é lido como "sem dado" (`emptyLabel`). Os números do nome vêm do
 *   `text` de cada ponto, formatado no idioma da página.
 * - Paddings e margens lógicos (`ps`/`pe`, `ms`/`me`): em RTL a ação vai para
 *   a esquerda e as barras correm da direita para a esquerda.
 * - Expõe `data-slot` em todas as partes e `data-direction`/`data-tone` no
 *   `KpiTrend` e `data-variant` no `KpiBars`.
 */

type KpiContextValue = {
  labelId: string
  /** Conta os KpiLabel montados: o grupo só aponta para o id se há um. */
  registerLabel: () => () => void
}

const KpiContext = React.createContext<KpiContextValue | null>(null)

function Kpi({
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: React.ComponentProps<"div">) {
  const labelId = React.useId()
  const [labelCount, setLabelCount] = React.useState(0)
  const hasLabel = labelCount > 0
  const registerLabel = React.useCallback(() => {
    setLabelCount((count) => count + 1)
    return () => setLabelCount((count) => count - 1)
  }, [])
  const context = React.useMemo(
    () => ({ labelId, registerLabel }),
    [labelId, registerLabel]
  )

  return (
    <KpiContext.Provider value={context}>
      <div
        data-slot="kpi"
        role="group"
        aria-label={ariaLabel}
        aria-labelledby={
          ariaLabelledBy ?? (ariaLabel || !hasLabel ? undefined : labelId)
        }
        className={cn(
          "group/kpi flex min-w-0 flex-col gap-3 rounded-4xl bg-card p-6 text-start text-card-foreground shadow-md ring-1 ring-border",
          className
        )}
        {...props}
      />
    </KpiContext.Provider>
  )
}

function KpiHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kpi-header"
      className={cn("flex items-start justify-between gap-2", className)}
      {...props}
    />
  )
}

function KpiLabel({ className, ...props }: React.ComponentProps<"p">) {
  const context = React.useContext(KpiContext)
  const registerLabel = context?.registerLabel

  React.useEffect(() => registerLabel?.(), [registerLabel])

  return (
    <p
      data-slot="kpi-label"
      className={cn(
        "min-w-0 text-sm font-medium break-words text-muted-foreground",
        className
      )}
      {...props}
      id={context?.labelId ?? props.id}
    />
  )
}

function KpiAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kpi-action"
      className={cn("-my-1 -me-1 shrink-0", className)}
      {...props}
    />
  )
}

function KpiValue({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="kpi-value"
      className={cn(
        "text-2xl leading-tight font-semibold tracking-tight break-words text-card-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function KpiUnit({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="kpi-unit"
      className={cn(
        "ms-0.5 text-sm font-medium tracking-normal text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function KpiFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="kpi-footer"
      className={cn(
        "mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2",
        className
      )}
      {...props}
    />
  )
}

function KpiDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="kpi-description"
      className={cn("min-w-0 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

type KpiTrendLabels = {
  up: string
  down: string
  flat: string
  positive: string
  negative: string
}

const defaultTrendLabels: KpiTrendLabels = {
  up: "Alta",
  down: "Queda",
  flat: "Estável",
  positive: "favorável",
  negative: "desfavorável",
}

const trendIcons = {
  up: ArrowUpIcon,
  down: ArrowDownIcon,
  flat: MinusIcon,
}

const trendTones = {
  positive: "text-success",
  negative: "text-destructive",
  neutral: "text-muted-foreground",
}

function KpiTrend({
  className,
  direction,
  tone = "neutral",
  value,
  labels,
  children,
  ...props
}: Omit<React.ComponentProps<"p">, "children"> & {
  /** Para onde o número foi. Define a seta e a palavra lida. */
  direction: "up" | "down" | "flat"
  /** Se a mudança é boa, ruim ou neutra para esta métrica. Define a cor. */
  tone?: "positive" | "negative" | "neutral"
  /** A variação, já formatada e sem sinal ("2,1%"): a seta dá a direção. */
  value: React.ReactNode
  /** As palavras lidas antes do número, para outros idiomas. */
  labels?: Partial<KpiTrendLabels>
  /** O contexto da comparação ("vs. mês anterior"). */
  children?: React.ReactNode
}) {
  const words = { ...defaultTrendLabels, ...labels }
  const Icon = trendIcons[direction]
  const spoken =
    tone === "neutral"
      ? `${words[direction]}: `
      : `${words[direction]}, ${words[tone]}: `

  return (
    <p
      data-slot="kpi-trend"
      data-direction={direction}
      data-tone={tone}
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-1 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={2.25}
        className={cn("size-3.5 shrink-0", trendTones[tone])}
      />
      <span className="sr-only">{spoken}</span>
      <span className={cn("font-semibold tabular-nums", trendTones[tone])}>
        {value}
      </span>
      {children ? (
        <>
          {" "}
          <span>{children}</span>
        </>
      ) : null}
    </p>
  )
}

type KpiBarsItem = {
  /** O período ou a categoria ("jul", "Manhã"). */
  label: string
  /**
   * `null` = sem dado: um espaço vazio, nunca uma barra zero. Só valores de
   * zero para cima: um negativo vira uma barra vazia.
   */
  value: number | null
  /**
   * O valor lido, formatado no idioma da página ("120 aulas", "31,4%").
   * Padrão: o próprio número, sem formatação (`31.4`).
   */
  text?: string
}

function KpiBars({
  className,
  data,
  label,
  emptyLabel = "sem dado",
  variant = "history",
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "role"> & {
  data: KpiBarsItem[]
  /** O nome da série, lido antes dos valores ("Últimos 6 meses"). */
  label: string
  /** O que é lido num ponto sem dado (`value: null`). */
  emptyLabel?: string
  /**
   * `history`: períodos, com o mais recente (o último) em destaque.
   * `distribution`: a divisão de um momento, todas as barras na mesma cor.
   */
  variant?: "history" | "distribution"
}) {
  const max = Math.max(0, ...data.map((item) => item.value ?? 0))
  const spoken = data
    .map(
      (item) =>
        `${item.label} ${item.value === null ? emptyLabel : (item.text ?? item.value)}`
    )
    .join(", ")

  return (
    <div
      data-slot="kpi-bars"
      data-variant={variant}
      role="img"
      aria-label={spoken ? `${label}: ${spoken}` : label}
      className={cn(
        "flex h-9 shrink-0 items-end gap-[3px] border-b border-border",
        className
      )}
      {...props}
    >
      {data.map((item, index) => {
        const latest = variant === "history" && index === data.length - 1
        const height =
          item.value === null || max <= 0
            ? 0
            : Math.max((item.value / max) * 100, item.value > 0 ? 6 : 0)

        return (
          <span
            key={`${item.label}-${index}`}
            data-slot="kpi-bar"
            className="flex h-full w-1.5 items-end"
          >
            {item.value !== null ? (
              <span
                className={cn(
                  "block w-full rounded-t-[2px]",
                  latest || variant === "distribution"
                    ? "bg-chart-1"
                    : "bg-input"
                )}
                style={{ height: `${height}%` }}
              />
            ) : null}
          </span>
        )
      })}
    </div>
  )
}

function KpiGroup({ className, ...props }: React.ComponentProps<"div">) {
  const named = Boolean(props["aria-label"] || props["aria-labelledby"])

  return (
    <div
      data-slot="kpi-group"
      role={named ? "group" : undefined}
      className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4",
        className
      )}
      {...props}
    />
  )
}

export {
  Kpi,
  KpiAction,
  KpiBars,
  KpiDescription,
  KpiFooter,
  KpiGroup,
  KpiHeader,
  KpiLabel,
  KpiTrend,
  KpiUnit,
  KpiValue,
}
export type { KpiBarsItem, KpiTrendLabels }
