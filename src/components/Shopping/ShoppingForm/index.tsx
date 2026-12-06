'use client'

import { FormEvent, useState } from 'react'

import { CloseIcon } from '@/components/Icons'
import ModalContent from '@/components/Modal/ModalContent'
import { useInsertShoppingItem, useUpdateShoppingItem } from '@/hooks/shopping'
import { ShoppingItem } from '@/models/shopping'

type ShoppingFormProps = {
  item?: ShoppingItem
  onClose: () => void
}

type LinkDraft = { url: string; price: string }

const inputClass =
  'h-11 w-full rounded-xl border border-neutral-800 bg-black px-3 text-sm text-neutral-50 outline-none transition-colors placeholder:text-neutral-600 focus:border-sky-400/40'

const PRICE_PATTERN = '[0-9]+([.,][0-9]{1,2})?'

function parseAmount(value: string) {
  return value.trim() === '' ? null : Number(value.replace(',', '.'))
}

export default function ShoppingForm({ item, onClose }: ShoppingFormProps) {
  const insert = useInsertShoppingItem()
  const update = useUpdateShoppingItem()
  const [description, setDescription] = useState(item?.description ?? '')
  const [imageUrl, setImageUrl] = useState(item?.imageUrl ?? '')
  const [targetPrice, setTargetPrice] = useState(
    item?.targetPrice == null ? '' : String(item.targetPrice)
  )
  const [links, setLinks] = useState<LinkDraft[]>(
    item?.links.length
      ? item.links.map(link => ({
          url: link.url,
          price: link.price === null ? '' : String(link.price)
        }))
      : [{ url: '', price: '' }]
  )

  const setLink = (index: number, change: Partial<LinkDraft>) =>
    setLinks(
      links.map((link, i) => (i === index ? { ...link, ...change } : link))
    )

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const data = {
      description,
      imageUrl: imageUrl.trim() || null,
      targetPrice: parseAmount(targetPrice),
      links: links
        .filter(link => link.url.trim())
        .map(link => ({
          url: link.url.trim(),
          price: parseAmount(link.price)
        }))
    }
    if (item) {
      update.mutate({ id: item.id, ...data })
    } else {
      insert.mutate(data)
    }
    onClose()
  }

  return (
    <ModalContent title={item ? 'Edit item' : 'New item'} onClose={onClose}>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input
          autoFocus
          required
          value={description}
          onChange={event => setDescription(event.target.value)}
          placeholder="What do you want to buy?"
          className={inputClass}
        />
        <input
          type="url"
          value={imageUrl}
          onChange={event => setImageUrl(event.target.value)}
          placeholder="Image URL (optional)"
          className={inputClass}
        />

        <label className="flex flex-col gap-2">
          <span className="text-xs text-neutral-400">
            Target price: what you want to pay
          </span>
          <input
            inputMode="decimal"
            value={targetPrice}
            onChange={event => setTargetPrice(event.target.value)}
            placeholder="e.g. 499,90 (optional)"
            pattern={PRICE_PATTERN}
            className={`${inputClass} sm:!w-48`}
          />
        </label>

        <div className="flex flex-col gap-2">
          <span className="text-xs text-neutral-400">Links</span>
          {links.map((link, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="url"
                value={link.url}
                onChange={event => setLink(index, { url: event.target.value })}
                placeholder="https://store.com/product"
                className={`${inputClass} flex-1`}
              />
              <input
                inputMode="decimal"
                value={link.price}
                onChange={event =>
                  setLink(index, { price: event.target.value })
                }
                placeholder="Price"
                pattern={PRICE_PATTERN}
                className={`${inputClass} !w-24 sm:!w-32`}
              />
              <button
                type="button"
                aria-label="Remove link"
                onClick={() => setLinks(links.filter((_, i) => i !== index))}
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-neutral-800 text-neutral-500 transition-colors hover:border-red-500/50 hover:text-red-400"
              >
                <CloseIcon />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setLinks([...links, { url: '', price: '' }])}
            className="self-start rounded-lg border border-dashed border-neutral-600 px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-sky-400/60 hover:text-sky-200"
          >
            + Add link
          </button>
        </div>

        <div className="mt-2 flex justify-end">
          <button
            type="submit"
            className="rounded-lg bg-sky-500 px-5 py-2 font-medium text-white transition-colors hover:bg-sky-400"
          >
            Save
          </button>
        </div>
      </form>
    </ModalContent>
  )
}
