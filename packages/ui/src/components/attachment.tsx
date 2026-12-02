import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@hembecker/brainz-group-ui/components/button"

/*
 * Attachment — estrutura e API do shadcn/ui (versão Base UI):
 * https://ui.shadcn.com/docs/components/base/attachment
 * As cores, o contraste e os raios são os da Big Brain.
 * - Composição: Attachment > AttachmentMedia, AttachmentContent (Title e
 *   Description), AttachmentActions (Action) e AttachmentTrigger.
 *   AttachmentGroup agrupa vários numa linha com rolagem. Todas as partes
 *   expõem `data-slot`; o Attachment expõe `data-state`, `data-size` e
 *   `data-orientation`, e a mídia expõe `data-variant`.
 * - Cores com opacidade, trocadas por papéis cheios:
 *   - hover do card clicável: `bg-muted/50` -> `bg-muted`;
 *   - borda do erro: `border-destructive/30` -> `border-destructive`;
 *   - mídia do erro: `bg-destructive/10 text-destructive` -> `bg-muted
 *     text-destructive-hover` (o ícone vermelho sobre `muted` precisa do
 *     `destructive-hover`, 5,8:1 no claro);
 *   - descrição do erro: `text-destructive/80` -> `text-destructive-hover`
 *     (6,4:1 no card claro; mais de 9:1 no escuro).
 *   Ficou o `opacity-60` da imagem enviando (é a opacidade do elemento, não
 *   de uma cor de texto) e o `opacity` volta a 100% em `done` e `idle`.
 * - Exceção anotada (escolha do usuário em 2026-11-16): o brilho `shimmer`
 *   do título, nos estados `processing` e `uploading`, vem do
 *   `shadcn/tailwind.css` e passa uma faixa com cor a 20% de opacidade sobre o
 *   texto (~1,5:1 na faixa). É decorativo e momentâneo: o texto do título fica
 *   com o contraste dele fora da faixa, e os exemplos dizem o estado em texto
 *   na AttachmentDescription ("Enviando · 64%").
 * - O estado de erro não depende da cor: a razão da falha vai na
 *   AttachmentDescription (veja a página Docs).
 * - Foco: o card inteiro ganha o anel do projeto quando qualquer parte
 *   recebe foco (`focus-within`, com afastamento de 2px pela cor do fundo);
 *   o AttachmentTrigger tira o outline e usa esse anel. Os botões de ação têm
 *   o próprio anel do Button.
 * - AttachmentGroup tem 6px de folga em todos os lados (`p-1.5`, com o
 *   `scroll-px-1.5` igual para o encaixe): o anel do card (3px mais o
 *   afastamento de 2px) não é cortado pela rolagem. Nos navegadores sem
 *   `animation-timeline: scroll()`, o fallback do `scroll-fade-x` esmaece as
 *   duas pontas sempre, e o anel de um card na ponta fica esmaecido ali (a
 *   mesma troca aceita nas barras).
 * - AttachmentTrigger fica atrás das ações (`z-10` contra `z-20`): as duas
 *   coisas continuam focáveis e clicáveis. Um <button> nativo por padrão, ou o
 *   elemento de `render` (um <a>, ou um DialogTrigger).
 * - O texto fixo do componente não existe: o nome de cada ação é de quem usa
 *   ("Remover relatorio.pdf").
 * - Margens e posições lógicas (`end-3`): funciona em RTL.
 */
const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-2xl border bg-card text-card-foreground transition-colors focus-within:ring-3 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background has-[>a,>button]:hover:bg-muted data-[state=error]:border-destructive data-[state=idle]:border-dashed",
  {
    variants: {
      size: {
        default:
          "gap-2 text-sm has-data-[slot=attachment-content]:px-2.5 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
        sm: "gap-2.5 text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
        xs: "gap-1.5 rounded-xl text-xs has-data-[slot=attachment-content]:px-1.5 has-data-[slot=attachment-content]:py-1 has-data-[slot=attachment-media]:p-1",
      },
      orientation: {
        horizontal: "min-w-40 items-center",
        vertical: "w-24 flex-col has-data-[slot=attachment-content]:w-30",
      },
    },
  }
)

function Attachment({
  className,
  state = "done",
  size = "default",
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & {
    state?: "idle" | "uploading" | "processing" | "error" | "done"
  }) {
  return (
    <div
      data-slot="attachment"
      data-state={state}
      data-size={size}
      data-orientation={orientation}
      className={cn(attachmentVariants({ size, orientation }), className)}
      {...props}
    />
  )
}

const attachmentMediaVariants = cva(
  "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-foreground group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=xs]/attachment:w-7 group-data-[size=xs]/attachment:rounded-md group-data-[state=error]/attachment:text-destructive-hover group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "opacity-60 group-data-[state=done]/attachment:opacity-100 group-data-[state=idle]/attachment:opacity-100 *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  }
)

function AttachmentMedia({
  className,
  variant = "icon",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(attachmentMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

function AttachmentContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-content"
      className={cn(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-title"
      className={cn(
        "block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      {...props}
    />
  )
}

function AttachmentDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "mt-0.5 block min-w-0 truncate text-xs text-muted-foreground group-data-[state=error]/attachment:text-destructive-hover",
        "max-w-full",
        className
      )}
      {...props}
    />
  )
}

function AttachmentActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:gap-1",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction({
  className,
  variant,
  size = "icon-xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="attachment-action"
      variant={variant ?? "ghost"}
      size={size}
      className={cn(className)}
      {...props}
    />
  )
}

function AttachmentTrigger({
  className,
  render,
  type,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type: render ? type : (type ?? "button"),
        className: cn("absolute inset-0 z-10 outline-none", className),
      },
      props
    ),
    render,
    state: {
      slot: "attachment-trigger",
    },
  })
}

function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1.5 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain p-1.5 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
}
