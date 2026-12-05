'use client'

import { useMemo, useState } from 'react'

import Skeleton from '@/components/Skeleton'
import * as Ticket from '@/components/Ticket'
import { useAllTickets } from '@/hooks/tickets'

export default function TicketTags() {
  const { data: tickets = [], isLoading } = useAllTickets()
  const [onlyUndated, setOnlyUndated] = useState(false)

  const ticketsFiltered = useMemo(() => {
    if (onlyUndated) {
      return tickets.filter(p => p.data.some(i => !i.date))
    }

    return tickets
  }, [onlyUndated, tickets])

  return (
    <div className="h-ticket-tags py-4">
      <div className="mx-8 mb-4 flex justify-between border-b border-neutral-800 p-2 text-3xl font-bold text-neutral-50">
        <span>Ticket by Tags</span>

        <div className="me-4 flex items-center">
          <label className="flex h-10 cursor-pointer select-none items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-xs font-medium text-neutral-300 shadow-sm transition-all hover:border-sky-400/50 hover:text-neutral-100">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={onlyUndated}
              onChange={event => setOnlyUndated(event.target.checked)}
            />
            <span className="relative h-4 w-7 rounded-full bg-neutral-700 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-3 after:w-3 after:rounded-full after:bg-neutral-300 after:transition-transform peer-checked:bg-green-500/70 peer-checked:after:translate-x-3 peer-checked:after:bg-white" />
            Only undated
          </label>
        </div>
      </div>

      <article className="flex h-full overflow-x-auto">
        {isLoading ? (
          <div className="mx-8 flex flex-1 gap-6">
            <div className="flex-1">
              <Skeleton type="ticket" count={4} />
            </div>
            <div className="flex-1">
              <Skeleton type="ticket" count={2} />
            </div>
            <div className="flex-1">
              <Skeleton type="ticket" count={5} />
            </div>
          </div>
        ) : (
          ticketsFiltered.map(p => (
            <Ticket.TicketsWrapper
              key={p.key}
              title={p.key}
              defaultValues={{ tagId: p.data[0]?.tagId }}
            >
              {p.data
                .filter(i => (onlyUndated ? !i.date : true))
                .sort((a, b) => {
                  if (!a.date) return 1
                  if (!b.date) return -1
                  return a.date > b.date ? 1 : -1
                })
                .map(ticket => (
                  <Ticket.TicketContainer key={ticket.id} tagColor={ticket.tag?.color}>
                    <Ticket.TicketCard ticket={ticket} showDate />
                  </Ticket.TicketContainer>
                ))}
            </Ticket.TicketsWrapper>
          ))
        )}
      </article>
    </div>
  )
}
