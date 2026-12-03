import type { Meta, StoryObj } from "@storybook/react-vite"
import { Maximize2Icon } from "lucide-react"
import { expect, userEvent, within } from "storybook/test"

import { Button } from "@brainz-group/ui/components/button"
import {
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
} from "@brainz-group/ui/components/kpi"
import { Skeleton } from "@brainz-group/ui/components/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@brainz-group/ui/components/tooltip"

/*
 * One story per section of kpi.mdx. The KPI is a Big Brain component (it is
 * not on the shadcn/ui site): the sections follow the Card page's order
 * (main example, composition, variants, RTL, API), with the KPI's own
 * variants in between. Every value arrives formatted, as an app would pass
 * it (`Intl.NumberFormat` in the page's language).
 */
const meta = {
  title: "Componentes/KPI",
  component: Kpi,
} satisfies Meta<typeof Kpi>

export default meta
type Story = StoryObj<typeof meta>

export const Demo: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The card is a group named by its label; the trend speaks its direction
    // and meaning before the number, never by the arrow or colour alone.
    const receita = await canvas.findByRole("group", { name: "Receita" })
    await expect(receita).toHaveAttribute("data-slot", "kpi")
    await expect(
      within(receita).getByText("Alta, favorável:", { exact: false })
    ).toHaveClass("sr-only")
    await expect(
      within(receita).getByRole("img", { name: /^Últimos 6 meses: jul/ })
    ).toBeInTheDocument()
  },
  render: () => (
    <Kpi className="w-full max-w-xs">
      <KpiHeader>
        <KpiLabel>Receita</KpiLabel>
      </KpiHeader>
      <KpiValue>R$ 48,2 mil</KpiValue>
      <KpiFooter>
        <KpiTrend direction="up" tone="positive" value="12,5%">
          vs. mês anterior
        </KpiTrend>
        <KpiBars
          label="Últimos 6 meses"
          data={[
            { label: "jul", value: 31.4, text: "R$ 31,4 mil" },
            { label: "ago", value: 35.0, text: "R$ 35,0 mil" },
            { label: "set", value: 33.2, text: "R$ 33,2 mil" },
            { label: "out", value: 39.8, text: "R$ 39,8 mil" },
            { label: "nov", value: 42.8, text: "R$ 42,8 mil" },
            { label: "dez", value: 48.2, text: "R$ 48,2 mil" },
          ]}
        />
      </KpiFooter>
    </Kpi>
  ),
}

export const Variacao: Story = {
  name: "Variação",
  render: () => (
    <KpiGroup aria-label="Indicadores de atendimento" className="w-full">
      <Kpi>
        <KpiHeader>
          <KpiLabel>Novos alunos</KpiLabel>
        </KpiHeader>
        <KpiValue>1.284</KpiValue>
        <KpiFooter>
          <KpiTrend direction="up" tone="positive" value="8,3%">
            vs. 2026.1
          </KpiTrend>
        </KpiFooter>
      </Kpi>
      <Kpi>
        <KpiHeader>
          <KpiLabel>Evasão</KpiLabel>
        </KpiHeader>
        <KpiValue>
          6,4<KpiUnit>%</KpiUnit>
        </KpiValue>
        <KpiFooter>
          <KpiTrend direction="up" tone="negative" value="1,2 p.p.">
            vs. 2026.1
          </KpiTrend>
        </KpiFooter>
      </Kpi>
      <Kpi>
        <KpiHeader>
          <KpiLabel>Tempo de resposta</KpiLabel>
        </KpiHeader>
        <KpiValue>
          3,1<KpiUnit>h</KpiUnit>
        </KpiValue>
        <KpiFooter>
          <KpiTrend direction="down" tone="positive" value="0,4 h">
            vs. semana anterior
          </KpiTrend>
        </KpiFooter>
      </Kpi>
      <Kpi>
        <KpiHeader>
          <KpiLabel>Turmas ativas</KpiLabel>
        </KpiHeader>
        <KpiValue>212</KpiValue>
        <KpiFooter>
          <KpiTrend direction="flat" value="0%">
            vs. mês anterior
          </KpiTrend>
        </KpiFooter>
      </Kpi>
    </KpiGroup>
  ),
}

export const SemComparacao: Story = {
  name: "Sem comparação",
  render: () => (
    <Kpi className="w-full max-w-xs">
      <KpiHeader>
        <KpiLabel>Aulas sincronizadas</KpiLabel>
      </KpiHeader>
      <KpiValue>3.920</KpiValue>
      <KpiFooter>
        <KpiDescription>Primeiro período com dados</KpiDescription>
      </KpiFooter>
    </Kpi>
  ),
}

export const Barras: Story = {
  name: "Mini-barras",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // A missing point is read as "sem dado", never skipped or read as zero.
    await expect(
      await canvas.findByRole("img", {
        name: /semana 2 812, semana 3 sem dado, semana 4 905/,
      })
    ).toBeInTheDocument()
  },
  render: () => (
    <KpiGroup aria-label="Séries dos indicadores" className="w-full">
      <Kpi>
        <KpiHeader>
          <KpiLabel>Execuções</KpiLabel>
        </KpiHeader>
        <KpiValue>842</KpiValue>
        <KpiFooter>
          <KpiTrend direction="down" tone="negative" value="4,0%">
            vs. semana anterior
          </KpiTrend>
          <KpiBars
            label="Últimas 8 semanas"
            data={[
              { label: "semana 1", value: 790 },
              { label: "semana 2", value: 812 },
              { label: "semana 3", value: null },
              { label: "semana 4", value: 905 },
              { label: "semana 5", value: 880 },
              { label: "semana 6", value: 861 },
              { label: "semana 7", value: 877 },
              { label: "semana 8", value: 842 },
            ]}
          />
        </KpiFooter>
      </Kpi>
      <Kpi>
        <KpiHeader>
          <KpiLabel>Alunos por turno</KpiLabel>
        </KpiHeader>
        <KpiValue>2.430</KpiValue>
        <KpiFooter>
          <KpiDescription>Matrículas de 2026.2</KpiDescription>
          <KpiBars
            variant="distribution"
            label="Por turno"
            data={[
              { label: "Manhã", value: 1020, text: "1.020 alunos" },
              { label: "Tarde", value: 690, text: "690 alunos" },
              { label: "Noite", value: 720, text: "720 alunos" },
            ]}
          />
        </KpiFooter>
      </Kpi>
    </KpiGroup>
  ),
}

export const Acao: Story = {
  name: "Ação",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The card itself is not focusable: Tab goes straight to its one control.
    await userEvent.tab()
    await expect(
      canvas.getByRole("button", { name: "Ampliar Taxa de sucesso" })
    ).toHaveFocus()
  },
  render: () => (
    <Kpi className="w-full max-w-xs">
      <KpiHeader>
        <KpiLabel>Taxa de sucesso</KpiLabel>
        <KpiAction>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Ampliar Taxa de sucesso"
                />
              }
            >
              <Maximize2Icon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent>Ampliar</TooltipContent>
          </Tooltip>
        </KpiAction>
      </KpiHeader>
      <KpiValue>
        97,8<KpiUnit>%</KpiUnit>
      </KpiValue>
      <KpiFooter>
        <KpiTrend direction="up" tone="positive" value="0,6 p.p.">
          vs. ontem
        </KpiTrend>
      </KpiFooter>
    </Kpi>
  ),
}

export const Grupo: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const grupo = await canvas.findByRole("group", {
      name: "Resumo da sincronização",
    })
    await expect(within(grupo).getAllByRole("group")).toHaveLength(4)
  },
  render: () => (
    <section aria-labelledby="grupo-titulo" className="grid w-full gap-3">
      <h3 id="grupo-titulo" className="text-base font-semibold">
        Resumo da sincronização
      </h3>
      <KpiGroup aria-labelledby="grupo-titulo">
        <Kpi>
          <KpiHeader>
            <KpiLabel>Integrações</KpiLabel>
          </KpiHeader>
          <KpiValue>18</KpiValue>
          <KpiFooter>
            <KpiDescription>3 aguardando configuração</KpiDescription>
          </KpiFooter>
        </Kpi>
        <Kpi>
          <KpiHeader>
            <KpiLabel>Registros hoje</KpiLabel>
          </KpiHeader>
          <KpiValue>12.406</KpiValue>
          <KpiFooter>
            <KpiTrend direction="up" tone="positive" value="5,2%">
              vs. ontem
            </KpiTrend>
          </KpiFooter>
        </Kpi>
        <Kpi>
          <KpiHeader>
            <KpiLabel>Falhas</KpiLabel>
          </KpiHeader>
          <KpiValue>27</KpiValue>
          <KpiFooter>
            <KpiTrend direction="up" tone="negative" value="9">
              vs. ontem
            </KpiTrend>
          </KpiFooter>
        </Kpi>
        <Kpi>
          <KpiHeader>
            <KpiLabel>Duração média</KpiLabel>
          </KpiHeader>
          <KpiValue>
            4,7<KpiUnit>min</KpiUnit>
          </KpiValue>
          <KpiFooter>
            <KpiTrend direction="flat" value="0,0 min">
              vs. ontem
            </KpiTrend>
          </KpiFooter>
        </Kpi>
      </KpiGroup>
    </section>
  ),
}

export const Carregando: Story = {
  render: () => (
    <div aria-busy="true" className="w-full max-w-xs">
      <p role="status" className="sr-only">
        Carregando indicadores
      </p>
      <Kpi aria-hidden="true">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-32" />
        <div className="flex items-end justify-between gap-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-12" />
        </div>
      </Kpi>
    </div>
  ),
}

export const Rtl: Story = {
  name: "RTL",
  render: () => (
    <div dir="rtl" lang="ar" className="w-full max-w-xs">
      <Kpi>
        <KpiHeader>
          <KpiLabel>الإيرادات</KpiLabel>
          <KpiAction>
            <Button variant="ghost" size="icon-sm" aria-label="تكبير الإيرادات">
              <Maximize2Icon aria-hidden="true" />
            </Button>
          </KpiAction>
        </KpiHeader>
        <KpiValue>٤٨٫٢ ألف</KpiValue>
        <KpiFooter>
          <KpiTrend
            direction="up"
            tone="positive"
            value="١٢٫٥٪"
            labels={{
              up: "ارتفاع",
              down: "انخفاض",
              flat: "مستقر",
              positive: "إيجابي",
              negative: "سلبي",
            }}
          >
            مقارنة بالشهر الماضي
          </KpiTrend>
          <KpiBars
            label="آخر 6 أشهر"
            data={[
              { label: "يوليو", value: 31.4, text: "٣١٫٤" },
              { label: "أغسطس", value: 35.0, text: "٣٥٫٠" },
              { label: "سبتمبر", value: 33.2, text: "٣٣٫٢" },
              { label: "أكتوبر", value: 39.8, text: "٣٩٫٨" },
              { label: "نوفمبر", value: 42.8, text: "٤٢٫٨" },
              { label: "ديسمبر", value: 48.2, text: "٤٨٫٢" },
            ]}
          />
        </KpiFooter>
      </Kpi>
    </div>
  ),
}

export const Playground: Story = {
  args: {
    className: "w-full max-w-xs",
    children: (
      <>
        <KpiHeader>
          <KpiLabel>Rótulo do KPI</KpiLabel>
        </KpiHeader>
        <KpiValue>1.234</KpiValue>
        <KpiFooter>
          <KpiTrend direction="up" tone="positive" value="2,1%">
            vs. mês anterior
          </KpiTrend>
        </KpiFooter>
      </>
    ),
  },
}
