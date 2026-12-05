'use client'

import { useMemo } from 'react'

import * as Ticket from '@/components/Ticket'
import { useOutdatedTickets } from '@/hooks/tickets'
import type { Density } from '@/hooks/viewPreferences'
import { startOfDay } from 'date-fns'

type DashboardOutdatedProps = {
  density: Density
}

export default function DashboardOutdated({ density }: DashboardOutdatedProps) {
  const initialDate = useMemo(() => startOfDay(new Date()), [])
  const { data: outdated = [] } = useOutdatedTickets(initialDate)

  if (outdated.length === 0) return null

  return (
    <Ticket.TicketsWrapper
      title="Outdated"
      outdated
      compact={density === 'compact'}
      className="max-h-[40vh] w-full flex-shrink-0 overflow-y-auto xl:h-[calc(100vh-243px)] xl:max-h-none xl:w-72"
    >
      {density === 'compact' ? (
        <Ticket.TicketList tickets={outdated} density="compact" showDate />
      ) : (
        outdated.map(ticket => (
          <Ticket.TicketContainer key={ticket.id} className="border-red-600">
            <Ticket.TicketCard ticket={ticket} showDate />
          </Ticket.TicketContainer>
        ))
      )}
    </Ticket.TicketsWrapper>
  )
}
