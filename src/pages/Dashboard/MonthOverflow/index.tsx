'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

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

const PANEL_WIDTH = 340
const MARGIN = 8

export default function MonthOverflow({
  day,
  tickets,
  hidden,
  density
}: MonthOverflowProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)

  const open = () => {
    const cell = buttonRef.current?.closest('section')
    if (cell) setAnchor(cell.getBoundingClientRect())
  }
  const close = () => setAnchor(null)

  useEffect(() => {
    if (!anchor) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAnchor(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [anchor])

  let panel = null
  if (anchor) {
    const width = Math.min(
      Math.max(anchor.width, PANEL_WIDTH),
      window.innerWidth - MARGIN * 2
    )
    const left = Math.min(anchor.left, window.innerWidth - width - MARGIN)
    const top = Math.min(anchor.top, window.innerHeight * 0.3)

    panel = createPortal(
      <>
        <div className="fixed inset-0 z-[60]" onClick={close} />
        <div
          className="fixed z-[61] flex max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-950 p-2 shadow-2xl shadow-black/70"
          style={{ left: Math.max(MARGIN, left), top, width }}
        >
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
        </div>
      </>,
      document.body
    )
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
      {panel}
    </>
  )
}
