import * as React from "react"
import type { Decorator, Preview } from "@storybook/react-vite"

import {
  appearanceList,
  brandList,
  defaultBrandId,
  defaultStyleId,
  resolveAppearance,
  type AppearanceId,
  type StyleDefinition,
} from "@brainz-group/ui/brand/brands"
import { DirectionProvider } from "@brainz-group/ui/components/direction"

import "@brainz-group/ui/globals.css"
import "./docs.css"
import { slimA11yReporter } from "./a11y-reporter"

type Mode = "light" | "dark"
type Direction = "ltr" | "rtl"
/*
 * Brand and style (user's request, 2026-12-11): the brands are Brainz Group
 * and SESI; each has styles, and SyncFlow S1 is a style of Brainz Group. The
 * toolbar menus are drawn by manager.ts (`menu` in each global type, not
 * Storybook's `toolbar`), because Storybook's toolbar items are static: the
 * Estilo menu only appears for a brand with more than one style (Brainz
 * Group), and picking a brand without the current style resets it.
 * `resolveAppearance` (the same rule as the CSS) still turns a style the
 * brand does not have, from a URL for example, into the brand's default.
 */

/*
 * The appearance of a test run comes from Vite's `--mode`: an appearance key
 * (the brand id in its default style, or the style id), alone or with
 * `-dark`: `sesi`, `sesi-dark`, `syncflow-s1`, `syncflow-s1-dark`. Any
 * other mode (`development`, `dark`, `rtl`…) uses the default brand and
 * style.
 */
function appearanceFromMode(mode: string) {
  const found = appearanceList.find(
    (appearance) =>
      mode === appearance.key || mode.startsWith(appearance.key + "-")
  )
  return {
    brand: found?.id ?? defaultBrandId,
    style: found?.style.id ?? defaultStyleId,
  }
}

const modeAppearance = appearanceFromMode(import.meta.env.MODE)

/** The Estilo items of each brand (Padrão first). */
const stylesByBrand = Object.fromEntries(
  brandList.map((brand) => [
    brand.id,
    brand.styles.map((style: StyleDefinition) => ({
      value: style.id,
      title: style.label,
    })),
  ])
)

/*
 * The docs are in Portuguese (WCAG 3.1.1). Set once, at module scope, so the
 * Docs pages without a story (Introdução, Instalação, Skills) are pt-BR too:
 * the Surface effect below only runs when a story renders. `docs.lang` in the
 * parameters puts the same `lang` on `.sbdocs-content`; Storybook's own
 * English controls keep their `lang="en"`.
 */
if (typeof document !== "undefined") document.documentElement.lang = "pt-BR"

/*
 * Applies the chosen mode (`.dark`) and direction (`dir`) to <html>, so the
 * whole Docs page follows them, and paints each story on the system's own
 * background. The surface matters on Docs pages, where the story blocks
 * would otherwise sit on Storybook's white page in dark mode.
 * A component (not the decorator itself) owns the effect, so the hook rules
 * hold. The DirectionProvider makes the Base UI primitives follow the
 * direction in their keyboard handling too (Slider, menus, Tabs).
 * The brand (`data-brand`) must be on <html>: the roles are declared on :root
 * and resolve the brand primitives there (see globals.css).
 */
/*
 * Brands and styles whose components always sit on white cards in their product
 * (SyncFlow S1, user's request on 2026-12-02: the #F4F4F0 page is never the
 * surface of a chat bubble or a calendar there). Their component examples are
 * painted on the card colour instead of the page: the wrapper redeclares
 * `--page` as `--background`, so the parts that blend into the page (loose
 * Calendar, FieldSeparator) follow it too. Only an illustration: the brand's
 * tokens do not change, and the Blocks (Dashboard, Login, Sign-up) and the
 * fullscreen stories (Sidebar) keep the real page colour, because they show
 * the page itself.
 */
const cardSurfaceAppearances = new Set<AppearanceId>(["syncflow-s1"])

function Surface({
  mode,
  direction,
  brand,
  style,
  fullscreen,
  cardSurface,
  children,
}: {
  mode: Mode
  direction: Direction
  brand: string
  style: string
  fullscreen: boolean
  cardSurface: boolean
  children: React.ReactNode
}) {
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", mode === "dark")
    root.setAttribute("dir", direction)
    root.setAttribute("lang", "pt-BR")
    root.setAttribute("data-brand", brand)
    if (style === defaultStyleId) root.removeAttribute("data-style")
    else root.setAttribute("data-style", style)
  }, [mode, direction, brand, style])

  return (
    <div
      dir={direction}
      className={mode === "dark" ? "dark" : undefined}
      style={{
        ...(cardSurface
          ? ({ "--page": "var(--background)" } as React.CSSProperties)
          : {}),
        background: "var(--page)",
        color: "var(--foreground)",
        fontFamily: "var(--font-sans)",
        // Fullscreen stories (Sidebar, Blocks) fill the frame: no inset, so a
        // min-h-svh page does not overflow it by the padding.
        padding: fullscreen ? 0 : "1.5rem",
        borderRadius: fullscreen ? 0 : "0.5rem",
      }}
    >
      <DirectionProvider direction={direction}>{children}</DirectionProvider>
    </div>
  )
}

const withSurface: Decorator = (Story, context) => {
  const appearance = resolveAppearance(
    context.globals.brand,
    context.globals.style
  )
  return (
    <Surface
      mode={context.globals.mode === "dark" ? "dark" : "light"}
      direction={context.globals.direction === "rtl" ? "rtl" : "ltr"}
      brand={appearance.id}
      style={appearance.style.id}
      fullscreen={context.parameters.layout === "fullscreen"}
      cardSurface={
        cardSurfaceAppearances.has(appearance.key) &&
        !context.title.startsWith("Blocks/") &&
        context.parameters.layout !== "fullscreen"
      }
    >
      <Story />
    </Surface>
  )
}

/*
 * "Show code" for section stories: keep only the JSX returned by
 * `render: () => …`, dedented, so the snippet can be pasted as is
 * (like the code blocks on the shadcn/ui pages).
 */
function renderBodyOnly(code: string): string {
  const match = code
    .replace(/\r/g, "")
    .match(/render:\s*\(\)\s*=>\s*([\s\S]*?)\s*,?\s*\}\s*$/)
  if (!match) return code
  const lines = match[1]
    .replace(/^\(\s*\n?/, "")
    .replace(/\n?\s*\)$/, "")
    .split("\n")
  const rest = lines.slice(1).filter((line) => line.trim() !== "")
  const indent = rest.length
    ? Math.min(...rest.map((line) => line.match(/^ */)![0].length))
    : 0
  const lastIndent =
    lines.length > 1 ? lines[lines.length - 1].match(/^ */)![0].length : 0
  const cut = Math.min(indent, lastIndent)
  return [
    lines[0].trim(),
    ...lines.slice(1).map((line) => line.slice(cut)),
  ].join("\n")
}

const preview: Preview = {
  globalTypes: {
    brand: {
      description: "Marca (tema de cores, fonte e logo)",
      menu: {
        title: "Marca",
        icon: "paintbrush",
        // One item per registered brand (Brainz Group, SESI).
        items: brandList.map((brand) => ({
          value: brand.id,
          title: brand.name,
        })),
      },
    },
    style: {
      description: "Estilo de produto da marca",
      menu: {
        title: "Estilo",
        icon: "component",
        // Only the active brand's styles; the menu hides with just one.
        itemsByBrand: stylesByBrand,
      },
    },
    mode: {
      description: "Modo de cor",
      menu: {
        title: "Modo",
        icon: "mirror",
        items: [
          { value: "light", title: "Claro", icon: "sun" },
          { value: "dark", title: "Escuro", icon: "moon" },
        ],
      },
    },
    direction: {
      description: "Direção do texto",
      menu: {
        title: "Direção",
        icon: "transfer",
        items: [
          { value: "ltr", title: "LTR (esquerda para a direita)" },
          { value: "rtl", title: "RTL (direita para a esquerda)" },
        ],
      },
    },
  },
  // The test run uses these globals. `npm run test` runs every story three
  // times: light (`test:light`), then with Vite's `--mode dark` and
  // `--mode rtl` (`test:dark`, `test:rtl`), so axe also checks dark mode and
  // RTL. In `storybook dev` the mode is "development", so it opens in light/LTR.
  // `--mode <appearance>` and `--mode <appearance>-dark` run the same suite
  // under another brand or style (test:sesi, test:syncflow-s1), to check that
  // every component keeps its contrast.
  initialGlobals: {
    mode: import.meta.env.MODE.endsWith("dark") ? "dark" : "light",
    direction: import.meta.env.MODE === "rtl" ? "rtl" : "ltr",
    brand: modeAppearance.brand,
    style: modeAppearance.style,
  },
  decorators: [withSurface],
  parameters: {
    layout: "padded",
    // Sidebar order, inspired by the shadcn/ui docs navigation.
    options: {
      storySort: {
        // Guides first; Componentes (with the AI group last, under "IA") and
        // Blocks at the end (user's request, 2026-12-02).
        order: [
          "Introdução",
          "Instalação",
          "Temas",
          "Tipografia",
          "Motion",
          "Skills",
          "Componentes",
          ["Visão geral", "*", "IA", ["Visão geral", "*"]],
          "Blocks",
          ["Visão geral", "*"],
          "*",
        ],
      },
    },
    controls: { expanded: true },
    docs: { lang: "pt-BR", source: { transform: renderBodyOnly } },
    // axe runs on every story in `npm run test`. "error" fails the test on any
    // violation: accessibility is a requirement here, not a warning.
    // The only spans left out are Base UI focus guards
    // (`data-base-ui-focus-guard`): aria-hidden, focusable on purpose, they
    // redirect the focus as soon as they receive it, and axe flags them as
    // `aria-hidden-focus` on non-modal popups (Drawer, NavigationMenu…).
    // Every rule stays on for everything else.
    a11y: {
      test: "error",
      context: { exclude: ["[data-base-ui-focus-guard]"] },
      // Slim report: violations and "incomplete" in full, passes and
      // inapplicable rules without their elements. Without it, a full run
      // from the Storybook panel with Accessibility on made the Storybook
      // server run out of memory (see a11y-reporter.ts). The rules that run
      // and the pass/fail result do not change.
      config: { reporter: slimA11yReporter },
    },
  },
  // No global autodocs: each component has an MDX page (<nome>.mdx) that
  // follows the section order of its shadcn/ui page.
}

export default preview
