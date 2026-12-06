import { ShoppingLink } from '@/models/shopping'

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export function formatPrice(price: number | null) {
  return price === null ? '—' : brl.format(price)
}

export function linkHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function bestPrice(links: ShoppingLink[]) {
  const prices = links
    .map(link => link.price)
    .filter((price): price is number => price !== null)
  return prices.length ? Math.min(...prices) : null
}

export type PriceStatus = 'below' | 'on' | 'above'

export function priceStatus(
  price: number | null,
  target: number | null
): PriceStatus | null {
  if (price === null || target === null) return null
  if (price < target) return 'below'
  if (price > target) return 'above'
  return 'on'
}

export function priceDiff(price: number, target: number) {
  if (target === 0) return null
  return Math.round(((price - target) / target) * 100)
}
