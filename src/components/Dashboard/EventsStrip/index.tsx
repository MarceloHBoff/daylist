'use client'

import { CSSProperties } from 'react'

import { CalendarIcon } from '@/components/Icons'
import * as Ticket from '@/components/Ticket'
import { useStoredFlag } from '@/hooks/viewPreferences'
import { TicketWithTag } from '@/models/ticket'
import { format, setHours } from 'date-fns'

type EventsStripProps = {
  days: Date[]
  eventsOn: (day: Date) => TicketWithTag[]
  gridClassName: string
  labeled?: boolean
}

export default function EventsStrip({
  days,
  eventsOn,
  gridClassName,
  labeled = false
}: EventsStripProps) {
  const [expanded, setExpanded] = useStoredFlag('daylist:agenda-expanded', true)
  const perDay = days.map(day => ({ day, events: eventsOn(day) }))
  const total = perDay.reduce((sum, p) => sum + p.events.length, 0)
  const highlighted = total > 0

  return (
    <div className="flex flex-shrink-0 flex-col gap-1.5">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className={`flex h-9 items-center gap-2.5 rounded-xl border px-3 text-left text-[13px] transition-colors ${
          highlighted
            ? 'border-violet-400/45 bg-violet-500/10 text-violet-200 hover:bg-violet-500/15'
            : 'border-neutral-800 text-neutral-500 hover:border-neutral-700 hover:text-neutral-300'
        }`}
      >
        <CalendarIcon />
        <span className="font-semibold">Events</span>
        <span
          className={`inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-[11px] ${
            highlighted
              ? 'bg-violet-500/25 text-violet-100'
              : 'bg-neutral-900 text-neutral-500'
          }`}
        >
          {total}
        </span>
        <span className="ml-auto text-xs text-neutral-500">
          {expanded ? 'Collapse' : 'Expand'}
        </span>
      </button>

      <div
        className={`${gridClassName} ${expanded ? '' : 'max-xl:!hidden'}`}
        style={{ '--days': days.length } as CSSProperties}
      >
        {perDay.map(({ day, events }) => (
          <div
            key={day.toISOString()}
            className="group/day flex min-w-0 flex-col gap-1.5"
          >
            {expanded ? (
              <>
                {labeled && (
                  <span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 xl:hidden">
                    {format(day, 'EEE dd')}
                  </span>
                )}
                {events.map(event => (
                  <Ticket.EventCard key={event.id} event={event} compact />
                ))}
                <Ticket.TicketForm
                  defaultValues={{
                    date: setHours(day, 9),
                    type: 'event',
                    durationMinutes: 60
                  }}
                  opener={
                    <div className="flex h-6 cursor-pointer items-center justify-center rounded-md border border-dashed border-transparent text-[11px] text-neutral-600 transition-colors hover:border-violet-400/50 hover:text-violet-200 group-hover/day:border-neutral-800">
                      + Event
                    </div>
                  }
                />
              </>
            ) : (
              <div className="flex h-2 items-center gap-1 px-1">
                {events.map(event => (
                  <span
                    key={event.id}
                    className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
