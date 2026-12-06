'use client'

import { useMemo } from 'react'

import CompletedToggle from '@/components/CompletedToggle'
import PageHeader from '@/components/PageHeader'
import Skeleton from '@/components/Skeleton'
import * as Ticket from '@/components/Ticket'
import { useAllTickets } from '@/hooks/tickets'
import { useStoredFlag } from '@/hooks/viewPreferences'

export default function TicketTags() {
  const { data: tickets = [], isLoading } = useAllTickets()
  const [onlyUndated, setOnlyUndated] = useStoredFlag(
    'daylist:ticket-tags-only-undated',
    false
  )

  const ticketsFiltered = useMemo(() => {
    if (onlyUndated) {
      return tickets.filter(p => p.data.some(i => !i.date))
    }

    return tickets
  }, [onlyUndated, tickets])

  return (
    <div className="flex w-full flex-col gap-6 p-5 md:p-10">
      <PageHeader
        title="Ticket by Tags"
        description="All tickets grouped by tag, undated ones at the end of each column."
      >
        <CompletedToggle
          label="Only undated"
          checked={onlyUndated}
          onChange={setOnlyUndated}
        />
      </PageHeader>

      <article className="-mx-2 flex overflow-x-auto pb-2">
        {isLoading ? (
          <div className="mx-2 flex flex-1 gap-6">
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
                  <Ticket.TicketContainer
                    key={ticket.id}
                    tagColor={ticket.tag?.color}
                  >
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
