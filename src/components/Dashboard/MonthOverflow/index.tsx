'use client'

import { useCallback, useRef, useState } from 'react'

import Popover from '@/components/Popover'
import * as Ticket from '@/components/Ticket'
import type { Density } from '@/hooks/viewPreferences'
import { TicketWithTag } from '@/models/ticket'
import { formatDay } from '@/utils/date'

type MonthOverflowProps = {
  day: Date
  tickets: TicketWithTag[]
  hidden: number
  density: Density
}

export default function MonthOverflow({
  day,
  tickets,
  hidden,
  density
}: MonthOverflowProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const close = useCallback(() => setAnchor(null), [])

  const open = () => {
    const cell = buttonRef.current?.closest('section')
    if (cell) setAnchor(cell.getBoundingClientRect())
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={open}
        className="mx-1 mt-1 flex w-[calc(100%-0.5rem)] items-center justify-center rounded-md border border-neutral-700/70 bg-neutral-800/60 px-2 py-0.5 text-[11px] font-medium text-neutral-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-200"
      >
        +{hidden} more
      </button>

      <Popover anchor={anchor} onClose={close}>
        <div className="flex items-center px-3 py-1">
          <strong className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
            {formatDay(day)}
          </strong>
          <span className="ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-neutral-900 px-1.5 text-[11px] font-medium text-neutral-500">
            {tickets.length}
          </span>
        </div>
        <div
          className={`overflow-y-auto overflow-x-hidden ${
            density === 'comfortable' ? 'pr-4' : ''
          }`}
        >
          <Ticket.TicketList tickets={tickets} density={density} />
        </div>
      </Popover>
    </>
  )
}
