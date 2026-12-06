'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import { BagIcon } from '@/components/Icons'
import { useDeleteShoppingItem, useUpdateShoppingItem } from '@/hooks/shopping'
import { ShoppingItem } from '@/models/shopping'
import {
  bestPrice,
  formatPrice,
  linkHost,
  priceStatus
} from '@/utils/shoppingFormat'

import PriceTarget, { priceTextTone } from '../PriceTarget'
import ShoppingForm from '../ShoppingForm'
import ShoppingThumb from '../ShoppingThumb'

export default function ShoppingCard({ item }: { item: ShoppingItem }) {
  const update = useUpdateShoppingItem()
  const remove = useDeleteShoppingItem()
  const [editing, setEditing] = useState(false)
  const best = bestPrice(item.links)
  const bestStatus = priceStatus(best, item.targetPrice)
  const linkTone = (price: number | null) => {
    const status = priceStatus(price, item.targetPrice)
    return status === 'above' ? priceTextTone.above : ''
  }

  return (
    <article
      className={`group flex min-w-0 flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-950 p-3 ${
        item.purchased ? 'opacity-60' : ''
      }`}
    >
      <ShoppingThumb
        src={item.imageUrl}
        alt={item.description}
        className="h-44 w-full rounded-xl"
      />

      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <strong
            className={`min-w-0 flex-1 truncate text-[15px] font-semibold ${
              item.purchased
                ? 'text-neutral-400 line-through'
                : 'text-neutral-100'
            }`}
            title={item.description}
          >
            {item.description}
          </strong>
          <ActionsMenu
            itemName="item"
            onEdit={() => setEditing(true)}
            actions={[
              {
                label: item.purchased
                  ? 'Mark as not purchased'
                  : 'Mark as purchased',
                icon: <BagIcon />,
                onClick: () =>
                  update.mutate({ id: item.id, purchased: !item.purchased })
              }
            ]}
            onDelete={() => remove.mutate(item.id)}
          />
        </div>
        <span className="text-xs text-neutral-400">
          {best !== null && (
            <>
              from{' '}
              <span
                className={`font-mono text-[15px] font-semibold ${
                  bestStatus ? priceTextTone[bestStatus] : 'text-green-400'
                }`}
              >
                {formatPrice(best)}
              </span>{' '}
              ·{' '}
            </>
          )}
          {item.links.length} links
        </span>
        <PriceTarget links={item.links} target={item.targetPrice} />
      </div>

      <div className="flex flex-col gap-1">
        {item.links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={`flex justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
              link.price !== null && link.price === best
                ? 'border-green-400/35 bg-green-400/[0.08] text-green-100 hover:border-green-400/60'
                : 'border-neutral-800 text-neutral-300 hover:border-neutral-600'
            }`}
          >
            <span className="truncate">{linkHost(link.url)}</span>
            <span className={`flex-shrink-0 font-mono ${linkTone(link.price)}`}>
              {formatPrice(link.price)}
            </span>
          </a>
        ))}
      </div>

      {editing && (
        <ShoppingForm item={item} onClose={() => setEditing(false)} />
      )}
    </article>
  )
}
