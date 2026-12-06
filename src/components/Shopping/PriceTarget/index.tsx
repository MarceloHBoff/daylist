import { ShoppingLink } from '@/models/shopping'
import {
  bestPrice,
  formatPrice,
  priceDiff,
  PriceStatus,
  priceStatus
} from '@/utils/shoppingFormat'

type PriceTargetProps = {
  links: ShoppingLink[]
  target: number | null
  className?: string
}

const tones: Record<PriceStatus, string> = {
  below: 'border-green-400/40 bg-green-400/10 text-green-200',
  on: 'border-sky-400/40 bg-sky-400/10 text-sky-200',
  above: 'border-amber-400/40 bg-amber-400/10 text-amber-200'
}

const labels: Record<PriceStatus, string> = {
  below: 'Below target',
  on: 'On target',
  above: 'Above target'
}

export const priceTextTone: Record<PriceStatus, string> = {
  below: 'text-green-400',
  on: 'text-sky-300',
  above: 'text-amber-300'
}

export default function PriceTarget({
  links,
  target,
  className = ''
}: PriceTargetProps) {
  if (target === null) return null

  const best = bestPrice(links)
  const status = priceStatus(best, target)
  const diff = best !== null ? priceDiff(best, target) : null

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-1.5 text-xs ${className}`}
    >
      <span className="text-neutral-400">
        Target{' '}
        <span className="font-mono text-neutral-200">
          {formatPrice(target)}
        </span>
      </span>
      {status && (
        <span
          className={`inline-flex h-5 items-center rounded-md border px-1.5 text-[11px] font-semibold ${tones[status]}`}
        >
          {labels[status]}
          {diff !== null && diff !== 0 && ` ${diff > 0 ? '+' : ''}${diff}%`}
        </span>
      )}
    </span>
  )
}
