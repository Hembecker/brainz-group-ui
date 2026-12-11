import * as React from "react"
import { cn } from "cn"

/*
 * Card — estrutura e API do shadcn/ui (versão Base UI):
 * https://ui.shadcn.com/docs/components/base/card
 * As cores, o contraste e o raio são os da Big Brain.
 * - Composição: Card > CardHeader (CardTitle, CardDescription, CardAction),
 *   CardContent e CardFooter. Todas as partes são <div> e expõem `data-slot`;
 *   o Card expõe também `data-size`.
 * - `size="sm"` reduz o espaçamento. A variável `--card-spacing` controla o
 *   espaço entre as partes e o recuo delas (padrão 20px, sm 16px).
 * - Raio do luma: `rounded-4xl` (--radius × 2,6, ~36px na Brainz Group),
 *   recuo de 24px (16px no `sm`) e `shadow-md` (preset b7ClRmddY).
 * - Contorno `ring-border` e fundo `card`, em vez do `ring-foreground/5` do
 *   preset. O `border` vem do tema (mist 200 no claro, branco a 10% no
 *   escuro). O texto do card tem 19,7:1 no claro e 16,7:1 no escuro; a
 *   descrição, 7,4:1 e 7,1:1.
 * - Tabela no card (pedido do usuário em 2026-12-11, todas as marcas): um
 *   CardContent cujo único conteúdo é um Table (direto ou dentro de um só
 *   elemento, como uma região rolável) perde o recuo lateral, e a tabela ocupa a largura do card, com as linhas e o
 *   hover encostando nas bordas. A primeira e a última coluna ganham o recuo
 *   do card (`--card-spacing`), para o texto alinhar com o título e o rodapé.
 * - Recuos e alinhamentos lógicos (px, justify-self-end): funciona em RTL.
 * - O CardTitle é um <div>. Para entrar na estrutura de títulos da página,
 *   coloque um heading dentro dele (veja a página Docs).
 */
function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-4xl bg-card py-(--card-spacing) text-sm text-card-foreground shadow-md ring-1 ring-border [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-4xl *:[img:last-child]:rounded-b-4xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 rounded-t-4xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-heading text-base font-medium", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        "px-(--card-spacing) [&:has(>[data-slot=table-container]:only-child,>:only-child>[data-slot=table-container])]:px-0 [&:has(>[data-slot=table-container]:only-child,>:only-child>[data-slot=table-container])_:is([data-slot=table-cell],[data-slot=table-head]):first-child]:ps-(--card-spacing) [&:has(>[data-slot=table-container]:only-child,>:only-child>[data-slot=table-container])_:is([data-slot=table-cell],[data-slot=table-head]):last-child]:pe-(--card-spacing) [&:has(>[data-slot=table-container]:only-child,>:only-child>[data-slot=table-container])_[data-slot=table-caption]]:px-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-4xl px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
