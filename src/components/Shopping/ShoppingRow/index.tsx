'use client'

import { useState } from 'react'

import ActionsMenu from '@/components/ActionsMenu'
import { BagIcon, ChevronDownIcon } from '@/components/Icons'
import { useDeleteShoppingItem, useUpdateShoppingItem } from '@/hooks/shopping'
import { useStoredFlag } from '@/hooks/viewPreferences'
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

export default function ShoppingRow({ item }: { item: ShoppingItem }) {
  const update = useUpdateShoppingItem()
  const remove = useDeleteShoppingItem()
  const [open, setOpen] = useStoredFlag(
    `daylist:shopping-open:${item.id}`,
    false
  )
  const [editing, setEditing] = useState(false)
  const best = bestPrice(item.links)
  const bestStatus = priceStatus(best, item.targetPrice)
  const linkTone = (price: number | null) => {
    const status = priceStatus(price, item.targetPrice)
    return status === 'above' ? priceTextTone.above : ''
  }

  return (
    <div
      className={`group rounded-xl border transition-colors ${
        open
          ? 'border-neutral-700 bg-neutral-900/60'
          : 'border-neutral-800 bg-neutral-950'
      } ${item.purchased ? 'opacity-55' : ''}`}
    >
      <div className="flex items-center gap-2.5 px-3 py-2.5 sm:gap-3.5 sm:px-3.5">
        <ShoppingThumb
          src={item.imageUrl}
          alt={item.description}
          className="h-11 w-11 rounded-lg"
          iconSize={18}
        />

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex h-11 min-w-0 flex-1 items-center gap-2.5 text-left sm:gap-3.5"
        >
          <span
            className={`min-w-0 flex-1 truncate text-sm font-medium ${
              item.purchased
                ? 'text-neutral-400 line-through'
                : 'text-neutral-100'
            }`}
            title={item.description}
          >
            {item.description}
          </span>
          <span className="hidden flex-shrink-0 text-xs text-neutral-400 sm:inline">
            {item.links.length} links
          </span>
          <span
            className={`flex-shrink-0 text-right font-mono text-sm font-semibold sm:min-w-28 ${
              bestStatus ? priceTextTone[bestStatus] : 'text-green-400'
            }`}
          >
            {best !== null ? formatPrice(best) : ''}
          </span>
          <ChevronDownIcon
            className={`flex-shrink-0 text-neutral-400 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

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

      {open && (
        <div className="flex flex-col gap-1 px-3.5 pb-3.5 md:pl-[72px]">
          <PriceTarget
            links={item.links}
            target={item.targetPrice}
            className="mb-1"
          />
          {item.links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`flex justify-between gap-2 rounded-lg border px-3 py-2 text-[13px] transition-colors ${
                link.price !== null && link.price === best
                  ? 'border-green-400/35 bg-green-400/[0.08] text-green-100 hover:border-green-400/60'
                  : 'border-neutral-800 text-neutral-300 hover:border-neutral-600'
              }`}
            >
              <span className="truncate">{linkHost(link.url)}</span>
              <span
                className={`flex-shrink-0 font-mono ${linkTone(link.price)}`}
              >
                {formatPrice(link.price)}
              </span>
            </a>
          ))}
        </div>
      )}

      {editing && (
        <ShoppingForm item={item} onClose={() => setEditing(false)} />
      )}
    </div>
  )
}
