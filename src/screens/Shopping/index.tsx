'use client'

import { ReactNode, useState } from 'react'

import CompletedToggle from '@/components/CompletedToggle'
import { CompactIcon, GridIcon, PlusIcon } from '@/components/Icons'
import PageHeader, { PageAction } from '@/components/PageHeader'
import ShoppingCard from '@/components/Shopping/ShoppingCard'
import ShoppingForm from '@/components/Shopping/ShoppingForm'
import ShoppingRow from '@/components/Shopping/ShoppingRow'
import { useShoppingItems } from '@/hooks/shopping'
import {
  ShoppingView,
  useShoppingView,
  useStoredFlag
} from '@/hooks/viewPreferences'

const views: { value: ShoppingView; label: string; icon: ReactNode }[] = [
  { value: 'grid', label: 'Card grid', icon: <GridIcon /> },
  { value: 'list', label: 'Compact list', icon: <CompactIcon /> }
]

export default function Shopping() {
  const { data: items = [], isLoading } = useShoppingItems()
  const [view, setView] = useShoppingView()
  const [showPurchased, setShowPurchased] = useStoredFlag(
    'daylist:shopping-show-purchased',
    false
  )
  const [creating, setCreating] = useState(false)

  const visible = items
    .filter(item => showPurchased || !item.purchased)
    .sort((a, b) => Number(a.purchased) - Number(b.purchased))

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-5 md:p-10">
      <PageHeader
        title="Shopping"
        description="Things to buy, with the links you saved and their prices."
      >
        <div className="flex h-10 items-center gap-0.5 rounded-xl border border-neutral-700 bg-neutral-900 px-1 shadow-sm">
          {views.map(option => (
            <button
              key={option.value}
              type="button"
              title={option.label}
              aria-label={option.label}
              aria-pressed={view === option.value}
              onClick={() => setView(option.value)}
              className={`flex h-7 min-w-7 items-center justify-center rounded-lg px-2 transition-colors ${
                view === option.value
                  ? 'bg-sky-400/15 text-sky-200 shadow-[0_0_0_1px_rgba(56,189,248,0.25)]'
                  : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100'
              }`}
            >
              {option.icon}
            </button>
          ))}
        </div>

        <CompletedToggle
          label="Purchased"
          checked={showPurchased}
          onChange={setShowPurchased}
        />

        <PageAction onClick={() => setCreating(true)}>
          <PlusIcon />
          New item
        </PageAction>
      </PageHeader>

      {isLoading && (
        <div className="h-40 animate-pulse rounded-2xl bg-neutral-900" />
      )}

      {!isLoading && visible.length === 0 && (
        <p className="rounded-2xl border border-dashed border-neutral-800 p-10 text-center text-sm text-neutral-500">
          Nothing to buy yet. Add an item with the links you want to compare.
        </p>
      )}

      {view === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map(item => (
            <ShoppingCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-1.5">
          {visible.map(item => (
            <ShoppingRow key={item.id} item={item} />
          ))}
        </div>
      )}

      {creating && <ShoppingForm onClose={() => setCreating(false)} />}
    </div>
  )
}
