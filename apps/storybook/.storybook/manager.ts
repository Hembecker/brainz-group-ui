import * as React from "react"
import {
  ComponentIcon,
  MirrorIcon,
  MoonIcon,
  PaintBrushIcon,
  SunIcon,
  TransferIcon,
} from "@storybook/icons"
import { Select } from "storybook/internal/components"
import {
  addons,
  types,
  useGlobals,
  useGlobalTypes,
} from "storybook/manager-api"
import { themes } from "storybook/theming"

// Ordem da barra lateral. Com as seções-raiz ligadas (o padrão), o Storybook
// desenha as páginas soltas do topo (Introdução, Instalação, Componentes de
// IA, Temas…) num bloco acima das seções agrupadas, e Componentes e Blocks
// iam parar depois de Skills. Com `showRoots: false`, tudo fica numa árvore
// só, na ordem do `storySort` do preview.tsx.
//
// O topo da barra mostra o nome do projeto no lugar do logo do Storybook. O
// tema segue o claro/escuro do sistema (themes.normal); o favicon é o
// public/favicon.svg (o símbolo da Brainz Group).
addons.setConfig({
  sidebar: { showRoots: false },
  theme: { ...themes.normal, brandTitle: "Brainz Group UI" },
})

/*
 * Menus da barra de ferramentas: Marca, Estilo, Modo e Direção (pedido do
 * usuário em 2026-12-11). Os itens da barra padrão do Storybook (`toolbar` nos
 * globalTypes) são fixos, e o Estilo depende da marca: o SyncFlow S1 é um
 * estilo da Brainz Group e não aparece no SESI. Por isso os quatro menus são
 * desenhados aqui, com o mesmo `Select` da barra padrão, a partir do campo
 * `menu` de cada globalType do preview.tsx (os quatro juntos, para manter a
 * ordem). O menu Estilo só aparece quando a marca ativa tem mais de um
 * estilo, e trocar para uma marca sem o estilo atual volta ao padrão.
 */
interface MenuItem {
  value: string
  title: string
  icon?: string
}

interface Menu {
  title: string
  icon?: string
  items?: MenuItem[]
  /** Itens por marca (só o Estilo). */
  itemsByBrand?: Record<string, MenuItem[]>
}

const icons: Record<string, React.ComponentType> = {
  component: ComponentIcon,
  mirror: MirrorIcon,
  moon: MoonIcon,
  paintbrush: PaintBrushIcon,
  sun: SunIcon,
  transfer: TransferIcon,
}

function iconFor(name?: string) {
  const Icon = name ? icons[name] : undefined
  return Icon ? React.createElement(Icon) : undefined
}

const ORDER = ["brand", "style", "mode", "direction"]

function ThemeMenus() {
  const globalTypes = useGlobalTypes()
  const [globals, updateGlobals, storyGlobals] = useGlobals()

  const stylesOf = (brand: unknown) => {
    const menu = (globalTypes.style as { menu?: Menu } | undefined)?.menu
    return menu?.itemsByBrand?.[String(brand)] ?? []
  }

  return React.createElement(
    React.Fragment,
    null,
    ORDER.map((id) => {
      const type = globalTypes[id] as
        { description?: string; menu?: Menu } | undefined
      const menu = type?.menu
      if (!menu) return null
      const items =
        id === "style" ? stylesOf(globals.brand) : (menu.items ?? [])
      // O Estilo some quando a marca só tem o padrão (o SESI).
      if (id === "style" && items.length < 2) return null
      const current = items.find((item) => item.value === globals[id])
      const label = type?.description || menu.title
      return React.createElement(
        Select,
        {
          key: id,
          defaultOptions: [current?.value ?? items[0]?.value],
          options: items.map((item) => ({
            title: item.title,
            value: item.value,
            icon: iconFor(item.icon),
          })),
          disabled: id in storyGlobals,
          ariaLabel: label,
          tooltip: label,
          icon: iconFor(current?.icon ?? menu.icon),
          showSelectedOptionTitle: true,
          onSelect: (value: unknown) => {
            const selected = String(value)
            if (id !== "brand") {
              updateGlobals({ [id]: selected })
              return
            }
            // Uma marca sem o estilo atual volta ao estilo padrão.
            const keepsStyle = stylesOf(selected).some(
              (item) => item.value === globals.style
            )
            updateGlobals(
              keepsStyle
                ? { brand: selected }
                : { brand: selected, style: "default" }
            )
          },
        },
        current?.title ?? menu.title
      )
    })
  )
}

addons.register("brainz-group/theme-menus", () => {
  addons.add("brainz-group/theme-menus/tool", {
    type: types.TOOL,
    title: "Marca, estilo, modo e direção",
    match: ({ viewMode }) => viewMode === "story" || viewMode === "docs",
    render: ThemeMenus,
  })
})
