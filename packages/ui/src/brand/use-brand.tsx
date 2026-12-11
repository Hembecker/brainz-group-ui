/*
 * Marca e estilo ativos: lê os atributos `data-brand` e `data-style` do
 * <html> e acompanha as trocas.
 *
 * As cores e a fonte trocam sozinhas pelo CSS (as camadas de marca e de
 * estilo do globals.css). O que o CSS não troca, como o logo e as imagens dos
 * blocos, sai do registro (brands.tsx) pela aparência que este hook devolve.
 * Sem atributo, ou com um valor desconhecido, vale a marca padrão; um estilo
 * que a marca não tem vale o estilo padrão dela.
 */
import * as React from "react"

import {
  appearances,
  brands,
  defaultBrandId,
  resolveAppearance,
  type Appearance,
  type AppearanceId,
  type BrandId,
  type StyleId,
} from "./brands"

const BRAND = "data-brand"
const STYLE = "data-style"

// O retrato é a chave da aparência (uma string), e não o objeto: o
// useSyncExternalStore compara por identidade, e um objeto novo a cada
// leitura faria o React renderizar sem parar.
function readAppearance(): AppearanceId {
  if (typeof document === "undefined") return defaultBrandId
  const root = document.documentElement
  return resolveAppearance(root.getAttribute(BRAND), root.getAttribute(STYLE))
    .key
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [BRAND, STYLE],
  })
  return () => observer.disconnect()
}

/** Chave da aparência ativa: a marca no estilo padrão, ou o estilo. */
export function useAppearanceId(): AppearanceId {
  return React.useSyncExternalStore(
    subscribe,
    readAppearance,
    () => defaultBrandId
  )
}

/** Id da marca ativa no <html>. */
export function useBrandId(): BrandId {
  return appearances[useAppearanceId()].id
}

/** Id do estilo ativo (o padrão da marca, se não houver outro). */
export function useStyleId(): StyleId {
  return appearances[useAppearanceId()].style.id
}

/**
 * A aparência ativa: a marca, o estilo e a identidade que vale na tela (nome,
 * logo e símbolo do estilo, quando ele tem os próprios, ou os da marca).
 */
export function useBrand(): Appearance {
  return appearances[useAppearanceId()]
}

/**
 * Troca a marca ativa: grava `data-brand` no <html>. Se o estilo ativo não
 * existir na marca nova, volta para o estilo padrão.
 */
export function setBrand(id: BrandId) {
  const root = document.documentElement
  root.setAttribute(BRAND, id)
  const style = root.getAttribute(STYLE)
  if (style && !brands[id].styles.some((s) => s.id === style)) {
    root.removeAttribute(STYLE)
  }
}

/**
 * Troca o estilo da marca ativa: grava `data-style` no <html> (o padrão tira
 * o atributo).
 */
export function setStyle(id: StyleId) {
  const root = document.documentElement
  if (id === "default") root.removeAttribute(STYLE)
  else root.setAttribute(STYLE, id)
}

/** Troca marca e estilo de uma vez, pela chave da aparência. */
export function setAppearance(key: AppearanceId) {
  const appearance = appearances[key]
  setBrand(appearance.id)
  setStyle(appearance.style.id)
}
