'use client'

import { useCallback, useRef, useState } from 'react'

import { CalendarIcon } from '@/components/Icons'
import Popover from '@/components/Popover'
import * as Ticket from '@/components/Ticket'
import { TicketWithTag } from '@/models/ticket'
import { format, setHours } from 'date-fns'

type EventsPillProps = {
  day: Date
  events: TicketWithTag[]
}

export default function EventsPill({ day, events }: EventsPillProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const close = useCallback(() => setAnchor(null), [])

  if (events.length === 0) return null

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
        aria-label={`${events.length} events`}
        className="ml-2 inline-flex h-5 items-center gap-1 rounded-md border border-violet-400/60 bg-violet-500/20 px-1.5 text-[10px] font-semibold text-violet-100 shadow-[0_0_14px_-4px_rgba(139,92,246,0.6)] transition-colors hover:bg-violet-500/30"
      >
        <CalendarIcon size={11} strokeWidth={2.4} />
        {events.length}
      </button>

      <Popover
        anchor={anchor}
        onClose={close}
        width={300}
        className="border-violet-400/45 bg-[#0c0a14]"
      >
        <strong className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-violet-200">
          {format(day, 'EEE dd MMM')} · Events
        </strong>
        <div className="flex flex-col gap-2 overflow-y-auto p-1">
          {events.map(event => (
            <Ticket.EventCard key={event.id} event={event} />
          ))}
          <Ticket.TicketForm
            defaultValues={{
              date: setHours(day, 9),
              type: 'event',
              durationMinutes: 60
            }}
            opener={
              <div className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed border-violet-400/50 text-[13px] font-medium text-violet-300 transition-colors hover:bg-violet-500/10">
                + New event
              </div>
            }
          />
        </div>
      </Popover>
    </>
  )
}
