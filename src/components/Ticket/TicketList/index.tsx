import type { Density } from '@/hooks/viewPreferences'
import { TicketWithTag } from '@/models/ticket'

import Ticket from '../TicketCard'
import TicketContainer from '../TicketContainer'
import TicketRow from '../TicketRow'

type TicketListProps = {
  tickets: TicketWithTag[]
  density?: Density
  showDate?: boolean
}

export default function TicketList({
  tickets,
  density = 'comfortable',
  showDate = false
}: TicketListProps) {
  if (density === 'compact') {
    return (
      <div className="mt-1 flex flex-col">
        {tickets.map(p => (
          <TicketRow key={p.id} ticket={p} showDate={showDate} />
        ))}
      </div>
    )
  }

  return (
    <>
      {tickets.map(p => (
        <TicketContainer
          key={p.id}
          tagColor={p.tag?.color}
          className={p.done ? 'opacity-55 saturate-50' : ''}
        >
          <Ticket ticket={p} showDate={showDate} />
        </TicketContainer>
      ))}
    </>
  )
}
