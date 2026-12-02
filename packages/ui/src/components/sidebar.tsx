import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { useIsMobile } from "@hembecker/brainz-group-ui/hooks/use-mobile"
import { Button } from "@hembecker/brainz-group-ui/components/button"
import { useDirection } from "@hembecker/brainz-group-ui/components/direction"
import { Input } from "@hembecker/brainz-group-ui/components/input"
import { Separator } from "@hembecker/brainz-group-ui/components/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@hembecker/brainz-group-ui/components/sheet"
import { Skeleton } from "@hembecker/brainz-group-ui/components/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@hembecker/brainz-group-ui/components/tooltip"
import { PanelLeftIcon } from "lucide-react"

/*
 * Sidebar — estrutura e API do shadcn/ui (versão Base UI):
 * https://ui.shadcn.com/docs/components/base/sidebar
 * As cores, o contraste e os tamanhos são os da Big Brain (papéis `sidebar-*`
 * do globals.css, com os contrastes anotados lá).
 * - Composição: SidebarProvider > Sidebar (Header, Content > Group > Menu >
 *   MenuItem > MenuButton/MenuAction/MenuBadge/MenuSub, Footer, Rail) e
 *   SidebarInset, mais o SidebarTrigger. Todas as partes expõem `data-slot`.
 *   Os gatilhos e botões recebem o elemento pela prop `render` (um `<a>` para
 *   navegar, o `CollapsibleTrigger`, o `DropdownMenuTrigger`), sem `div`.
 * - `SidebarInset` (a área principal) usa `bg-page`, o fundo da página da
 *   marca, no lugar do `bg-background` do registro: no SESI ela fica no
 *   verde da página e os controles dentro dela continuam brancos.
 * - Nenhuma parte é um ponto de referência: a `Sidebar` é um `div`. Ponha um
 *   `<nav aria-label="…">` (um nome diferente por `<nav>`) em volta de cada
 *   `SidebarMenu` de navegação. A página atual leva `isActive`: o componente
 *   põe `data-active` (o destaque) e `aria-current="page"` (o que o leitor de
 *   tela lê), porque a cor sozinha não basta. Use `isActive` só no link da
 *   página atual. Um `aria-current` passado por você prevalece (o `mergeProps`
 *   dá a vez às props do usuário).
 * - Textos em português, como o "Fechar" do Sheet: o gatilho e a
 *   `SidebarRail` se chamam "Alternar barra lateral"; no celular o painel é um
 *   Sheet chamado "Barra lateral". Para outro idioma, o `SidebarTrigger`
 *   aceita `label`, a `Sidebar` aceita `mobileTitle` e `mobileDescription` (o
 *   título e a descrição do Sheet) e a `SidebarRail`, `aria-label` e `title`. O
 *   `SidebarTrigger` expõe `aria-expanded` (`open` no desktop, `openMobile`
 *   no celular), que não vem do registro; como o Button ghost pinta
 *   `aria-expanded:bg-accent` (para menus abertos), o gatilho anula esse
 *   fundo, senão ficaria sempre destacado com a barra aberta. O ícone dele é
 *   `aria-hidden`.
 * - Atalho: Ctrl+B (⌘+B no Mac) alterna a barra, no desktop e no celular. A
 *   tecla é `SIDEBAR_KEYBOARD_SHORTCUT`, aqui no arquivo.
 * - Celular (< 768px, `useIsMobile`): a `Sidebar` vira um Sheet (modal, foco
 *   preso, Esc fecha). O botão de fechar do Sheet fica escondido (como no
 *   registro): feche com Esc, com o gatilho ou tocando fora.
 * - Larguras: `SIDEBAR_WIDTH` (16rem), `SIDEBAR_WIDTH_MOBILE` (18rem) e
 *   `SIDEBAR_WIDTH_ICON` (3rem) são constantes do arquivo. Para uma sidebar
 *   diferente, sobrescreva `--sidebar-width` no `style` do SidebarProvider (o
 *   do celular só muda pela constante: `--sidebar-width-mobile` não é lido).
 * - `side` é FÍSICO (`left` ou `right`, como no Sheet), mas SEM `side` a barra
 *   segue a direção: abre no início da linha (esquerda em LTR, direita em RTL),
 *   lida do `useDirection` (o `DirectionProvider` do Base UI, que o Storybook já
 *   põe em volta das stories). `side="left"` ou `"right"` explícito vale como
 *   está, em qualquer direção. O lado resolvido é que vai para o `data-side`, o
 *   Sheet do celular, a `SidebarRail`, a margem do `SidebarInset` e o `side` do
 *   tooltip do botão recolhido (do lado voltado para a página). O `dir` só chega
 *   ao Sheet do celular; no desktop o `dir` vem do ancestral, e o
 *   `DirectionProvider` precisa concordar com ele.
 * - Offcanvas recolhido: o painel sai da tela, mas o registro o deixava
 *   focável. Aqui os filhos da barra (menos a `SidebarRail`, que é o que
 *   reabre com o mouse) ficam `invisible` quando recolhidos, com a transição de
 *   `visibility` do mesmo tempo da animação: o foco do teclado não entra nele.
 * - Cores com opacidade trocadas por papéis cheios: o rótulo do grupo
 *   (`text-sidebar-foreground/70`) virou `text-muted-foreground` (7,1:1 no
 *   claro e 7,1:1 no escuro sobre a sidebar). O contorno da variante
 *   `outline` do botão de menu usava `hsl(var(--sidebar-border))`, que não
 *   gerava nada (os tokens são `oklch`): agora é `var(--sidebar-border)`.
 * - Bordas e posições físicas: a borda da barra voltada para a página usa
 *   `border-r` e `border-l` no lugar de `border-e`/`border-s` do registro, que
 *   em RTL iam para a borda da tela (como no Sheet). O mesmo vale para a
 *   `SidebarRail` (`left`/`right`, sem inversão em RTL) e para a margem do
 *   `SidebarInset` na variante `inset` (`ml`/`mr` pelo `data-side` da barra).
 * - Anel de foco: `ring-sidebar-ring` sólido com `focus-visible:ring-3`
 *   (5,0:1 na sidebar no claro e 6,7:1 no escuro), sem afastamento: a barra
 *   tem fundo próprio. Não troque pelo padrão `ring-ring`. O anel fica por
 *   fora do botão e o `SidebarContent` rola (`overflow-auto`): o `scroll-py-2`
 *   dele deixa 8px entre o item focado e a borda da área quando o navegador
 *   rola até o foco, para o anel não ser cortado.
 * - Vão da barra: o `sidebar-gap` fica no fluxo e a barra é `fixed` no lado
 *   físico. Para o vão ficar sempre do mesmo lado da barra, em qualquer
 *   direção e em qualquer ordem no DOM, o elemento da barra recebe `order` do
 *   flex pelo lado físico e pela direção do DOM (`:dir()`): `order-first`, ou
 *   `order-last` quando o lado físico é o fim da linha (`right` em LTR, `left`
 *   em RTL). Assim o `SidebarInset` nunca fica embaixo da barra, nem com
 *   `side` contrário à direção. O seletor é `[&:dir(…)]` e não `ltr:`/`rtl:`,
 *   porque o `ltr:` do Tailwind também casa dentro de um `dir="rtl"` sob um
 *   `<html dir="ltr">`. Ponha a `Sidebar` antes do `SidebarInset` no DOM: as
 *   margens da variante `inset` dependem do `peer`.
 * - Alvos de toque (WCAG 2.2, 2.5.8): o `SidebarMenuAction` e o
 *   `SidebarGroupAction` têm 20px na tela, como no registro, e a área de clique
 *   é um `after:` absoluto: 36px (`-inset-2`) abaixo de `md` e 24px
 *   (`-inset-0.5`) a partir de `md`, no lugar do `md:after:hidden` do registro,
 *   que deixava o alvo com 20px. Os 24px cabem dentro da linha do item, sem
 *   tomar o clique dos vizinhos.
 * - O `SidebarMenuButton` expõe `data-variant` e `data-size`, além de
 *   `data-active`.
 */

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

type SidebarSide = "left" | "right"

// Sem `side`, a barra abre no início da linha: esquerda em LTR, direita em RTL.
function resolveSidebarSide(
  side: SidebarSide | undefined,
  direction: "ltr" | "rtl"
): SidebarSide {
  return side ?? (direction === "rtl" ? "right" : "left")
}

// O lado resolvido da `Sidebar` mais próxima (para o tooltip do botão de menu).
const SidebarSideContext = React.createContext<SidebarSide | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  side: sideProp,
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  mobileTitle = "Barra lateral",
  mobileDescription = "Exibe a barra lateral no celular.",
  ...props
}: React.ComponentProps<"div"> & {
  side?: SidebarSide
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  /** Nome do Sheet no celular (o título `sr-only`). */
  mobileTitle?: string
  /** Descrição `sr-only` do Sheet no celular. */
  mobileDescription?: string
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()
  const direction = useDirection()
  const side = resolveSidebarSide(sideProp, direction)

  if (collapsible === "none") {
    return (
      <SidebarSideContext.Provider value={side}>
        <div
          data-slot="sidebar"
          className={cn(
            "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </SidebarSideContext.Provider>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          dir={dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{mobileTitle}</SheetTitle>
            <SheetDescription>{mobileDescription}</SheetDescription>
          </SheetHeader>
          <SidebarSideContext.Provider value={side}>
            <div className="flex h-full w-full flex-col">{children}</div>
          </SidebarSideContext.Provider>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer order-first hidden text-sidebar-foreground md:block [&:dir(ltr)]:data-[side=right]:order-last [&:dir(rtl)]:data-[side=left]:order-last"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        data-slot="sidebar-container"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-2xl group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border [&>:not([data-slot=sidebar-rail])]:transition-[visibility] [&>:not([data-slot=sidebar-rail])]:duration-200 group-data-[collapsible=offcanvas]:[&>:not([data-slot=sidebar-rail])]:invisible"
        >
          <SidebarSideContext.Provider value={side}>
            {children}
          </SidebarSideContext.Provider>
        </div>
      </div>
    </div>
  )
}

function SidebarTrigger({
  className,
  onClick,
  label = "Alternar barra lateral",
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Nome do botão (o texto `sr-only`). */
  label?: string
}) {
  const { toggleSidebar, isMobile, open, openMobile } = useSidebar()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      // O ghost pinta `aria-expanded` (pensado para o gatilho de um menu
      // aberto); aqui "expandido" é o estado normal da barra, então o fundo
      // ignora o atributo e só o hover destaca.
      className={cn(
        "aria-expanded:bg-transparent aria-expanded:text-foreground aria-expanded:hover:bg-accent aria-expanded:hover:text-accent-foreground",
        className
      )}
      aria-expanded={isMobile ? openMobile : open}
      onClick={(event) => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      <span className="sr-only">{label}</span>
    </Button>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Alternar barra lateral"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Alternar barra lateral"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex w-full flex-1 flex-col bg-page md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:rounded-2xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[side=left]:ml-0 md:peer-data-[variant=inset]:peer-data-[side=right]:mr-0 md:peer-data-[variant=inset]:peer-data-[side=left]:peer-data-[state=collapsed]:ml-2 md:peer-data-[variant=inset]:peer-data-[side=right]:peer-data-[state=collapsed]:mr-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-8 w-full bg-field shadow-none", className)}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn(
        "flex flex-col gap-2 p-2 [--radius:var(--radius-xl)]",
        className
      )}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "no-scrollbar flex min-h-0 flex-1 scroll-py-2 flex-col gap-2 overflow-auto [--radius:var(--radius-xl)] group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div"> & React.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex h-8 shrink-0 items-center rounded-xl px-3 text-xs font-medium text-muted-foreground ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-3 [&>svg]:size-4 [&>svg]:shrink-0",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-group-label",
      sidebar: "group-label",
    },
  })
}

function SidebarGroupAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute end-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-xl p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 md:after:-inset-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-group-action",
      sidebar: "group-action",
    },
  })
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-xl px-3 py-2 text-start text-sm whitespace-nowrap ring-sidebar-ring outline-hidden transition-[width,height,padding] duration-200 group-has-data-[sidebar=menu-action]/menu-item:pe-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 has-[>svg:first-child]:ps-2.5 has-[>svg:last-child]:pe-2.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 px-3 text-sm group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  render,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> & {
    isActive?: boolean
    tooltip?: string | React.ComponentProps<typeof TooltipContent>
  } & VariantProps<typeof sidebarMenuButtonVariants>) {
  const { isMobile, state } = useSidebar()
  const direction = useDirection()
  const sidebarSide = resolveSidebarSide(
    React.useContext(SidebarSideContext) ?? undefined,
    direction
  )
  const comp = useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(sidebarMenuButtonVariants({ variant, size }), className),
        "aria-current": isActive ? "page" : undefined,
      },
      props
    ),
    render: !tooltip ? render : <TooltipTrigger render={render} />,
    state: {
      slot: "sidebar-menu-button",
      sidebar: "menu-button",
      variant,
      size,
      active: isActive,
    },
  })

  if (!tooltip) {
    return comp
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      {comp}
      <TooltipContent
        side={sidebarSide === "right" ? "left" : "right"}
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  render,
  showOnHover = false,
  ...props
}: useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> & {
    showOnHover?: boolean
  }) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        className: cn(
          "absolute end-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-xl p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 md:after:-inset-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
          showOnHover &&
            "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-sidebar-accent-foreground aria-expanded:opacity-100 md:opacity-0",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-menu-action",
      sidebar: "menu-action",
    },
  })
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute end-1 flex h-5 min-w-5 items-center justify-center rounded-xl px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 peer-data-active/menu-button:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const [width] = React.useState(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  })

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-xl px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-xl"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-s border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden rtl:-translate-x-px",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  render,
  size = "md",
  isActive = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> &
  React.ComponentProps<"a"> & {
    size?: "sm" | "md"
    isActive?: boolean
  }) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        "aria-current": isActive ? "page" : undefined,
        className: cn(
          "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-xl px-3 text-sidebar-foreground ring-sidebar-ring outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs rtl:translate-x-px data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "sidebar-menu-sub-button",
      sidebar: "menu-sub-button",
      size,
      active: isActive,
    },
  })
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
